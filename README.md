# 🎨 Winflow

> Personaliza tu Windows con temas, wallpapers y guías

Web moderna construida con **React + Vite + TypeScript** para compartir wallpapers animados y estáticos, junto con guías de personalización de Windows.

## ✨ Características

- 🌐 **Multi-idioma**: Español (LATAM), English, Português (BR)
- 🎬 **Wallpapers Animados**: Videos en 4K, 2K y 1080p
- 🖼️ **Wallpapers Estáticos**: Imágenes de alta calidad
- 📚 **Guías**: Tutoriales de personalización
- 🔍 **Filtros**: Por categoría, tags y búsqueda
- 📱 **Responsive**: Diseño adaptable
- ⚡ **Optimizado**: Imágenes en AVIF/WebP/PNG

## 🚀 Inicio Rápido

```bash
# Instalar dependencias
npm install

# Desarrollo
npm run dev

# Build
npm run build

# Preview
npm run preview
```

## 📁 Estructura del Proyecto

```
winflow/
├── public/logos/          # Logos (isotipo + imagotipo)
├── src/
│   ├── components/        # Componentes React
│   │   ├── layout/       # Header, Footer, LanguageSwitcher
│   │   ├── ui/           # Button, Card, Tag, Loader
│   │   └── wp/           # Componentes de wallpapers
│   ├── pages/            # Páginas
│   │   ├── home/
│   │   ├── guides/
│   │   ├── wp/
│   │   └── not-found/
│   ├── routes/           # React Router
│   ├── i18n/             # Traducciones
│   ├── data/             # JSON (wallpapers, guías)
│   ├── hooks/            # Custom hooks
│   ├── types/            # TypeScript types
│   └── utils/            # Utilidades
└── ...
```

## 🌐 Rutas

- `/{lang}/` - Home
- `/{lang}/guias/` - Lista de guías
- `/{lang}/guias/:slug/` - Detalle de guía
- `/{lang}/wp/` - Index de wallpapers
- `/{lang}/wp/a/` - Wallpapers animados
- `/{lang}/wp/s/` - Wallpapers estáticos
- `/{lang}/wp/:type/:category/` - Por categoría
- `/{lang}/wp/:type/:category/:slug/` - Detalle

**Idiomas soportados**: `es`, `en`, `pt`

## 🎨 Categorías de Wallpapers

- 🎌 Anime
- 🎬 Movies
- 🎮 Games
- ⚽ Sports
- 🌿 Nature
- 💻 Tech

## 📦 Tecnologías

- **React 19** - UI Library
- **TypeScript** - Type Safety
- **Vite** - Build Tool
- **React Router** - Routing
- **i18next** - Internacionalización
- **SASS** - Estilos

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama (`git checkout -b feature/nueva-feature`)
3. Commit tus cambios (`git commit -m 'Add: nueva feature'`)
4. Push a la rama (`git push origin feature/nueva-feature`)
5. Abre un Pull Request

## 💖 Donaciones

Si te gusta el proyecto, considera hacer una donación:

[![PayPal](https://img.shields.io/badge/PayPal-Donar-blue.svg)](https://paypal.me/yusfix)

## 📄 Licencia

Este proyecto está bajo la licencia MIT.

## 👤 Autor

**Yusfix**

- GitHub: [@Capri](https://github.com/CapriaFranco)

---

Hecho con ❤️ para la comunidad de personalización de Windows
