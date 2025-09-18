# Product Listing Page

A modern, responsive e-commerce product listing page built with React, TypeScript, and Tailwind CSS.

## Features

- **Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **Advanced Filtering**: Filter by categories, colors, and price range
- **Sorting Options**: Sort by name, price, and popularity
- **Color Selection**: Visual color swatches with product preview
- **Pagination**: Navigate through products with clean pagination
- **Search Functionality**: Search through products (UI ready)
- **Interactive Components**: Hover effects, animations, and micro-interactions

## Tech Stack

- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Lucide React** for icons
- **Vite** for build tooling

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd product-listing-page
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

## Project Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx          # Navigation bar with search
│   │   ├── Sidebar.tsx         # Filters sidebar
│   │   └── Footer.tsx          # Footer component
│   ├── product/
│   │   ├── ProductCard.tsx     # Individual product card
│   │   └── ProductGrid.tsx     # Products grid layout
│   └── ui/
│       ├── Badge.tsx           # HOT/Discount badges
│       ├── Rating.tsx          # Star rating component
│       ├── ColorSwatch.tsx     # Color selection swatches
│       └── Pagination.tsx      # Pagination controls
├── data/
│   └── mockProducts.ts         # Mock product data
├── hooks/
│   └── useFilters.ts          # Custom hook for filtering logic
├── types/
│   └── product.ts             # TypeScript interfaces
└── App.tsx                    # Main application component
```

## Key Components

### ProductCard
- Displays product image, name, price, rating, and colors
- Supports HOT badges and discount indicators
- Interactive color selection with visual feedback
- Hover effects for better UX

### Sidebar
- Expandable/collapsible filter sections
- Category checkboxes with at least 6 items each
- Color swatches for visual color selection
- Price range filters with quick select options
- Mobile-responsive drawer on smaller screens

### Filtering & Sorting
- Real-time filtering by category, color, and price
- Multiple sort options (name, price, popularity)
- Pagination with URL state management ready
- Empty state handling with helpful messages

## Responsive Design

- **Mobile (320px+)**: Single column layout, drawer sidebar
- **Tablet (768px+)**: Two-column product grid
- **Desktop (1024px+)**: Multi-column layout with persistent sidebar

## Performance Features

- Lazy loading for product images
- Efficient filtering with useMemo hooks
- Optimized re-renders with proper key props
- Responsive image loading

## Accessibility

- Keyboard navigation support
- ARIA labels for interactive elements
- Focus management for modal/drawer states
- Alt text for all images
- Semantic HTML structure

## Build & Deployment

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

### Deploy to Vercel
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically

### Deploy to Netlify
1. Build the project: `npm run build`
2. Upload the `dist` folder to Netlify
3. Or connect your GitHub repository

## Customization

### Adding New Products
Edit `src/data/mockProducts.ts` to add more products with the following structure:

```typescript
{
  id: number,
  name: string,
  price: number,
  discountPrice?: number,
  discountPercent?: number,
  ratingValue: number,
  ratingCount: number,
  isHot: boolean,
  colors: string[],
  category: string,
  imageUrl: string
}
```

### Styling
The project uses Tailwind CSS. Customize colors, spacing, and components by modifying the Tailwind classes or extending the configuration in `tailwind.config.js`.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is for educational and portfolio purposes.