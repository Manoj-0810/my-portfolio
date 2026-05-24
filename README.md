# MANOJ RS — Neural Network Portfolio

A production-grade portfolio built around the metaphor of a living neural network. Every section represents a different layer of the network activating as visitors navigate through signals, nodes, and connections.

## Tech Stack

- **React 18** + **TypeScript** (strict mode)
- **Three.js** via React Three Fiber — neural network hero with instanced meshes
- **Framer Motion** — component-level micro-interactions
- **Tailwind CSS v4** — utility styling
- **Vite** — build tooling
- **Custom CSS variables** — design system tokens

## Quick Start

```bash
npm install
npm run dev
```

That's it. Nothing else needed.

## Deploy

Push to GitHub → connect to Vercel. The `vercel.json` is already configured.

## Architecture

```
src/
├── components/        # Section components
│   ├── Hero/          # Neural network canvas + hero content + stats
│   ├── About/         # Terminal + bio
│   ├── Projects/      # Bento grid
│   ├── Skills/        # Categorized skill rows
│   ├── Experience/    # Animated timeline
│   ├── Certifications/
│   ├── Contact/       # Terminal contact block
│   └── shared/        # Cursor, nav, scroll progress
├── hooks/             # Custom hooks (neural network, scroll, magnetic, counter)
├── styles/            # Design tokens, animations, globals
├── utils/             # Three.js helpers, animation configs
├── constants/         # Project data, skills data
└── App.tsx            # Root composition with lazy loading
```

## Performance

- Three.js uses `InstancedMesh` — single draw call for all nodes
- Below-fold sections lazy loaded via `React.lazy`
- Intersection Observer for all scroll animations (no scroll listeners)
- Fonts preloaded with `font-display: swap`
- CSS `contain: layout` on animated sections

## Author

**Manoj RS** · AI/ML Engineer  
[GitHub](https://github.com/Manoj-0810) · [LinkedIn](https://www.linkedin.com/in/manoj-r-s-644560275/)
