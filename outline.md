# Alb-Energy Website Project Outline

## Struktura e Faqes

### 1. Home Page (index.html)
- **Navigation Bar**: Logo, Menu (Rreth Nesh, Katalogu, Kontakt), Wishlist icon
- **Hero Section**: 
  - Background image me panele diellore
  - Titull kryesor: "Energji e Pastër për një të Ardhme të Qëndrueshme"
  - CTA button: "Zbulo Produkte"
- **Avantazhet e Energjisë Solare**: 3-4 karta me ikona dhe përshkrime
- **Produktet Kryesore**: Preview i produkteve më të kërkuara
- **Footer**: Informacione kontakti dhe copyright

### 2. Rreth Nesh (about.html)
- **Hero Section**: Foto e ekipit
- **Historia e Kompanisë**: Tekst dhe imazhe
- **Misioni dhe Vizioni**: Karta me vlerat kryesore
- **Certifikimet**: Showcase i certifikatave
- **Pse të zgjedhësh Alb-Energy?**: Lista me avantazhe

### 3. Katalogu i Produkteve (catalog.html)
- **Filter Sidebar**: 
  - Kategoritë (Panele Diellore, Depozita)
  - Fuqia (kW) për panele
  - Kapaciteti (Litra) për depozita
  - Marka
- **Grid i Produkteve**: 
  - Karta produkti me foto, emrin, specifikat
  - Butoni "Shto në Wishlist"
  - Butoni "Detaje"

### 4. Wishlist (wishlist.html)
- **Lista e Produkteve të Zgjedhura**: 
  - Foto, emri, specifikat
  - Mundësia për të hequr produkte
  - Ndryshim sasie
- **Butoni "Dërgo Kërkesën në WhatsApp"**: 
  - Gjeneron mesazh automatik me listën e produkteve

### 5. Admin Panel (admin.html)
- **Login Form**: Autentikim administratori
- **Dashboard**: 
  - Lista e produkteve ekzistuese
  - Butoni "Shto Produkt të Ri"
  - Mundësia për Edit/Delete
- **Form për Produkt të Ri**: 
  - Fushat: Emri, Kategoria, Çmimi, Specifikat, Foto

## Funksionalitetet Kryesore

### 1. Sistemi i Wishlist
- Ruajtja në LocalStorage
- Shtim/hapje produktesh pa reload faqe
- Numërues i produkteve në navbar

### 2. Integrimi WhatsApp
- URL scheme: `https://wa.me/355XXXXXXXX?text=mesazhi`
- Format i strukturuar i mesazhit
- Include emrin e produktit dhe sasine

### 3. Filtrimi i Produkteve
- Filtrim në kohë reale pa reload
- Kombinim i filtrave të ndryshëm
- Reset filtrash

### 4. Admin Panel
- CRUD operacione për produkte
- Upload i fotove
- Validim formash

## Teknologjitë e Përdorura

- **Frontend**: HTML5, CSS3 (Tailwind CSS), JavaScript (ES6+)
- **Storage**: LocalStorage për Wishlist, JSON për produktet
- **API**: WhatsApp API për komunikim
- **Responsive**: Mobile-first design approach

## Skema e Ngjyrave

- **Background**: #F8F9FA
- **Primary**: #007BFF (Blue)
- **Secondary**: #28A745 (Green)
- **Accent**: #FFC107 (Yellow)
- **Text Dark**: #212529
- **Text Light**: #F8F9FA

## Fontet

- **Heading**: Hedvig Letters Sans
- **Body**: Quattrocento Sans
