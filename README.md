# Xora - SaaS Product Landing Page

Modern and responsive landing page for Xora AI video editor, built with React, Vite, and Tailwind CSS.

> **Tutorial Source**: This project was created following the comprehensive tutorial from [JavaScript Mastery YouTube channel](https://www.youtube.com/watch?v=ukiGFmZ32YA&t=2s&ab_channel=JavaScriptMastery). The tutorial covers modern React development practices, advanced Tailwind CSS techniques, and responsive design principles.

## 🔗 Live Demo
[View Live Demo](https://your-deployed-site-url.vercel.app) *(будет добавлено после деплоя)*

## 🚀 Project Features

- **Modern Design** - Elegant dark interface with gradients and animations
- **Full Responsiveness** - Responsive design for all devices (desktop, tablet, mobile)
- **Smooth Navigation** - Smooth scroll between sections using react-scroll
- **Interactive Components** - Animated buttons, FAQ accordion, price counters
- **Performance** - Fast loading thanks to Vite and optimized assets

## 🛠 Technologies

- **Frontend Framework**: React 19.1.0
- **Build Tool**: Vite 7.0.4
- **Styling**: Tailwind CSS 3.4.17
- **Animations**: CSS transitions and custom utilities
- **Navigation**: React Scroll for smooth scrolling
- **Counter Effects**: React CountUp
- **Accordion**: React SlideDown
- **Code Quality**: ESLint

## 📋 Project Structure

```
xora-page/
├── public/                 # Static files
│   ├── images/            # Images and icons
│   └── favicon.ico        # Favicon
├── src/
│   ├── components/        # Reusable components
│   │   ├── Button.jsx     # Custom button with animations
│   │   ├── FaqItem.jsx    # FAQ item with accordion
│   │   ├── Marker.jsx     # SVG marker
│   │   └── TestimonialItem.jsx  # Testimonial card
│   ├── sections/          # Page sections
│   │   ├── Hero.jsx       # Main hero section
│   │   ├── Features.jsx   # Features description
│   │   ├── Pricing.jsx    # Plans and pricing
│   │   ├── Faq.jsx        # Frequently asked questions
│   │   ├── Testimonials.jsx # Customer testimonials
│   │   ├── Download.jsx   # App download
│   │   ├── Header.jsx     # Navigation
│   │   └── Footer.jsx     # Footer
│   ├── constants/         # Data and configuration
│   │   └── index.jsx      # Data arrays for components
│   ├── App.jsx           # Main component
│   ├── main.jsx          # Entry point
│   └── index.css         # Global styles and utilities
├── tailwind.config.js    # Tailwind configuration
├── vite.config.js        # Vite configuration
└── package.json          # Project dependencies
```

## 🎓 Learning Outcomes

Following the JavaScript Mastery tutorial, this project demonstrates:

- **Modern React Patterns** - Functional components, hooks, and best practices
- **Advanced Tailwind CSS** - Custom utilities, responsive design, and animations
- **Component Architecture** - Reusable components and proper project structure
- **Performance Optimization** - Vite build tool and optimized assets
- **Responsive Design** - Mobile-first approach with breakpoint management
- **Interactive UI** - Smooth animations and user experience enhancements

## 🎨 Design System

### Color Palette
- **Primary**: p1-p5 (blue and purple shades)
- **Secondary**: s1-s5 (dark background shades)
- **Gradients**: g1-g9 (custom gradients)

### Typography
- **Headings**: h1-h6 with custom sizes
- **Text**: body-1, body-2, body-3
- **Small text**: base, small-1, small-2

### Components
- **Buttons**: Animated with glow effects
- **Cards**: With gradient borders and shadows
- **Navigation**: Fixed with blur effect on scroll

## 🚀 Quick Start

### Requirements
- Node.js 16.0.0 or higher
- npm or yarn

### Installation

1. **Clone the repository:**
```bash
git clone <your-repository-url>
cd xora-page
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start development server:**
```bash
npm run dev
```

4. **Open browser:**
Navigate to [http://localhost:5173](http://localhost:5173)

### Available Scripts

```bash
# Development
npm run dev          # Start dev server

# Build
npm run build        # Build for production
npm run preview      # Preview built project

# Linting
npm run lint         # ESLint code check
```

## 📱 Page Sections

1. **Hero** - Main screen with call to action
2. **Features** - Product core features
3. **Pricing** - Subscription plans with monthly/yearly toggle
4. **FAQ** - Frequently asked questions with accordion
5. **Testimonials** - Happy customer reviews
6. **Download** - Download links for different platforms
7. **Footer** - Contacts and social media

## 🎯 Key Components

### Button
Universal button with support for:
- Icons
- Hover animations
- Link and button modes

### FaqItem
FAQ element with:
- Smooth expand animation
- Custom icon
- Hover effects

### Pricing
Interactive section with:
- Pricing toggle
- Animated counters
- Responsive grid

## 🌐 Responsiveness

Project is fully responsive with breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px  
- **Desktop**: > 1024px

## 📦 Dependencies

### Main
- `react` - UI library
- `react-dom` - DOM rendering
- `react-scroll` - Smooth scrolling
- `clsx` - Conditional CSS classes
- `react-countup` - Counter animations
- `react-slidedown` - Accordion animations

### Development
- `vite` - Build tool
- `tailwindcss` - CSS framework
- `eslint` - Code linter
- `autoprefixer` - CSS autoprefixes

## 🚀 Deployment

### Build for production
```bash
npm run build
```

Built files will be in the `dist/` folder

### Recommended platforms
- **Vercel** - Automatic deployment
- **Netlify** - Simple static hosting
- **GitHub Pages** - Free hosting

## 📄 License

MIT License - use freely for personal and commercial projects.

## 🙏 Credits

- **Tutorial by**: [JavaScript Mastery](https://www.youtube.com/@javascriptmastery)
- **Video**: [Build a Modern Landing Page with React & Tailwind CSS](https://www.youtube.com/watch?v=ukiGFmZ32YA&t=2s&ab_channel=JavaScriptMastery)
- **Implemented by**: Oleksandr

## 👨‍💻 Author

**Oleksandr** - Frontend Developer

---

*This project was created as a learning exercise following the JavaScript Mastery tutorial, demonstrating modern React development practices and advanced Tailwind CSS techniques.*

