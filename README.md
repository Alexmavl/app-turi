# 🌍 Wanderlust — Descubre el Mundo

[![React](https://img.shields.io/badge/React-19.2-61dafb?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8.0-646cff?logo=vite&logoColor=white)](https://vite.dev/)
[![License](https://img.shields.io/badge/Licencia-MIT-green.svg)](LICENSE)

**Wanderlust** es una página web moderna y responsiva dedicada al turismo, desarrollada con React, TypeScript y Vite. Presenta destinos turísticos impresionantes con animaciones fluidas, diseño premium y una experiencia de usuario envolvente.

---

## 🖼️ Vista Previa

| Sección | Descripción |
|---------|-------------|
| **Hero** | Pantalla completa con imagen de playa paradisíaca, partículas flotantes, estadísticas y call-to-action |
| **Destinos** | Grid asimétrico con 4 destinos: Tikal, Los Alpes Suizos, Antigua Guatemala y Cenotes de Yucatán |
| **Contadores** | Números animados: 150+ destinos, 12,500+ viajeros, 98% satisfacción, 15+ años de experiencia |
| **Experiencias** | 6 tarjetas interactivas: Aventura, Cultural, Gastronomía, Vida Marina, Ecoturismo, Lujo & Bienestar |
| **Viaje Destacado** | Layout dividido con cascada tropical, precio ($1,299 USD), detalles y botón de reserva |
| **Testimonios** | 3 reseñas de viajeros con calificación de 5 estrellas |
| **Newsletter** | Formulario de suscripción por correo electrónico con validación |
| **Footer** | 4 columnas con navegación, redes sociales y derechos de autor |

---

## ✨ Características Principales

### Diseño
- 🎨 **Diseño premium** con paleta de colores cálida (teal, dorado, ámbar)
- 📱 **100% responsivo** — Se adapta a desktop, tablet y móvil
- 🔤 **Tipografía moderna** — Playfair Display (headings) + Outfit (body) de Google Fonts
- 🌙 **Navbar inteligente** — Transparente sobre el hero, blanca con blur al hacer scroll
- 🍔 **Menú hamburguesa** — Menú móvil animado con transición suave

### Animaciones
- 🎬 **Ken Burns** — Zoom lento continuo en la imagen del hero
- ✨ **Partículas flotantes** — 20 partículas doradas animadas sobre el hero
- 📜 **Scroll Reveal** — Elementos aparecen con fade-in, slide y scale al hacer scroll
- 🔢 **Contadores animados** — Números se cuentan desde 0 al entrar al viewport
- 🃏 **Hover interactivo** — Zoom de imagen, revelación de texto y elevación en tarjetas
- 📍 **Stagger animation** — Tarjetas aparecen secuencialmente con delay progresivo
- 🖱️ **Scroll indicator** — Animación de punto dentro del indicador de mouse
- 💫 **Pulse badge** — Punto pulsante en el badge del hero

### SEO
- 🏷️ **Meta tags** — Título, descripción y keywords optimizados en español
- 🏗️ **HTML semántico** — Uso correcto de `<section>`, `<nav>`, `<main>`, `<footer>`
- 🆔 **IDs únicos** — Todos los elementos interactivos tienen IDs descriptivos
- ♿ **Accesibilidad** — Labels ARIA en botones y formularios

---

## 🛠️ Tecnologías

| Tecnología | Versión | Uso |
|------------|---------|-----|
| [React](https://react.dev/) | 19.2 | Biblioteca UI con componentes funcionales y hooks |
| [TypeScript](https://www.typescriptlang.org/) | 6.0 | Tipado estático para mayor robustez del código |
| [Vite](https://vite.dev/) | 8.0 | Build tool con HMR ultrarrápido |
| [Vanilla CSS](https://developer.mozilla.org/es/docs/Web/CSS) | — | Estilos con Custom Properties (design tokens) |
| [ESLint](https://eslint.org/) | 9.39 | Linting de código con reglas de React y TypeScript |
| [Google Fonts](https://fonts.google.com/) | — | Tipografías Playfair Display y Outfit |

---

## 📁 Estructura del Proyecto

```
prueba-app/
├── public/
│   ├── favicon.svg              # Icono del sitio
│   └── icons.svg                # Sprite de iconos SVG
├── src/
│   ├── assets/                  # Imágenes del proyecto
│   │   ├── hero-beach.png       # Imagen hero (playa paradisíaca)
│   │   ├── dest-ruins.png       # Destino: Tikal, Guatemala
│   │   ├── dest-mountains.png   # Destino: Los Alpes Suizos
│   │   ├── dest-town.png        # Destino: Antigua Guatemala
│   │   ├── dest-cenote.png      # Destino: Cenotes de Yucatán
│   │   └── dest-waterfall.png   # Viaje destacado: Cascada tropical
│   ├── components/
│   │   ├── Navbar.tsx           # Navegación fija con menú móvil
│   │   ├── Hero.tsx             # Sección hero full-screen con partículas
│   │   ├── Destinations.tsx     # Grid de 4 destinos turísticos
│   │   ├── Counters.tsx         # Contadores numéricos animados
│   │   ├── Experiences.tsx      # 6 tipos de experiencias de viaje
│   │   ├── FeaturedTrip.tsx     # Viaje destacado con precio y detalles
│   │   ├── Testimonials.tsx     # 3 testimonios de viajeros
│   │   ├── CtaSection.tsx       # Newsletter con formulario de email
│   │   └── Footer.tsx           # Footer con 4 columnas de navegación
│   ├── hooks/
│   │   └── useAnimations.ts     # Hooks: useScrollAnimation y useCountUp
│   ├── App.tsx                  # Componente principal (composición)
│   ├── App.css                  # Estilos de todos los componentes
│   ├── index.css                # Design system, reset y tokens CSS
│   └── main.tsx                 # Punto de entrada de React
├── index.html                   # HTML con meta tags SEO y Google Fonts
├── package.json                 # Dependencias y scripts
├── tsconfig.json                # Configuración base TypeScript
├── tsconfig.app.json            # Config TypeScript para la app
├── tsconfig.node.json           # Config TypeScript para Node
├── vite.config.ts               # Configuración de Vite
└── eslint.config.js             # Configuración de ESLint
```

---

## 🚀 Instalación y Uso

### Prerrequisitos
- [Node.js](https://nodejs.org/) v18 o superior
- [npm](https://www.npmjs.com/) v9 o superior (incluido con Node.js)

### Pasos de instalación

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/Alexmavl/app-turi.git
   cd app-turi
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Iniciar el servidor de desarrollo**
   ```bash
   npm run dev
   ```

4. **Abrir en el navegador**
   ```
   http://localhost:5173
   ```

### Scripts disponibles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Inicia el servidor de desarrollo con HMR |
| `npm run build` | Compila TypeScript y genera el build de producción |
| `npm run preview` | Previsualiza el build de producción localmente |
| `npm run lint` | Ejecuta ESLint para verificar el código |

---

## 🧩 Componentes

### `Navbar`
Barra de navegación fija que cambia de transparente a blanca con efecto glassmorphism (blur) al hacer scroll. Incluye menú hamburguesa animado para dispositivos móviles con transiciones suaves.

### `Hero`
Sección pantalla completa con imagen de fondo con efecto Ken Burns (zoom lento), overlay con gradiente, 20 partículas doradas flotantes, badge con animación pulse, estadísticas (150+ destinos, 12K+ viajeros, 98% satisfacción) e indicador de scroll animado.

### `Destinations`
Grid asimétrico de 4 destinos turísticos con imágenes generadas por IA. Cada tarjeta tiene overlay con gradiente, etiqueta de categoría (Cultura, Aventura, Colonial, Naturaleza), título, ubicación y descripción que se revela al hacer hover.

### `Counters`
Sección con 4 contadores numéricos que se animan de 0 al valor final usando `IntersectionObserver`. Se activan automáticamente cuando entran en el viewport del usuario.

### `Experiences`
6 tarjetas de experiencias de viaje con iconos, títulos y descripciones. Cada tarjeta tiene una barra superior con gradiente que se anima en hover, elevación con sombra y rotación del icono.

### `FeaturedTrip`
Layout dividido (imagen + contenido) para el viaje destacado "Selva Tropical & Cascadas Escondidas". Incluye precio ($1,299 USD/persona), duración (7 días/6 noches), tamaño de grupo, rating y nivel de dificultad.

### `Testimonials`
3 tarjetas de testimonios con calificación de 5 estrellas, texto en cursiva, avatar con iniciales y ubicación de cada viajero. Animación de elevación al hover.

### `CtaSection`
Sección de newsletter con formulario de email, validación nativa del navegador y feedback visual de éxito ("¡Suscrito! ✓") tras enviar.

### `Footer`
Pie de página con 4 columnas: marca + redes sociales, destinos, experiencias y empresa. Incluye copyright dinámico con el año actual.

---

## 🎨 Design System

El proyecto utiliza **CSS Custom Properties** (variables CSS) como sistema de diseño:

### Colores principales
| Variable | Color | Uso |
|----------|-------|-----|
| `--clr-primary` | `#0f4c5c` | Color principal (teal oscuro) |
| `--clr-accent` | `#e8985e` | Color de acento (ámbar/dorado) |
| `--clr-gold` | `#d4a853` | Detalles dorados |
| `--clr-bg` | `#faf8f5` | Fondo general (crema suave) |
| `--clr-bg-dark` | `#0b1a1e` | Fondo oscuro (secciones dark) |

### Tipografía
- **Headings**: `Playfair Display` — Serif elegante para títulos
- **Body**: `Outfit` — Sans-serif moderno para texto

### Breakpoints responsivos
| Breakpoint | Dispositivo | Comportamiento |
|------------|-------------|----------------|
| `>1024px` | Desktop | Grid completo de 3-4 columnas |
| `768-1024px` | Tablet | Grids de 2 columnas, layout adaptado |
| `<768px` | Móvil | 1 columna, menú hamburguesa, elementos apilados |
| `<480px` | Móvil pequeño | Padding reducido, tipografía ajustada |

---

## 🔧 Hooks Personalizados

### `useScrollAnimation()`
Observa todos los elementos con clases de animación (`fade-in`, `fade-in-left`, `fade-in-right`, `scale-in`, `stagger-children`) y les añade la clase `visible` cuando entran al viewport usando `IntersectionObserver`.

### `useCountUp(ref, target, duration, suffix)`
Anima un número desde 0 hasta el valor objetivo (`target`) en el tiempo especificado (`duration`). Se activa automáticamente cuando el elemento referenciado entra al viewport.

---

## 📝 Dependencias

### Producción
| Paquete | Versión |
|---------|---------|
| `react` | ^19.2.4 |
| `react-dom` | ^19.2.4 |

### Desarrollo
| Paquete | Versión |
|---------|---------|
| `@vitejs/plugin-react` | ^6.0.1 |
| `typescript` | ~6.0.2 |
| `vite` | ^8.0.4 |
| `eslint` | ^9.39.4 |
| `eslint-plugin-react-hooks` | ^7.0.1 |
| `eslint-plugin-react-refresh` | ^0.5.2 |
| `@types/react` | ^19.2.14 |
| `@types/react-dom` | ^19.2.3 |

---

## 🌐 Deploy

El repositorio está disponible en GitHub:

🔗 **Repositorio**: [https://github.com/Alexmavl/app-turi](https://github.com/Alexmavl/app-turi)

### Desplegar en Vercel
1. Importa el repositorio en [Vercel](https://vercel.com/)
2. Framework preset: **Vite**
3. Build command: `npm run build`
4. Output directory: `dist`

### Desplegar en Netlify
1. Importa el repositorio en [Netlify](https://www.netlify.com/)
2. Build command: `npm run build`
3. Publish directory: `dist`

---

## 👤 Autor

**Alexmavl**
- GitHub: [@Alexmavl](https://github.com/Alexmavl)

---

## 📄 Licencia

Este proyecto está bajo la licencia MIT. Consulta el archivo [LICENSE](LICENSE) para más detalles.

---

> ✈️ *"Vive la aventura que siempre soñaste"* — Wanderlust
