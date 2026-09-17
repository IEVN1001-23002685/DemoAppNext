# DemoAppNext

> Aplicación web institucional para el Hospital Dr. Raúl Hernández, construida con Next.js 16, React 19 y Tailwind CSS 4.

[![GitHub issues](https://img.shields.io/github/issues/saul-greyna/DemoAppNext?style=flat-square)](https://github.com/saul-greyna/DemoAppNext/issues)
[![GitHub stars](https://img.shields.io/github/stars/saul-greyna/DemoAppNext?style=flat-square)](https://github.com/saul-greyna/DemoAppNext/stargazers)
[![GitHub license](https://img.shields.io/github/license/saul-greyna/DemoAppNext?style=flat-square)](https://github.com/saul-greyna/DemoAppNext/blob/main/LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-16.2-black?logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-blue?logo=react)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178c6?logo=typescript)](https://www.typescriptlang.org/)

---

## Tabla de contenidos

- [Acerca del proyecto](#acerca-del-proyecto)
- [Características](#características)
- [Tecnologías](#tecnologías)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Requisitos previos](#requisitos-previos)
- [Instalación](#instalación)
- [Uso](#uso)
- [Rutas](#rutas)
- [Contribución](#contribución)
- [Licencia](#licencia)

---

## Acerca del proyecto

**DemoAppNext** es una aplicación web frontend para el Hospital Dr. Raúl Hernández, ubicado en León, Guanajuato, México. La aplicación está en fase de desarrollo temprano y actualmente incluye un componente de navegación responsive con menú móvil.

---

## Características

- **Framework moderno:** Next.js 16 con App Router y Turbopack
- **UI Components:** React 19 con server y client components
- **Estilos:** Tailwind CSS 4 con soporte dark/light
- **Tipado completo:** TypeScript estricto
- **Navegación responsive:** Header con menú hamburguesa para móvil
- **Fuentes optimizadas:** Geist via `next/font`

---

## Tecnologías

| Tecnología | Versión | Propósito |
|------------|---------|-----------|
| Next.js | ^16.2.4 | Framework React (App Router) |
| React | 19.2.4 | UI Library |
| TypeScript | ^5 | Tipado estático |
| Tailwind CSS | ^4 | Framework CSS utility-first |
| ESLint | ^9 | Linting |

---

## Estructura del proyecto

```
DemoAppNext/
├── AGENTS.md                     # Reglas para agentes AI
├── eslint.config.mjs             # Configuración ESLint 9 (flat config)
├── next.config.ts                # Configuración de Next.js
├── package.json
├── postcss.config.mjs            # Configuración PostCSS (Tailwind)
├── tsconfig.json                 # Configuración TypeScript
├── public/                       # Assets estáticos
│   ├── file.svg
│   ├── globe.svg
│   ├── next.svg
│   ├── vercel.svg
│   └── window.svg
└── src/
    ├── app/
    │   ├── favicon.ico
    │   ├── globals.css           # Estilos globales (Tailwind + variables CSS)
    │   ├── layout.tsx            # Layout raíz (fuentes Geist + Header)
    │   └── page.tsx              # Página principal
    └── components/
        └── Header.tsx            # Componente de navegación responsive
```

---

## Requisitos previos

- Node.js ≥ 18
- npm

---

## Instalación

```bash
# Clonar el repositorio
git clone https://github.com/saul-greyna/DemoAppNext.git
cd DemoAppNext

# Instalar dependencias
npm install
```

---

## Uso

### Desarrollo

```bash
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000) en tu navegador.

### Build de producción

```bash
npm run build
npm run start
```

### Linting

```bash
npm run lint
```

---

## Rutas

| Ruta | Descripción | Estado |
|------|-------------|--------|
| `/` | Página principal | 🚧 En desarrollo |
| `/servicios` | Servicios médicos | ❌ Pendiente |
| `/directorio-medico` | Directorio de médicos | ❌ Pendiente |
| `/nosotros` | Quiénes somos | ❌ Pendiente |

---

## Contribución

Las contribuciones son bienvenidas. Para cambios grandes, por favor abre un issue primero.

1. Haz fork del repositorio
2. Crea una rama para tu feature (`git checkout -b feature/nueva-funcionalidad`)
3. Haz commit de tus cambios (`git commit -m 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

---

## Licencia

Distribuido bajo la licencia MIT. Consulta `LICENSE` para más información.

---

**Desarrollado por [Saul Greyna](https://github.com/saul-greyna)**
