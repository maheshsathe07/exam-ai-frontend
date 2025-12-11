# Question Paper Agent Frontend

A modern, responsive React application for AI-powered question paper generation and analysis.

## Features

- 🎨 **Beautiful UI** - Modern design with smooth animations
- 🔄 **Redux State Management** - Persistent state with Redux Toolkit
- 📱 **Fully Responsive** - Works on all devices
- 🎯 **Real-time Updates** - Live status polling
- 📋 **Copy & Download** - Easy result management
- 🎭 **Framer Motion** - Smooth animations
- 🔔 **Toast Notifications** - User feedback

## Tech Stack

- React 18
- Redux Toolkit
- Redux Persist
- React Router
- Framer Motion
- Axios
- React Toastify
- Lucide React Icons

## Getting Started

### Prerequisites

- Node.js 16+ and npm
- Backend API running on `http://localhost:8000`

### Installation

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Create environment file
cp .env.example .env

# Start development server
npm start
```

The app will open at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## Project Structure

```
frontend/
├── public/
│   ├── index.html
│   └── manifest.json
├── src/
│   ├── components/
│   │   ├── Sidebar/
│   │   │   ├── Sidebar.jsx
│   │   │   └── Sidebar.css
│   │   ├── GeneratePaper/
│   │   │   ├── GeneratePaper.jsx
│   │   │   └── GeneratePaper.css
│   │   ├── AnalyzePaper/
│   │   │   ├── AnalyzePaper.jsx
│   │   │   └── AnalyzePaper.css
│   │   └── ResultDisplay/
│   │       ├── ResultDisplay.jsx
│   │       └── ResultDisplay.css
│   ├── pages/
│   │   ├── LandingPage.jsx
│   │   ├── LandingPage.css
│   │   ├── Dashboard.jsx
│   │   └── Dashboard.css
│   ├── store/
│   │   ├── index.js
│   │   └── slices/
│   │       ├── workflowSlice.js
│   │       └── uiSlice.js
│   ├── services/
│   │   └── api.js
│   ├── App.jsx
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## Features Breakdown

### Landing Page

- Hero section with animated gradient orbs
- Feature showcase
- How it works section
- Call-to-action
- Responsive design

### Dashboard

- **Sidebar** - Thread management with history
- **Generate Paper** - Upload chapters and configure marking schemes
- **Analyze Paper** - Upload existing papers for analysis
- **Result Display** - View, copy, and download results

### State Management

**Workflow Slice:**
- Thread management
- Status tracking
- Result storage
- Persistent across sessions

**UI Slice:**
- Sidebar toggle
- Active tab
- Theme settings

### API Integration

All API calls are handled through `services/api.js` with:
- Axios interceptors
- Error handling
- Automatic retries
- Toast notifications

## Environment Variables

Create `.env` file:

```env
REACT_APP_API_URL=http://localhost:8000
```

## Customization

### Colors

Edit CSS variables in `src/index.css`:

```css
:root {
  --primary: #6366f1;
  --secondary: #ec4899;
  --success: #10b981;
  --warning: #f59e0b;
  --error: #ef4444;
  /* ... more colors */
}
```

### Animations

Animations are handled by Framer Motion. Edit in component files:

```javascript
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.3 }}
>
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Code splitting
- Lazy loading
- Optimized images
- Minimal bundle size

## Deployment

### Vercel

```bash
npm run build
vercel --prod
```

### Netlify

```bash
npm run build
netlify deploy --prod --dir=build
```

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npx", "serve", "-s", "build", "-l", "3000"]
```

## Troubleshooting

### API Connection Issues

1. Ensure backend is running on port 8000
2. Check CORS settings in backend
3. Verify `REACT_APP_API_URL` in `.env`

### Build Errors

```bash
# Clear cache
rm -rf node_modules package-lock.json
npm install

# Clear build
rm -rf build
npm run build
```

### Redux Persist Issues

Clear browser storage:
```javascript
localStorage.clear();
sessionStorage.clear();
```

## Contributing

1. Fork the repository
2. Create feature branch
3. Commit changes
4. Push to branch
5. Create Pull Request

## License

MIT License - See LICENSE file for details