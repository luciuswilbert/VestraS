# Frontend Setup Guide

## Quick Start Commands

### 1. Create React Project with Vite
```bash
# Navigate to Frontend directory
cd Frontend

# Create new Vite React project
npm create vite@latest . -- --template react

# Install dependencies
npm install

# Install additional packages
npm install react-router-dom axios lucide-react react-dropzone @tanstack/react-query
```

### 2. Install Tailwind CSS
```bash
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
```

### 3. Configure Tailwind (tailwind.config.js)
```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        zinc: {
          950: '#0a0a0a',
        }
      }
    },
  },
  plugins: [],
}
```

### 4. Update src/index.css
```css
@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  margin: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
    'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
    sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  background-color: #0a0a0a;
  color: #ffffff;
}
```

## Project Structure
```
Frontend/
├── public/
├── src/
│   ├── components/
│   │   ├── common/
│   │   ├── upload/
│   │   ├── content/
│   │   └── search/
│   ├── pages/
│   ├── hooks/
│   ├── services/
│   ├── utils/
│   ├── App.jsx
│   └── main.jsx
├── package.json
└── vite.config.js
```

## Package.json Dependencies
```json
{
  "name": "vestras-frontend",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "lint": "eslint . --ext js,jsx --report-unused-disable-directives --max-warnings 0",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.20.0",
    "axios": "^1.6.0",
    "lucide-react": "^0.294.0",
    "react-dropzone": "^14.2.0",
    "@tanstack/react-query": "^5.8.0"
  },
  "devDependencies": {
    "@types/react": "^18.2.37",
    "@types/react-dom": "^18.2.15",
    "@vitejs/plugin-react": "^4.1.1",
    "autoprefixer": "^10.4.16",
    "eslint": "^8.53.0",
    "eslint-plugin-react": "^7.33.2",
    "eslint-plugin-react-hooks": "^4.6.0",
    "eslint-plugin-react-refresh": "^0.4.4",
    "postcss": "^8.4.31",
    "tailwindcss": "^3.3.5",
    "vite": "^4.5.0"
  }
}
```

## Environment Variables (.env)
```env
VITE_API_BASE_URL=http://localhost:8000/api
VITE_UPLOAD_MAX_SIZE=104857600
VITE_SUPPORTED_FORMATS=jpg,jpeg,png,gif,webp,mp4,mov,avi,pdf,docx,pptx,mp3,wav,m4a
```

## Development Commands
```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linting
npm run lint
```

## Recommended VS Code Extensions
- ES7+ React/Redux/React-Native snippets
- Tailwind CSS IntelliSense
- Auto Rename Tag
- Bracket Pair Colorizer
- GitLens

## Framework Choice Justification

### Why React + Vite?
1. **Fast Development**: Vite provides instant hot reload
2. **Modern Tooling**: Latest React 18 features
3. **Lightweight**: Minimal bundle size
4. **Ecosystem**: Rich component libraries
5. **Team Familiarity**: Widely adopted

### Why Tailwind CSS?
1. **Rapid Prototyping**: Utility-first approach
2. **Consistent Design**: Built-in design system
3. **Small Bundle**: Purges unused CSS
4. **Responsive**: Mobile-first design
5. **Dark Mode**: Built-in dark mode support

### Alternative Frameworks Considered
- **Next.js**: Overkill for this project (no SSR needed)
- **Vue.js**: Less ecosystem for file handling
- **Svelte**: Smaller community, fewer resources
- **Angular**: Too heavy for this use case

## Getting Started
1. Run the setup commands above
2. Start with `npm run dev`
3. Begin implementing components from `Implementation.md`
4. Follow the user stories in `StoryBoard.md`

## Next Steps
1. Set up basic routing structure
2. Create upload component with drag & drop
3. Implement file preview system
4. Connect to Python backend APIs
5. Add search functionality