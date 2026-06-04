# ⚡ EMF Theory - Electromagnetic Field Simulator

An interactive Progressive Web App (PWA) for learning electromagnetic field theory with advanced visualization and simulation tools.

![EMF Theory](https://img.shields.io/badge/Version-1.0.0-blue)
![License](https://img.shields.io/badge/License-MIT-green)
![Node](https://img.shields.io/badge/Node-%3E%3D14.0.0-brightgreen)

## 🌟 Features

### Interactive Simulator
- **5 Visualization Modes**: Electric Field Lines, Vectors, Potential Map, Density Map, 3D View
- **Real-time Physics**: Accurate Coulomb's Law calculations
- **Preset Scenarios**: Dipole, Parallel Plates, Charge Ring, Multiple Charges, Conductor
- **Mouse Controls**: Click to add, drag to move, double-click to remove charges
- **Live Statistics**: Real-time field strength and potential calculations

### Educational Content
- Maxwell's Four Equations with detailed explanations
- Fundamental concepts of electric and magnetic fields
- Real-world applications timeline
- Interactive learning cards
- Comprehensive resource library

### Progressive Web App
- ✅ Install as native app on any device
- ✅ Offline support with Service Worker
- ✅ Fast loading with caching
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Background sync capability
- ✅ Push notifications ready

## 🚀 Installation & Setup

### Prerequisites
- Node.js >= 14.0.0
- npm >= 6.0.0

### Quick Start

1. **Install Dependencies**
```bash
npm install
```

2. **Start the Server**
```bash
npm start
```

3. **Open in Browser**
```
http://localhost:3000
```

### Development Mode (with auto-reload)
```bash
npm run dev
```

## 📱 Installing as PWA

### Desktop (Chrome, Edge, Brave)
1. Visit the website
2. Look for the install button in the address bar or bottom-right
3. Click "Install" to add to your desktop

### Mobile (Android)
1. Open in Chrome or Edge
2. Tap the menu (⋮)
3. Select "Install app" or "Add to Home Screen"

### Mobile (iOS)
1. Open in Safari
2. Tap the Share button
3. Select "Add to Home Screen"

## 📂 Project Structure

```
EMF-Theory/
├── index.html              # Main HTML file
├── styles.css              # Styling and animations
├── script.js               # Application logic and simulator
├── server.js               # Express server
├── package.json            # Node dependencies
├── manifest.json           # PWA manifest
├── service-worker.js       # Offline support
├── create-icons.html       # Icon generator utility
├── README.md              # This file
└── icons/                 # PWA icons (generate with create-icons.html)
    ├── icon-72x72.png
    ├── icon-96x96.png
    ├── icon-128x128.png
    ├── icon-144x144.png
    ├── icon-152x152.png
    ├── icon-192x192.png
    ├── icon-384x384.png
    └── icon-512x512.png
```

## 🎨 Generating PWA Icons

1. Open `create-icons.html` in your browser
2. Click "Generate Icons"
3. Download all generated icons
4. Create an `icons/` folder
5. Save all icons in the `icons/` folder

## 🎮 Using the Simulator

### Mouse Controls
- **Left Click**: Add positive charge
- **Right Click**: Add negative charge
- **Drag**: Move charges around
- **Double Click**: Remove charge
- **Hover**: View field strength

### Visualization Modes
1. **Electric Field Lines**: Classic field line visualization
2. **Field Vectors**: Arrow-based field representation
3. **Electric Potential**: Color-mapped voltage landscape
4. **Field Density**: Intensity-based visualization
5. **3D View**: Isometric field strength projection

### Preset Scenarios
- **Electric Dipole**: Two opposite charges
- **Parallel Plates**: Capacitor simulation
- **Charge Ring**: Circular charge distribution
- **Multiple Charges**: Complex field interactions
- **Conductor**: Shielded charge configuration

## 🔧 Configuration

### Server Port
Edit `server.js` to change the default port:
```javascript
const PORT = process.env.PORT || 3000;
```

### Cache Strategy
Edit `service-worker.js` to modify caching behavior:
```javascript
const CACHE_NAME = 'emf-theory-v1.0.0';
```

## 🌐 Deployment

### Deploy to Heroku
```bash
git init
git add .
git commit -m "Initial commit"
heroku create your-app-name
git push heroku main
```

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
1. Connect your Git repository
2. Build command: `npm install`
3. Publish directory: `/`

## 📊 Browser Support

| Browser | Desktop | Mobile |
|---------|---------|--------|
| Chrome  | ✅      | ✅     |
| Firefox | ✅      | ✅     |
| Safari  | ✅      | ✅     |
| Edge    | ✅      | ✅     |

## 🔒 Security

- Helmet.js for security headers
- Content Security Policy (CSP)
- HTTPS recommended for PWA features
- No external dependencies for core functionality

## 📝 API Endpoints

### GET /api/status
Returns server status information
```json
{
  "status": "online",
  "message": "EMF Theory Server Running",
  "version": "1.0.0"
}
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Physics equations based on classical electromagnetism
- Font Awesome for icons
- Express.js for server framework
- Service Worker API for offline support

## 📧 Support

For issues and questions:
- Open an issue on GitHub
- Email: support@emftheory.com

## 🎓 Educational Use

This application is designed for educational purposes. Feel free to use it in:
- Physics classrooms
- Online courses
- Self-study
- Research demonstrations

## 🔄 Updates

Check the [Releases](https://github.com/your-repo/releases) page for updates and new features.

---

**Built with ❤️ for Physics Education**

*Version 1.0.0 - June 2026*
