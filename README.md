# 📱 MediaFlow - Modern Multimedia Gallery

A beautiful, interactive multimedia gallery application built with modern web technologies. MediaFlow provides an elegant way to browse and view your photos, videos, and music with a mobile-first design.

![React](https://img.shields.io/badge/React-18.3.1-blue?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8.3-blue?logo=typescript)
![Vite](https://img.shields.io/badge/Vite-5.4.19-purple?logo=vite)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.4.17-teal?logo=tailwindcss)

## ✨ Features

- 🎨 **Modern UI/UX** - Clean, intuitive interface with smooth animations and transitions
- 📱 **Mobile-First Design** - Optimized for mobile devices with responsive layouts
- 🎵 **Audio Feedback** - Interactive sound effects for enhanced user experience
- 🖼️ **Photo Gallery** - Browse and view your photo collection with elegant transitions
- 🎥 **Video Player** - Integrated video viewing experience
- 🎵 **Music Player** - Built-in audio player with playback controls
- 🌓 **Theme Support** - Light and dark mode ready with next-themes
- 🔍 **Search Functionality** - Quickly find your media content
- 📊 **Category Organization** - Organized by Photos, Videos, Music, and Albums
- ⚡ **Fast Performance** - Built with Vite for lightning-fast development and builds

## 🛠️ Tech Stack

### Core
- **React 18.3.1** - Modern UI library
- **TypeScript 5.8.3** - Type-safe JavaScript
- **Vite 5.4.19** - Next-generation frontend tooling
- **React Router DOM 6.30.1** - Client-side routing

### UI Components
- **shadcn/ui** - High-quality, accessible component library
- **Radix UI** - Unstyled, accessible components
- **Tailwind CSS 3.4.17** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library

### State Management & Data Fetching
- **TanStack Query 5.83.0** - Powerful async state management
- **React Context API** - Global state management
- **React Hook Form 7.61.1** - Form state management

### Additional Libraries
- **Embla Carousel** - Smooth carousel functionality
- **Sonner** - Toast notifications
- **Recharts** - Charting library
- **Vaul** - Drawer component
- **Zod** - Schema validation

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/saikhsagor19-cyber/Album.git
   cd Album
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   
   Navigate to `http://localhost:5173` (or the port shown in your terminal)

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with hot reload |
| `npm run build` | Build for production |
| `npm run build:dev` | Build in development mode |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint for code quality checks |

## 📁 Project Structure

```
sonic-album/
├── public/              # Static assets
│   ├── favicon.ico
│   ├── favicon.svg
│   └── placeholder.svg
├── src/
│   ├── assets/         # Image and media assets
│   ├── components/     # React components
│   │   ├── ui/        # shadcn/ui components
│   │   └── viewers/   # Media viewer components
│   ├── contexts/      # React Context providers
│   ├── hooks/         # Custom React hooks
│   ├── lib/           # Utility functions
│   └── pages/         # Page components
├── index.html         # Entry HTML file
├── package.json       # Dependencies and scripts
├── tailwind.config.ts # Tailwind configuration
├── tsconfig.json      # TypeScript configuration
└── vite.config.ts     # Vite configuration
```

## 🎨 Key Components

### Pages
- **Splash** - Welcome screen with app branding
- **Home** - Main dashboard with category navigation
- **Album** - Media collection by category
- **Viewer** - Full-screen media viewer
- **Settings** - App configuration and preferences

### Features
- **Audio Context** - Manages audio feedback and music playback
- **Bottom Navigation** - Mobile-friendly navigation bar
- **Media Viewers** - Specialized viewers for photos, videos, and music

## 🔧 Configuration

### Tailwind CSS
Tailwind is configured with custom themes and animations. See `tailwind.config.ts` for customization options.

### TypeScript
Strict type checking is enabled. Configuration can be adjusted in `tsconfig.json`.

### Vite
Build optimizations and path aliases are configured in `vite.config.ts`.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [shadcn/ui](https://ui.shadcn.com/) for the beautiful component library
- [Radix UI](https://www.radix-ui.com/) for accessible primitives
- [Lucide](https://lucide.dev/) for the icon set
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS framework

## 📧 Contact

Project Link: [https://github.com/saikhsagor19-cyber/Album](https://github.com/saikhsagor19-cyber/Album)

---

<div align="center">
Made with ❤️ using React + TypeScript + Vite
</div>
