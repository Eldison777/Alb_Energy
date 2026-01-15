const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const multer = require('multer');

const app = express();
const PORT = 3000;
const DB_FILE = path.join(__dirname, 'db.json');

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Serve static files (HTML, CSS, JS) from the current directory
app.use(express.static(__dirname));

// Multer setup for image uploads
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        const uploadDir = 'uploads';
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir);
        }
        cb(null, uploadDir);
    },
    filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
        cb(null, uniqueSuffix + '-' + file.originalname);
    }
});

const upload = multer({ storage: storage });

// Helper function to read/write DB
const getProducts = () => {
    try {
        if (!fs.existsSync(DB_FILE)) return [];
        const data = fs.readFileSync(DB_FILE, 'utf8');
        return JSON.parse(data).products || [];
    } catch (err) {
        console.error("Error reading DB:", err);
        return [];
    }
};

const saveProducts = (products) => {
    try {
        fs.writeFileSync(DB_FILE, JSON.stringify({ products }, null, 2));
        return true;
    } catch (err) {
        console.error("Error writing DB:", err);
        return false;
    }
};

// API Routes

// GET all products
app.get('/api/products', (req, res) => {
    const products = getProducts();
    res.json(products);
});

// GET single product
app.get('/api/products/:id', (req, res) => {
    const products = getProducts();
    const product = products.find(p => p.id === parseInt(req.params.id));
    if (product) {
        res.json(product);
    } else {
        res.status(404).json({ message: 'Produkti nuk u gjet' });
    }
});

// POST new product (with image)
app.post('/api/products', upload.single('image'), (req, res) => {
    try {
        const products = getProducts();

        // Handle form data parsing (parsing nested objects manually if needed or just storing flat)
        // Since frontend sends strings, we might need to parse 'specs' if sent as string JSON
        // However, for simplicity, we'll construct the object carefully.

        const newProduct = {
            id: products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1,
            name: req.body.name,
            category: req.body.category,
            price: req.body.price,
            brand: req.body.brand,
            description: req.body.description,
            image: req.file ? 'uploads/' + req.file.filename : (req.body.image || 'placeholder.png'),
            // Conditional properties
            power: req.body.power ? parseInt(req.body.power) : undefined,
            capacity: req.body.capacity ? parseInt(req.body.capacity) : undefined,
            specs: req.body.specs ? JSON.parse(req.body.specs) : {}
        };

        products.push(newProduct);
        saveProducts(products);

        res.status(201).json(newProduct);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Gabim në server' });
    }
});

// PUT update product
app.put('/api/products/:id', upload.single('image'), (req, res) => {
    try {
        const products = getProducts();
        const id = parseInt(req.params.id);
        const index = products.findIndex(p => p.id === id);

        if (index === -1) {
            return res.status(404).json({ message: 'Produkti nuk u gjet' });
        }

        const currentProduct = products[index];
        const updatedProduct = {
            ...currentProduct,
            ...req.body,
            id: id, // Ensure ID doesn't change
            specs: req.body.specs ? JSON.parse(req.body.specs) : currentProduct.specs
        };

        // If a new image was uploaded, update the image path
        if (req.file) {
            updatedProduct.image = 'uploads/' + req.file.filename;
        }

        // Handle numeric conversions
        if (updatedProduct.power) updatedProduct.power = parseInt(updatedProduct.power);
        if (updatedProduct.capacity) updatedProduct.capacity = parseInt(updatedProduct.capacity);

        products[index] = updatedProduct;
        saveProducts(products);

        res.json(updatedProduct);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Gabim në server' });
    }
});

// DELETE product
app.delete('/api/products/:id', (req, res) => {
    let products = getProducts();
    const id = parseInt(req.params.id);
    const initialLength = products.length;

    products = products.filter(p => p.id !== id);

    if (products.length < initialLength) {
        saveProducts(products);
        res.json({ message: 'Produkti u fshi' });
    } else {
        res.status(404).json({ message: 'Produkti nuk u gjet' });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
