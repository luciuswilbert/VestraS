# VestraS frontend

The web app lives in [`vestras-app/`](vestras-app/): React 19, Vite 7, React Router 7 and lucide-react icons, styled with plain CSS (`src/styles/`).

Pages: landing, login, dashboard (browse, star, trash and delete files), upload (drag and drop with progress), VestraChat, Smart Collections and a placeholder search page.

All data comes from the mock service in `src/services/api.js`, which reads `src/data/mockFiles.json`. Login (including the Google button) is mocked. The app is not yet connected to the Python backend.

```bash
cd vestras-app
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run lint
```

Needs Node.js 20.19+ or 22.12+ (Vite 7). See the [main README](../README.md) for the full project.

`Implementation.md` and `StoryBoard.md` are the early design plan and user stories; parts of them (for example Tailwind CSS) were not used in the final app.
