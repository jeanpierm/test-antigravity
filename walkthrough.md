# Walkthrough — Landing Page Clínica de Puertas J & G

## Resumen

Se creó una landing page profesional completa para **Clínica de Puertas de Carros J & G** usando HTML/CSS/JS puro (sin frameworks), optimizada para SEO, responsive, y con diseño moderno.

---

## Arquitectura

Se eligió **HTML/CSS/JS puro** por ser la opción más eficiente para una landing page estática:
- Cero dependencias de framework
- Carga instantánea (~0 KB de JS de framework)
- Desplegable en cualquier hosting sin build step
- Fácil de mantener por cualquier desarrollador

---

## Archivos Creados

| Archivo | Propósito |
|---|---|
| [index.html](file:///home/jpier/.gemini/antigravity/scratch/clinica-puertas-jg/index.html) | Página con 7 secciones, SEO meta tags, Schema.org |
| [css/styles.css](file:///home/jpier/.gemini/antigravity/scratch/clinica-puertas-jg/css/styles.css) | Design system completo con CSS Custom Properties |
| [js/main.js](file:///home/jpier/.gemini/antigravity/scratch/clinica-puertas-jg/js/main.js) | Interacciones, menú móvil, scroll reveal (~2KB) |
| [README.md](file:///home/jpier/.gemini/antigravity/scratch/clinica-puertas-jg/README.md) | Documentación del proyecto |
| assets/images/hero-bg.png | Imagen hero (generada) |
| assets/images/about-workshop.png | Imagen sección "Nosotros" (generada) |

---

## Verificación Visual

### Hero Section
![Hero de la landing page](/home/jpier/.gemini/antigravity/brain/0d98866e-34ac-4aac-a846-ff61a20936cb/.system_generated/click_feedback/click_feedback_1775247606925.png)

### Contacto + Footer
![Sección de contacto y footer](/home/jpier/.gemini/antigravity/brain/0d98866e-34ac-4aac-a846-ff61a20936cb/full_landing_page_check_1775247681188.png)

### Recorrido completo
![Recorrido de la landing page](/home/jpier/.gemini/antigravity/brain/0d98866e-34ac-4aac-a846-ff61a20936cb/landing_page_verification_1775247581666.webp)

---

## Secciones Implementadas

1. **Navbar** — Sticky con glassmorphism, menú hamburguesa en mobile
2. **Hero** — Gradiente + imagen de fondo, CTAs (WhatsApp + Ver Servicios)
3. **Servicios** — Grid de 6 cards con hover effects y animaciones de entrada
4. **Nosotros** — Imagen + texto + stats (10+ años, 3K+ clientes, 100% garantía)
5. **Ubicación** — Google Maps embed + dirección + horarios con badges de estado
6. **Contacto** — 4 canales (WhatsApp, Instagram, TikTok, Teléfono) + formulario → WhatsApp
7. **Footer** — 4 columnas, redes sociales, copyright

**Extras:**
- Botón flotante de WhatsApp con animación de pulso
- Scroll reveal animations con IntersectionObserver
- Schema.org (AutoRepair) para SEO

---

## Configuración Pendiente

Para poner en producción, editar en `js/main.js`:

```javascript
const CONFIG = {
  whatsappNumber: '593XXXXXXXXX',    // ← Número real
  instagramUrl: 'https://...',       // ← URL de Instagram
  tiktokUrl: 'https://...',          // ← URL de TikTok
};
```

También actualizar el iframe de Google Maps en `index.html` con la ubicación exacta.

---

## Cómo Ejecutar

```bash
# Opción 1: Abrir directamente
open clinica-puertas-jg/index.html

# Opción 2: Servidor local
cd clinica-puertas-jg
python3 -m http.server 8080
# Visitar http://localhost:8080
```

---

## Escalabilidad Futura

1. **Fase 2**: Backend API (Node.js o Python)
2. **Fase 3**: Panel admin (React/Next.js)
3. **Fase 4**: Módulos de negocio (clientes, inventario, proveedores)
4. **Fase 5**: Citas online + facturación
