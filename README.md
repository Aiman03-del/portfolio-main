# 🚀 Aiman's Portfolio Website

A modern, responsive, and feature-rich portfolio website built with React, showcasing professional frontend development skills and projects.

## ✨ Features

### 🎨 **Modern UI/UX**
- **Dark/Light Theme Toggle** with smooth transitions
- **Custom Cursor** with interactive effects
- **Glass Morphism** design elements
- **Smooth Animations** using Framer Motion
- **Responsive Design** for all devices

### 🛠️ **Technical Features**
- **Performance Optimized** with lazy loading and image optimization
- **SEO Optimized** with meta tags and structured data
- **Accessibility Compliant** with ARIA labels and keyboard navigation
- **PWA Ready** with manifest and service worker support
- **Error Boundary** for graceful error handling

### 📱 **Sections**
- **Home** - Introduction with typewriter effect
- **About** - Timeline and FAQ section
- **Skills** - Animated progress bars and technology showcase
- **Services** - Pricing cards for different services
- **Testimonials** - Client feedback carousel
- **Projects** - Interactive project showcase with details
- **Contact** - Form with validation and EmailJS integration

### 🔧 **Technologies Used**
- **Frontend:** React 18, Vite
- **Styling:** Tailwind CSS, DaisyUI
- **Animations:** Framer Motion, AOS
- **Icons:** React Icons, Lucide React
- **Backend:** Firebase, EmailJS
- **Deployment:** Netlify/Vercel ready

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Aiman03-del/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   # Create .env file
   VITE_YOUR_SERVICE_ID=your_emailjs_service_id
   VITE_YOUR_TEMPLATE_ID=your_emailjs_template_id
   VITE_YOUR_USER_ID=your_emailjs_user_id
   VITE_FIREBASE_API_KEY=your_firebase_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
   VITE_FIREBASE_PROJECT_ID=your_firebase_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id
   VITE_FIREBASE_APP_ID=your_firebase_app_id
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Build for production**
   ```bash
   npm run build
   ```

## 📁 Project Structure

```
src/
├── Component/
│   ├── shared/          # Reusable components
│   │   ├── Button/
│   │   ├── Title/
│   │   ├── Modal/
│   │   ├── SEO/
│   │   ├── Analytics/
│   │   └── ...
│   ├── MyProjects/      # Project showcase
│   └── [Main components]
├── assets/              # Images, icons, videos
├── api/                 # API integrations
└── styles/              # Global styles
```

## 🎯 Customization

### Personal Information
Update your information in:
- `src/Component/Home.jsx` - Introduction data
- `src/Component/AboutMe.jsx` - Timeline and FAQ
- `src/Component/MyProjects/MyProjects.jsx` - Projects array
- `src/Component/Contact.jsx` - Contact information

### Styling
- **Colors:** Update Tailwind config in `tailwind.config.js`
- **Fonts:** Change font imports in `src/index.css`
- **Theme:** Modify theme colors in components

### SEO
- Update meta tags in `src/Component/shared/SEO/SEO.jsx`
- Modify `public/sitemap.xml` and `public/robots.txt`
- Update structured data in SEO component

## 📊 Performance

The website is optimized for performance with:
- **Image optimization** with lazy loading
- **Code splitting** for faster loading
- **Bundle optimization** with manual chunks
- **Performance monitoring** with Core Web Vitals
- **Analytics integration** for tracking

## 🌐 Deployment

### Netlify
1. Connect your GitHub repository
2. Set build command: `npm run build`
3. Set publish directory: `dist`
4. Add environment variables

### Vercel
1. Import your GitHub repository
2. Framework preset: Vite
3. Add environment variables

## 📱 PWA Features

- **Installable** on mobile and desktop
- **Offline support** (when service worker is added)
- **App-like experience** with standalone display
- **Custom icons** for different platforms

## 🔒 Security

- **Environment variables** for sensitive data
- **Form validation** with sanitization
- **Error boundary** for graceful error handling
- **HTTPS ready** for secure deployment

## 📈 Analytics

Integrated Google Analytics 4 for tracking:
- Page views and user behavior
- Contact form submissions
- Project clicks and downloads
- Performance metrics

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Aiman**
- GitHub: [@Aiman03-del](https://github.com/Aiman03-del)
- LinkedIn: [Aiman](https://linkedin.com/in/aiman-dev)
- Email: ausiaam83@gmail.com

## 🙏 Acknowledgments

- [React](https://reactjs.org/) for the amazing framework
- [Tailwind CSS](https://tailwindcss.com/) for utility-first styling
- [Framer Motion](https://www.framer.com/motion/) for smooth animations
- [Vite](https://vitejs.dev/) for fast development experience

---

⭐ **Star this repository if you found it helpful!**# portfolio-main
