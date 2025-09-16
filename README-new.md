# Artist Portfolio Website

A modern, responsive portfolio website template for artists to showcase their paintings and artwork. Built with React, TypeScript, React Router DOM, and Tailwind CSS.

## 🎨 Features

- **Responsive Design**: Fully responsive layout that works on all devices
- **Modern UI**: Clean, professional design with smooth animations
- **Gallery System**: Interactive gallery with filtering and sorting capabilities
- **Painting Modal**: Detailed view for individual artworks
- **Multi-page Navigation**: Home, Gallery, About, and Contact pages
- **Category Filtering**: Filter artworks by medium (Oil, Watercolor, Acrylic, Digital, Mixed Media)
- **Contact Form**: Professional contact form for inquiries
- **Mobile-First**: Optimized for mobile devices with collapsible navigation

## 🚀 Technologies Used

- **React 19** - Modern React with hooks
- **TypeScript** - Type-safe development
- **React Router DOM** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Vite** - Fast build tool and dev server

## 📱 Pages

### Home Page

- Hero section with call-to-action
- Featured artworks showcase
- Artist introduction preview
- Newsletter signup

### Gallery Page

- Complete artwork collection
- Category filtering (Oil, Watercolor, Acrylic, Digital, Mixed Media)
- Sorting options (Year, Price, Title)
- Interactive painting cards
- Modal view for detailed artwork information

### About Page

- Artist biography and journey
- Professional achievements and exhibitions
- Artistic philosophy
- Statistics and recognition

### Contact Page

- Professional contact form with inquiry types
- Contact information and studio details
- FAQ section
- Response time information

## 🎯 Key Components

### PaintingCard

- Displays artwork preview with image, title, and details
- Category badges and availability status
- Hover effects and smooth transitions
- Click to open detailed modal

### PaintingModal

- Full-screen artwork view
- Detailed information (medium, dimensions, year, price)
- Purchase inquiry buttons
- Keyboard navigation (ESC to close)

### Header

- Responsive navigation with mobile menu
- Active page highlighting
- Sticky positioning

### Footer

- Contact information
- Social media links
- Newsletter subscription
- Copyright information

## 📊 Sample Data

The project includes comprehensive sample data with:

- 8 sample paintings across different categories
- Professional artwork descriptions
- Realistic pricing and dimensions
- High-quality placeholder images from Unsplash
- Availability status and categorization

## 🛠️ Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd artist-portfolio
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The build files will be generated in the `dist/` directory.

## 🎨 Customization

### Adding Your Own Artwork

1. **Update the data file** (`src/data/paintings.ts`):

   - Replace sample paintings with your own artwork
   - Update image URLs, titles, descriptions, and prices
   - Modify categories as needed

2. **Replace images**:

   - Add your artwork images to the `public/images/` directory
   - Update the `imageUrl` fields in the paintings data

3. **Customize content**:
   - Update artist information in the About page
   - Modify contact details in the Contact page and Footer
   - Change the hero section content on the Home page

### Styling Customization

The project uses Tailwind CSS for styling. You can:

- Modify the color scheme by updating Tailwind classes
- Customize the layout and spacing
- Add custom CSS in `src/index.css`

### Adding New Features

The modular structure makes it easy to add new features:

- Add new pages in `src/view/pages/`
- Create new components in `src/view/components/`
- Update routing in `src/App.tsx`

## 📁 Project Structure

```
src/
├── data/
│   └── paintings.ts          # Artwork data and types
├── view/
│   ├── components/
│   │   ├── Header.tsx        # Navigation header
│   │   ├── Footer.tsx        # Site footer
│   │   ├── Layout.tsx        # Page layout wrapper
│   │   ├── PaintingCard.tsx  # Artwork preview card
│   │   ├── PaintingModal.tsx # Detailed artwork view
│   │   └── index.ts          # Component exports
│   └── pages/
│       ├── Home.tsx          # Landing page
│       ├── Gallery.tsx       # Artwork gallery
│       ├── About.tsx         # Artist information
│       ├── Contact.tsx       # Contact form
│       └── index.ts          # Page exports
├── App.tsx                   # Main app with routing
├── main.tsx                  # App entry point
└── index.css                 # Global styles
```

## 🎨 Design Features

- **Clean Typography**: Professional font choices and hierarchy
- **Color Scheme**: Modern blue accent with neutral grays
- **Interactive Elements**: Hover effects and smooth transitions
- **Accessibility**: Proper ARIA labels and keyboard navigation
- **Performance**: Optimized images and lazy loading
- **SEO Ready**: Semantic HTML structure

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

**Note**: This is a template project with sample data. Replace the sample content with your own artwork and information to create your personal portfolio website.
