# EliteMart - Premium E-Commerce Frontend

EliteMart is a modern, high-end, responsive E-Commerce React.js application featuring a beautiful **Sunset Orange & Black** theme. It has been built using Vite, React, Redux Toolkit, and vanilla CSS Modules, fetching dynamic inventory data from the **DummyJSON API**.

---

## 🎨 Theme Specifications
- **Primary Color**: Emerald Green (`#10B981`)
- **Secondary Color**: Mint Green (`#34D399`)
- **Accent Color (Buttons/Offers)**: Amber Orange (`#F59E0B`)
- **Background Light**: Slate Light (`#F8FAFC`)
- **Background Dark**: Slate Dark (`#0F172A`)
- **Design Elements**: Custom glassmorphism cards, responsive grids, image zoom effects, and slide-in toast notifications.

---

## ⚡ Tech Stack
- **Framework**: [Vite](https://vitejs.dev/) + [React.js](https://react.dev/)
- **State Management**: [Redux Toolkit](https://redux-toolkit.js.org/) (for Product listing caching, Shopping Cart aggregates, and Wishlist collections)
- **Routing**: [React Router DOM](https://reactrouter.com/) (declarative nested routes)
- **API Communication**: [Axios](https://axios-http.com/)
- **Icons**: [React Icons](https://react-icons.github.io/react-icons/) (Feather & Font Awesome packs)
- **Styling**: Scoped CSS Modules

---

## 🚀 Key Features
1. **Dynamic Catalog**: Full product listings driven by the DummyJSON API.
2. **Interactive Filters**: Instant price ranges, rating selections, and stock exclusion filters.
3. **Advanced Sorting**: Re-order lists by price, rating, or name.
4. **Rich Details Page**: View details with thumbnail selectors, discount badges, inventory indicators, and category-based recommendations.
5. **Robust Cart Slice**: Cart quantities adjustment, flat-rate delivery rules (free over $100), and checkout simulation.
6. **Persistent Wishlist**: Save items to a wishlist and move them to the cart instantly.
7. **Local Storage Sync**: Keeps cart and wishlist state saved across reloads.
8. **Dark Mode**: High-contrast dark theme driven by CSS custom variables.
9. **Toast Alerts**: Seamless slide-in notifications for user actions.
10. **Scroll to Top & Breadcrumbs**: Consistent UX navigation.

---

## 📂 Project Architecture
```
src/
├── assets/
├── components/
│   ├── Navbar/               # Sticky glass header with Search and counters
│   ├── Footer/               # Premium grid footer with newsletter form
│   ├── HeroBanner/           # Showcase landing panel
│   ├── ProductCard/          # Image hover zoom and quick action triggers
│   ├── CategoryFilter/       # Dynamic category badges slider
│   ├── Rating/               # Dynamic star rating renderer
│   ├── Loader/               # Spinners and skeleton cards
│   ├── EmptyCart/            # Reusable empty state layouts
│   ├── Pagination/           # Standard boundary pagination selector
│   └── Toast/                # Custom alert notification popup system
│
├── pages/
│   ├── Home/                 # Landing layout with reviews and features
│   ├── Products/             # Catalog grid with sidebar filters
│   ├── ProductDetails/       # Multi-image viewer, descriptions, related items
│   ├── Cart/                 # List of checkout items with aggregates
│   ├── Wishlist/             # Liked items panel
│   ├── Login/                # Prefilled mockup login form
│   ├── Register/             # Signup form with confirm validations
│   └── NotFound/             # Retro 404 page
│
├── services/
│   └── api.js                # Base axios endpoint configurations
│
├── redux/
│   ├── store.js              # Global Redux store registry
│   ├── productSlice.js       # Fetch catalog thunks
│   ├── cartSlice.js          # Cart item math operations
│   └── wishlistSlice.js      # Liked item collection handlers
│
├── App.jsx                   # Router mount and global layouts
└── main.jsx                  # React DOM mount point + Redux provider wrapping
```

---

## ⚙️ Installation & Setup

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd ecommerce-app
   ```

2. **Install Node dependencies**:
   ```bash
   npm install
   ```

3. **Start the local development server**:
   ```bash
   npm run dev
   ```
   Open your browser and navigate to `http://localhost:5173` (or the port specified by Vite).

4. **Compile production build**:
   ```bash
   npm run build
   ```
   This generates compiled code under the `dist/` directory.
