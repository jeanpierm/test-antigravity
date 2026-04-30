# Clínica de Puertas de Carros J & G — Landing Page

Landing page profesional para un negocio de reparación y venta de sistemas de elevavidrios de autos ubicado en Guayaquil, Ecuador.

---

## 🚀 Cómo ejecutar

### Opción 1: Abrir directamente
Simplemente abre `index.html` en tu navegador.

### Opción 2: Servidor local (recomendado)
```bash
# Con Python 3
python3 -m http.server 8000

# O con Node.js
npx serve .
```
Luego visita `http://localhost:8000`

---

## 📁 Estructura del proyecto

```
clinica-puertas-jg/
├── index.html              # Página principal (HTML semántico, SEO optimizado)
├── css/
│   └── styles.css          # Estilos con CSS Custom Properties (design tokens)
├── js/
│   └── main.js             # Interacciones (menú, scroll, animaciones)
├── assets/
│   └── images/
│       ├── hero-bg.png     # Imagen de fondo del hero
│       └── about-workshop.png  # Imagen de la sección "Nosotros"
└── README.md               # Este archivo
```

---

## ⚙️ Configuración

### WhatsApp y Redes Sociales
Edita el objeto `CONFIG` al inicio de `js/main.js`:

```javascript
const CONFIG = {
  whatsappNumber: '593XXXXXXXXX',     // ← Tu número de WhatsApp
  whatsappMessage: 'Hola, me interesa...', // ← Mensaje predefinido
  instagramUrl: 'https://www.instagram.com/tu_perfil/',
  tiktokUrl: 'https://www.tiktok.com/@tu_perfil',
};
```

### Google Maps
Reemplaza el `src` del iframe en `index.html` (sección "Ubicación") con el embed URL de tu ubicación exacta desde Google Maps.

### Imágenes
Reemplaza las imágenes en `assets/images/` con fotos reales del taller para mayor autenticidad.

---

## 🎨 Tecnologías

| Tecnología | Uso |
|---|---|
| HTML5 | Estructura semántica |
| CSS3 (Custom Properties) | Design system, responsive, animaciones |
| Vanilla JavaScript | Interacciones mínimas (~2KB) |
| Google Fonts (Inter) | Tipografía profesional |
| IntersectionObserver API | Animaciones de scroll reveal |

---

## 📈 Escalabilidad futura

1. **Fase 2**: Agregar backend (Node.js/Express o Python/FastAPI) para gestionar datos
2. **Fase 3**: Panel administrativo con React/Next.js
3. **Fase 4**: Módulos de negocio (clientes, inventario, proveedores)
4. **Fase 5**: Sistema de citas online y facturación

---

## 📋 SEO incluido

- ✅ Meta título y descripción
- ✅ Open Graph tags
- ✅ Schema.org (LocalBusiness/AutoRepair)
- ✅ HTML semántico (h1 único, secciones, articles)
- ✅ Lazy loading de imágenes
- ✅ Atributos `alt` descriptivos
- ✅ IDs únicos en elementos interactivos

---

© 2026 Clínica de Puertas de Carros J & G
