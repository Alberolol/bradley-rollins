# Media Structure Guide

## 📁 Directory Organization

```
public/media/
├── logos/                  # Brand logos and variations
├── videos/                 # Video content
│   └── hero-animation.mov  # Your existing hero video (moved here)
└── images/
    ├── hero/              # Hero section images
    ├── gallery/           # Portfolio/gallery images
    ├── icons/             # UI icons and graphics
    └── backgrounds/       # Background images and patterns
```

## 🎨 **Logos Directory** (`/public/media/logos/`)

### Recommended Files:
- `logo-main.svg` - Main Bradley Rollins logo
- `logo-white.svg` - White version for dark backgrounds
- `logo-gold.svg` - Golden version matching your theme
- `logo-icon.svg` - Icon-only version (lion symbol)
- `favicon.ico` - Website favicon
- `logo-horizontal.svg` - Horizontal layout version
- `logo-vertical.svg` - Vertical layout version

### Usage Examples:
```jsx
// In your components
<Image src="/media/logos/logo-main.svg" alt="Bradley Rollins" width={200} height={60} />
```

## 🎬 **Videos Directory** (`/public/media/videos/`)

### Current Files:
- `hero-animation.mov` - Your 3D lion animation (moved from root)

### Recommended Additional Files:
- `hero-background.mp4` - Optimized version for web
- `hero-background.webm` - WebM format for better compression
- `company-intro.mp4` - Company introduction video
- `services-demo.mp4` - Services demonstration
- `testimonials.mp4` - Client testimonials

### Usage Examples:
```jsx
// Video background in Hero component
<video autoPlay muted loop className="absolute inset-0 w-full h-full object-cover">
  <source src="/media/videos/hero-background.mp4" type="video/mp4" />
  <source src="/media/videos/hero-background.webm" type="video/webm" />
</video>
```

## 🖼️ **Images Directory** (`/public/media/images/`)

### **Hero Images** (`/hero/`)
- `hero-bg.jpg` - Main hero background
- `cybersecurity-graphic.png` - Security-themed graphics
- `lion-3d.png` - 3D lion renders
- `shield-graphics.png` - Security shield graphics

### **Gallery Images** (`/gallery/`)
- `project-01.jpg` - Portfolio project screenshots
- `project-02.jpg` - Client work examples
- `team-photo.jpg` - Team photos
- `office-space.jpg` - Office/workspace images

### **Icons** (`/icons/`)
- `security-icon.svg` - Security-related icons
- `consulting-icon.svg` - Service icons
- `analysis-icon.svg` - Business analysis icons
- `shield.svg` - Security shield icons
- `lock.svg` - Lock/security icons

### **Backgrounds** (`/backgrounds/`)
- `dark-pattern.jpg` - Dark background patterns
- `grid-pattern.svg` - Grid overlays
- `gradient-bg.jpg` - Gradient backgrounds
- `texture-dark.jpg` - Dark textures

## 🛠️ **Implementation Examples**

### 1. Update Header with Logo
```jsx
// In Header.tsx
import Image from 'next/image'

<div className="flex items-center">
  <Image 
    src="/media/logos/logo-main.svg" 
    alt="Bradley Rollins" 
    width={40} 
    height={40}
    className="mr-2"
  />
  <Link href="/" className="text-2xl font-bold text-primary">
    Bradley & rollins
  </Link>
</div>
```

### 2. Add Hero Video Background
```jsx
// In Hero.tsx
export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Video Background */}
      <video 
        autoPlay 
        muted 
        loop 
        className="absolute inset-0 w-full h-full object-cover opacity-20"
      >
        <source src="/media/videos/hero-animation.mov" type="video/mp4" />
      </video>
      
      {/* Content overlay */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        {/* Your existing content */}
      </div>
    </section>
  )
}
```

### 3. Add Background Images
```jsx
// CSS in globals.css or component styles
.hero-section {
  background-image: url('/media/images/backgrounds/dark-pattern.jpg');
  background-size: cover;
  background-position: center;
}
```

## 📋 **File Naming Conventions**

### Logos:
- Use descriptive names: `logo-main.svg`, `logo-white.svg`
- Include size variants: `logo-small.svg`, `logo-large.svg`
- Specify usage: `logo-header.svg`, `logo-footer.svg`

### Images:
- Use kebab-case: `hero-background.jpg`
- Include dimensions: `banner-1920x1080.jpg`
- Specify purpose: `project-thumbnail.jpg`

### Videos:
- Include format: `hero-animation.mp4`
- Specify quality: `intro-video-hd.mp4`
- Include duration: `testimonial-30s.mp4`

## 🎯 **Optimization Tips**

### Image Formats:
- **SVG**: Logos, icons, simple graphics
- **WebP**: Modern browsers, better compression
- **JPEG**: Photos, complex images
- **PNG**: Images with transparency

### Video Formats:
- **MP4**: Universal compatibility
- **WebM**: Better compression for modern browsers
- **MOV**: High quality (convert to MP4/WebM for web)

### File Sizes:
- **Logos**: Keep SVG files under 50KB
- **Images**: Optimize to under 500KB for web
- **Videos**: Compress for web delivery (under 10MB recommended)

## 🚀 **Next Steps**

1. **Add your brand assets** to the appropriate directories
2. **Update components** to use the new media paths
3. **Optimize existing files** for web performance
4. **Create responsive versions** of images for different screen sizes
5. **Add alt text** and proper accessibility attributes

## 📝 **File Checklist**

### Essential Files Needed:
- [ ] Main logo (SVG format)
- [ ] Favicon
- [ ] Hero background image/video
- [ ] Service icons
- [ ] Portfolio/project images
- [ ] Team photos (if applicable)
- [ ] Company graphics/illustrations

Your existing `hero-animation.mov` file has been moved to `/public/media/videos/` and can now be easily referenced in your components!
