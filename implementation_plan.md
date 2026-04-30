# Landing Page — Clínica de Puertas de Carros J & G

## Contexto

Diseñar y desarrollar una landing page profesional para un negocio de reparación y venta de sistemas de elevavidrios de autos ubicado en Guayaquil, Ecuador.

---

## Decisión de Arquitectura: HTML/CSS/JS Puro

### ¿Por qué no un framework?

| Criterio | HTML/CSS/JS | Next.js / Astro / React |
|---|---|---|
| Complejidad del proyecto | Landing page estática, sin rutas ni estado complejo | Frameworks diseñados para apps multi-página con estado |
| Performance | Carga instantánea, 0 KB de JS de framework | Bundle mínimo ~30-80 KB (React) o build step (Astro) |
| SEO | HTML semántico nativo, sin hidratación | Requiere SSR/SSG para SEO equivalente |
| Despliegue | Cualquier hosting (incluso gratuito) sin build | Requiere Node.js o plataforma compatible |
| Mantenibilidad | Cualquier desarrollador puede editarlo | Requiere conocimiento del framework |
| Escalabilidad futura | Migración a framework cuando sea necesario | — |

> [!IMPORTANT]
> Para una landing page estática sin datos dinámicos, un framework añade complejidad sin beneficio real. La escalabilidad futura (panel admin, inventario) se resolvería con un backend separado, no complicando el frontend actual.

---

## Estructura del Proyecto

```
clinica-puertas-jg/
├── index.html          # Página principal con HTML semántico
├── css/
│   └── styles.css      # Estilos con CSS Custom Properties (design tokens)
├── js/
│   └── main.js         # Interacciones mínimas (menú móvil, scroll, animaciones)
├── assets/
│   └── images/         # Imágenes generadas y optimizadas
└── README.md           # Documentación del proyecto
```

---

## Diseño UI/UX

### Paleta de Colores

| Token | Color | Uso |
|---|---|---|
| `--primary` | `#1e3a5f` | Fondo hero, navbar, encabezados |
| `--primary-light` | `#2c5282` | Hover, acentos |
| `--accent` | `#e63946` | CTAs, badges, iconos destacados |
| `--accent-hover` | `#c5303c` | Hover de CTAs |
| `--white` | `#ffffff` | Fondos, texto sobre oscuro |
| `--gray-50` | `#f8fafc` | Fondos alternados de secciones |
| `--gray-100` | `#f1f5f9` | Bordes sutiles |
| `--gray-600` | `#475569` | Texto secundario |
| `--gray-900` | `#0f172a` | Texto principal |

### Tipografía

- **Headlines**: `Inter` (weight 700-800) — moderna, profesional, excelente legibilidad
- **Body**: `Inter` (weight 400-500) — consistencia visual
- Fallback: `system-ui, -apple-system, sans-serif`

### Efectos Visuales

- Glassmorphism sutil en cards de servicios
- Gradientes de `--primary` a `--primary-light` en hero
- Micro-animaciones en scroll (fade-in/slide-up con IntersectionObserver)
- Hover effects en botones y cards
- Sombras suaves progresivas
- Botón flotante de WhatsApp con pulso animado

---

## Secciones

### 1. Navbar
- Logo/nombre del negocio
- Links a secciones (smooth scroll)
- Menú hamburguesa para mobile
- Efecto sticky con backdrop-blur al hacer scroll

### 2. Hero
- Gradiente azul oscuro → azul medio con overlay
- Título principal: "Expertos en Elevavidrios y Puertas de Carros"
- Subtítulo con propuesta de valor
- CTA principal: "Contáctanos por WhatsApp" (verde WhatsApp)
- CTA secundario: "Ver Servicios"
- Imagen de fondo generada (taller automotriz profesional)

### 3. Servicios (6 cards en grid)
- Elevavidrios (venta e instalación)
- Botoneras
- Seguros de puertas
- Motores
- Alarmas
- Diagnóstico general
- Cada card: icono SVG, título, descripción breve, hover effect

### 4. Sobre el Negocio
- Historia/misión breve
- Valores diferenciadores (experiencia, calidad, garantía)
- Stats/números destacados (años de experiencia, clientes atendidos, etc.)
- Imagen del taller

### 5. Ubicación + Horarios
- Dirección completa con icono
- Google Maps embed (iframe)
- Tabla de horarios elegante
- Referencia de ubicación

### 6. Contacto Rápido
- Botón WhatsApp prominente
- Teléfono (click-to-call)
- Redes sociales (Instagram, TikTok)
- Mini formulario de contacto (nombre, teléfono, mensaje — sin backend, solo mailto)

### 7. Footer
- Logo + descripción breve
- Links rápidos
- Redes sociales
- Copyright

### Elemento flotante
- Botón WhatsApp fijo en esquina inferior derecha con animación de pulso

---

## Integraciones

| Integración | Implementación |
|---|---|
| WhatsApp | `https://wa.me/593XXXXXXXXX` con mensaje predefinido |
| Instagram | Link a perfil `instagram.com/clinicadepuertasjg` |
| TikTok | Link a perfil `tiktok.com/@clinicadepuertasjg` |
| Google Maps | Iframe embed con coordenadas de la ubicación |

> [!NOTE]
> Los enlaces de redes sociales y número de WhatsApp usarán placeholders que el negocio puede actualizar fácilmente editando las variables al inicio del archivo `main.js`.

---

## Optimización y Performance

- **Imágenes**: `loading="lazy"`, formatos WebP cuando sea posible, `srcset` para responsive
- **CSS**: Variables nativas (sin preprocesador), mobile-first con `min-width` media queries
- **JS**: Vanilla JS mínimo (~2KB), IntersectionObserver para animaciones, `defer` en script tag
- **Fonts**: Google Fonts con `display=swap` y preconnect
- **SEO**: Meta tags completos, Open Graph, schema.org LocalBusiness, heading hierarchy

---

## User Review Required

> [!IMPORTANT]
> **Número de WhatsApp**: Necesito el número de teléfono del negocio para configurar el botón de WhatsApp. Por ahora usaré un placeholder `593XXXXXXXXX`.

> [!IMPORTANT]
> **Redes sociales**: ¿Cuáles son los usuarios exactos de Instagram y TikTok? Usaré placeholders editables.

> [!NOTE]
> **Imágenes**: Generaré imágenes con IA para el hero y secciones. Estas se pueden reemplazar con fotos reales del negocio.

---

## Plan de Escalabilidad Futura

```mermaid
graph TD
    A[Landing Page Actual<br/>HTML/CSS/JS] --> B[Fase 2: Backend]
    B --> C[API REST con Node.js/Express<br/>o Python/FastAPI]
    C --> D[Fase 3: Panel Admin]
    D --> E[React/Next.js Dashboard]
    E --> F[Módulos]
    F --> G[Gestión de Clientes]
    F --> H[Inventario de Repuestos]
    F --> I[Proveedores]
    F --> J[Citas Online]
    F --> K[Facturación]
```

1. **Fase 2** — Backend API para gestionar datos
2. **Fase 3** — Panel administrativo (aquí sí Framework: React/Next.js)
3. **Fase 4** — Módulos de negocio (clientes, inventario, proveedores)
4. **Fase 5** — Sistema de citas online y facturación

---

## Verificación

### Validación Automatizada
- Verificar que el HTML es válido y semántico
- Comprobar responsive design en el navegador (mobile, tablet, desktop)
- Verificar todos los links y CTAs

### Revisión Visual
- Captura de pantalla del resultado final en el navegador
- Verificar animaciones y transiciones
- Probar menú mobile
