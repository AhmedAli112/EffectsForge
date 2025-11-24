# EffectsForge

A production-ready web app that lets designers create modern SVG effects (glassmorphism, shadows, glows, gradients, duotone, etc.) and export them for use in Adobe Illustrator.

## Features

- **25+ Professional Effects** across 9 categories
- **Fully Editable in Illustrator** - All SVGs use pure vector elements
- **Real-time Preview** - See changes instantly as you adjust parameters
- **Parametric Controls** - Fine-tune every aspect of each effect
- **One-Click Export** - Copy SVG or download as file
- **Modern UI** - Clean, intuitive interface built with React and Tailwind CSS

## Effect Categories

### Glass & Depth
- Bright Glass Card
- Dark Glass Card
- Glass Pill Button

### Shadows & Elevation
- Soft Elevation Card
- Long Shadow
- Double Drop Shadow

### Glows & Neon
- Neon Outline
- Ambient Glow
- Rim Light

### Noise & Texture
- Vector Noise Overlay
- Paper Grain

### Gradients & Color Systems
- Holographic Gradient
- Multi-Stop Linear Gradient
- Gradient Border
- Faux Mesh Background

### Inset & Cutout / Neumorphism
- Inset Shadow
- Neumorphic Surface
- Inner Shadow Card

### Motion & Trails
- Motion Trail
- Speed Lines Background

### Blobs & Abstract Shapes
- Liquid Gradient Blob
- Layered Blobs

### Stroke, Outline & Text FX
- Multi-Stroke Outline
- Gradient Stroke Text
- Outline Text
- Faux 3D Extrude
- Halftone Dot Layer

## Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/EffectsForge.git
cd EffectsForge

# Install dependencies
npm install

# Start the development server
npm run dev
```

## Usage

1. **Select an Effect**: Browse the sidebar and click on any effect to load it
2. **Adjust Parameters**: Use the controls in the right panel to customize the effect
3. **Change Shape**: Select Card, Pill, or Circle shape from the preview area
4. **Adjust Background**: Change the background color to preview your effect in different contexts
5. **Export**: Click "Copy SVG" to copy to clipboard or "Download SVG" to save as a file
6. **Use in Illustrator**: Paste or open the SVG in Adobe Illustrator and edit freely

## Building for Production

```bash
# Build the project
npm run build

# Preview the production build
npm run preview
```

The production build will be created in the `dist` directory, ready for static hosting.

## Tech Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS
- **Zustand** - Lightweight state management

## Adobe Illustrator Compatibility

All exported SVGs are designed to be as editable as possible in Adobe Illustrator:

- ✅ Pure vector elements (`<path>`, `<rect>`, `<circle>`, `<text>`)
- ✅ Editable gradients (`<linearGradient>`, `<radialGradient>`)
- ✅ SVG filters that Illustrator interprets (`feGaussianBlur`, `feOffset`, etc.)
- ✅ No raster images or base64 bitmaps
- ✅ Vector-based noise and textures (tiny circles/lines, not images)

Users can:
- Ungroup elements
- Select individual shapes
- Edit fills, gradients, and strokes
- Modify path points
- Adjust text (where applicable)

## Project Structure

```
src/
├── components/       # React components
│   ├── EffectSidebar.tsx
│   ├── EffectPreview.tsx
│   └── EffectControls.tsx
├── effects/          # Effect implementations
│   ├── glass.ts
│   ├── shadows.ts
│   ├── glow.ts
│   ├── noise.ts
│   ├── gradients.ts
│   ├── inset.ts
│   ├── motion.ts
│   ├── blobs.ts
│   ├── stroke.ts
│   └── index.ts
├── store/            # Zustand state management
│   └── effectStore.ts
├── types/            # TypeScript type definitions
│   └── effects.ts
├── utils/            # Utility functions
│   └── svgHelpers.ts
├── App.tsx           # Main app component
└── main.tsx          # Entry point
```

## Adding New Effects

To add a new effect:

1. Create a new effect definition in the appropriate category file (e.g., `src/effects/glass.ts`)
2. Export the effect from that file
3. Add it to the category array (e.g., `glassEffects`)
4. The effect will automatically appear in the UI

Example effect structure:

```typescript
export const myNewEffect: EffectDefinition = {
  id: 'my_new_effect',
  name: 'My New Effect',
  category: 'glass',
  description: 'A description of the effect',
  params: [
    {
      id: 'paramName',
      label: 'Parameter Label',
      type: 'number',
      min: 0,
      max: 100,
      step: 1,
      defaultValue: 50,
    },
    // ... more parameters
  ],
  render: (params, options) => {
    // Generate SVG here
    return { svg: '<svg>...</svg>' };
  },
};
```

## License

MIT

## Credits

Built with modern web technologies for the design community.
