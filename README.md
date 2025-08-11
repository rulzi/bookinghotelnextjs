# Hotel Booking Application

Aplikasi booking hotel yang dibangun dengan Next.js, TypeScript, dan Tailwind CSS.

## Fitur Utama

### User Features
- **Authentication**: Login & Register dengan validasi form dan JWT
- **Hotel Search**: Pencarian hotel dengan filter lokasi, harga, rating, dan fasilitas
- **Hotel Detail**: Tampilan detail hotel dengan foto, fasilitas, ulasan, dan tipe kamar
- **Booking System**: Form booking dengan pilihan tanggal, jumlah tamu, dan tipe kamar
- **Payment**: Dummy payment gateway dengan berbagai metode pembayaran
- **Order Management**: Daftar pesanan dengan status (menunggu, terkonfirmasi, dibatalkan)
- **Review System**: Tulis ulasan dan rating setelah menginap

### Admin Features
- **Super Admin Dashboard**: Kelola semua hotel, user, dan laporan global
- **Hotel Admin Dashboard**: Kelola hotel, kamar, booking, dan laporan hotel
- **Booking Management**: Konfirmasi atau tolak booking
- **Statistics**: Dashboard dengan statistik dan grafik

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Styling**: Tailwind CSS
- **Form Handling**: React Hook Form + Zod validation
- **HTTP Client**: Axios
- **Icons**: Lucide React
- **Date Handling**: date-fns
- **Authentication**: JWT dengan HttpOnly cookies

## Struktur Folder

```
src/
├── app/                    # App Router pages
│   ├── admin/             # Super admin pages
│   ├── hotel-admin/       # Hotel admin pages
│   ├── hotels/            # Hotel listing & detail
│   ├── booking/           # Booking form
│   ├── payment/           # Payment page
│   ├── orders/            # User orders
│   ├── reviews/           # Review system
│   ├── login/             # Login page
│   └── register/          # Register page
├── components/            # Reusable components
│   ├── ui/               # UI components (Button, Input, Navbar)
│   ├── forms/            # Form components
│   └── cards/            # Card components
└── lib/                  # Utilities
    ├── api.ts            # Axios configuration
    ├── auth.ts           # Authentication utilities
    └── validations.ts    # Zod schemas
```

## API Integration

Aplikasi ini mengonsumsi API dari backend dengan endpoint:
- Base URL: `http://localhost:8080`
- Swagger Documentation: `http://localhost:8080/docs/swagger.yaml`

### Authentication
- JWT token disimpan dalam HttpOnly cookies untuk keamanan
- Automatic token refresh dan redirect ke login jika expired
- Role-based access control (guest, hotel_admin, super_admin)

### Protected Routes
- `/booking/*` - Memerlukan authentication
- `/orders/*` - Memerlukan authentication
- `/reviews/*` - Memerlukan authentication
- `/admin/*` - Memerlukan role super_admin
- `/hotel-admin/*` - Memerlukan role hotel_admin

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Jalankan development server:
```bash
npm run dev
```

3. Buka [http://localhost:3000](http://localhost:3000)

## Environment Variables

Pastikan backend API berjalan di `http://localhost:8080` atau sesuaikan `API_BASE_URL` di `src/lib/api.ts`.

## Features Detail

### 1. Authentication System
- Form validation dengan Zod
- Secure cookie storage
- Role-based redirects
- Auto logout on token expiry

### 2. Hotel Search & Filter
- Real-time search
- Filter by location, price range, rating
- Responsive grid layout
- Pagination support

### 3. Booking Flow
- Date validation (check-in/out)
- Guest count selection
- Room availability check
- Price calculation
- Payment integration

### 4. Admin Dashboards
- Statistics cards
- Recent bookings/hotels
- Booking status management
- Revenue tracking

### 5. Review System
- Star rating (1-5)
- Comment validation
- Post-stay review only
- Display on hotel detail

## Responsive Design

Aplikasi fully responsive dengan breakpoints:
- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## Security Features

- JWT token in HttpOnly cookies
- CSRF protection
- Input validation & sanitization
- Role-based access control
- Secure API communication

## Performance Optimizations

- Next.js App Router
- Component lazy loading
- Image optimization
- API response caching
- Minimal bundle size