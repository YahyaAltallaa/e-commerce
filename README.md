# CyberMart E-Commerce Platform

A modern, full-featured e-commerce platform built with Next.js 16, Chakra UI v3, and Neon PostgreSQL. Features a unique black background with green neon glow aesthetic throughout.

## ✨ Features

- **Modern Tech Stack**: Next.js 16, React 19, TypeScript
- **Beautiful UI**: Chakra UI v3 with custom dark theme and neon glow effects
- **Database**: Neon PostgreSQL with Prisma ORM
- **Authentication**: NextAuth.js integration ready
- **Shopping Features**:
  - Product catalog with search and filtering
  - Shopping cart management with Zustand
  - Multi-step checkout process
  - Order history and tracking
- **User Dashboard**: Profile management and order history
- **Responsive Design**: Mobile-first approach with full responsiveness
- **API Routes**: RESTful API endpoints for all major operations
- **Cyber Aesthetic**: Black (#000000) backgrounds, white (#FFFFFF) text, and green (#00FF00) neon glow effects

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm or yarn
- PostgreSQL database (Neon recommended)

### Installation

1. **Navigate to project directory**
   ```bash
   cd your-project
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```
   
   Update `.env.local` with your configuration:
   ```
   DATABASE_URL=postgresql://user:password@host:5432/ecommerce
   NEXTAUTH_URL=http://localhost:3000
   NEXTAUTH_SECRET=your-secret-key
   NEXT_PUBLIC_API_URL=http://localhost:3000
   ```

4. **Set up the database**
   ```bash
   npx prisma db push
   npx prisma generate
   ```

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
├── app/
│   ├── api/              # API routes
│   ├── auth/             # Authentication pages
│   ├── cart/             # Shopping cart page
│   ├── checkout/         # Checkout flow
│   ├── dashboard/        # User dashboard
│   ├── products/         # Product pages
│   ├── layout.tsx        # Root layout
│   ├── page.tsx          # Home page
│   └── globals.css       # Global styles
├── components/           # Reusable components
│   ├── navbar.tsx
│   └── footer.tsx
├── lib/                  # Utility libraries
│   ├── db.ts             # Prisma client
│   └── theme.ts          # Chakra theme
├── prisma/              # Database schema
│   └── schema.prisma
├── types/               # TypeScript types
├── utils/               # Utility functions
│   ├── api.ts
│   ├── cart-store.ts    # Zustand cart store
│   └── constants.ts
└── public/              # Static assets
```

## 🎨 Design Theme

### Colors
- **Background**: `#000000` (Pure Black)
- **Text**: `#FFFFFF` (Pure White)
- **Accent/Glow**: `#00FF00` (Neon Green) or `#39FF14` (Lime Green)

### Effects
- Neon glow box-shadows on cards and buttons
- Smooth transitions and hover animations
- Custom scrollbar styling
- Flickering text animations available

## 🔧 Available Scripts

```bash
# Development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Database operations
npm run db:push      # Push schema to database
npm run db:generate  # Generate Prisma client
npm run db:studio    # Open Prisma Studio

# Linting
npm run lint
```

## 📚 API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/[id]` - Get product by ID
- `POST /api/products` - Create product (admin)
- `PUT /api/products/[id]` - Update product (admin)
- `DELETE /api/products/[id]` - Delete product (admin)

### Categories
- `GET /api/categories` - Get all categories
- `POST /api/categories` - Create category (admin)

### Orders
- `GET /api/orders` - Get all orders
- `GET /api/orders/[id]` - Get order by ID
- `POST /api/orders` - Create order
- `PUT /api/orders/[id]` - Update order status

## 🔐 Authentication

The application includes authentication UI pages ready for NextAuth.js integration:
- Login page: `/auth/login`
- Register page: `/auth/register`
- Dashboard (protected): `/dashboard`

To enable authentication:
1. Install NextAuth.js: `npm install next-auth`
2. Create `app/api/auth/[...nextauth].ts`
3. Configure providers in the file

## 💾 Database Schema

The Prisma schema includes:
- **User**: User accounts with email and password
- **Product**: Product catalog
- **Category**: Product categories
- **Order**: Customer orders
- **OrderItem**: Order line items

## 🎯 Cart Management

Uses Zustand for client-side cart state management:
```typescript
import { useCart } from '@/utils/cart-store';

const { items, addItem, removeItem, updateQuantity } = useCart();
```

## 📦 Dependencies

### Core
- `next` - React framework
- `react` - UI library
- `react-dom` - DOM rendering

### UI & Styling
- `@chakra-ui/react` - Component library
- `@emotion/react` & `@emotion/styled` - CSS-in-JS
- `framer-motion` - Animations

### State Management
- `zustand` - Lightweight state management
- `@tanstack/react-query` - Server state management

### Database
- `@prisma/client` - Database ORM
- `prisma` - Database toolkit

### Forms
- `react-hook-form` - Form management
- `zod` - Schema validation

### Authentication
- `next-auth` - Authentication solution
- `bcryptjs` - Password hashing

### Other
- `axios` - HTTP client
- `stripe` - Payment processing

## 🌐 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📝 Environment Variables

```env
# Database
DATABASE_URL=postgresql://...

# Authentication
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=generate-a-secret

# API
NEXT_PUBLIC_API_URL=http://localhost:3000

# Payments (optional)
STRIPE_PUBLIC_KEY=pk_test_...
STRIPE_SECRET_KEY=sk_test_...
```

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Docker
```bash
docker build -t cybermart .
docker run -p 3000:3000 cybermart
```

## 📖 Documentation

- [Next.js Docs](https://nextjs.org/docs)
- [Chakra UI Docs](https://chakra-ui.com/docs)
- [Prisma Docs](https://www.prisma.io/docs/)
- [TypeScript Docs](https://www.typescriptlang.org/docs/)

## 🤝 Contributing

Contributions are welcome! Please follow these steps:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 💬 Support

For support, email support@cybermart.com or visit our website.

## 🔮 Future Enhancements

- [ ] Product reviews and ratings
- [ ] Wishlist functionality
- [ ] Advanced search with AI
- [ ] Real-time inventory
- [ ] Social features
- [ ] Mobile app
- [ ] Advanced analytics
- [ ] Recommendation engine

---

Built with ❤️ by the CyberMart team

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
