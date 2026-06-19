# Complete Booking System

A fully functional booking system with user authentication, service management, payment processing, and admin dashboard.

## Features

✅ **User Authentication** - Register, Login, JWT tokens  
✅ **Service Management** - Browse and manage services  
✅ **Booking System** - Book services with date/time selection  
✅ **Payment Integration** - Stripe payment processing  
✅ **Admin Dashboard** - View stats and manage bookings  
✅ **Email Notifications** - Booking confirmations  
✅ **Responsive Design** - Mobile-friendly UI  

## Tech Stack

- **Frontend:** React 18, Tailwind CSS, Stripe.js
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **Authentication:** JWT (JSON Web Tokens)
- **Payment:** Stripe API

## Project Structure

```
booking-system/
├── client/                 # React frontend
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       └── App.js
├── models/                 # MongoDB schemas
│   ├── User.js
│   ├── Service.js
│   └── Booking.js
├── routes/                 # API endpoints
│   ├── auth.js
│   ├── services.js
│   ├── bookings.js
│   ├── payments.js
│   └── admin.js
├── server.js               # Express server
├── package.json
└── .env.example
```

## Setup Instructions

### 1. Prerequisites
- Node.js (v14+)
- MongoDB account
- Stripe account (for payments)
- Git

### 2. Clone & Install

```bash
git clone https://github.com/yourusername/booking-system.git
cd booking-system
npm install
cd client && npm install && cd ..
```

### 3. Environment Variables

Create `.env` file:

```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/booking-system
JWT_SECRET=your_jwt_secret_key_here
PORT=5000
NODE_ENV=development
STRIPE_SECRET_KEY=sk_test_xxxxx
STRIPE_PUBLIC_KEY=pk_test_xxxxx
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
CLIENT_URL=http://localhost:3000
```

### 4. MongoDB Setup

1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a cluster
4. Get your connection string
5. Replace in `.env`

### 5. Stripe Setup

1. Go to https://stripe.com
2. Create account and get API keys
3. Add keys to `.env`
4. For testing, use Stripe test cards

### 6. Run Locally

```bash
# Terminal 1 - Backend
npm run dev

# Terminal 2 - Frontend
cd client && npm start
```

Visit `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Services
- `GET /api/services` - List all services
- `GET /api/services/:id` - Get service details
- `POST /api/services` - Create service (admin)
- `PUT /api/services/:id` - Update service (admin)

### Bookings
- `POST /api/bookings` - Create booking
- `GET /api/bookings/user/my-bookings` - Get user bookings
- `GET /api/bookings` - Get all bookings (admin)
- `PUT /api/bookings/:id` - Update booking status

### Payments
- `POST /api/payments/create-intent` - Create payment intent
- `POST /api/payments/confirm` - Confirm payment

### Admin
- `GET /api/admin/stats` - Dashboard statistics
- `GET /api/admin/bookings/recent` - Recent bookings

## Deployment

### Option 1: Vercel (Frontend) + Railway (Backend)

**Frontend (Vercel):**
```bash
npm i -g vercel
cd client
vercel
```

**Backend (Railway):**
1. Go to https://railway.app
2. Connect GitHub repo
3. Deploy
4. Add environment variables in Railway dashboard

### Option 2: Heroku

```bash
heroku create your-app-name
heroku config:set MONGODB_URI=your_uri
heroku config:set STRIPE_SECRET_KEY=your_key
git push heroku main
```

### Option 3: AWS/DigitalOcean

See deployment guides in documentation.

## Test Credentials

**Admin User:**
- Email: admin@example.com
- Password: Admin@123

**Stripe Test Card:**
- Card: 4242 4242 4242 4242
- Expiry: 12/25
- CVC: 123

## User Flow Diagram

```
┌─────────────┐
│   Landing   │
│    Page     │
└──────┬──────┘
       │
       ├──→ Login/Register
       │
       └──→ Browse Services
              │
              └──→ Select Service
                   │
                   └──→ Choose Date/Time
                        │
                        └──→ Add Payment Info
                             │
                             └──→ Confirm Booking
                                  │
                                  ├──→ View My Bookings
                                  │
                                  └──→ Admin Dashboard (if admin)
```

## File Structure Flow

```
User Request
    │
    ├─→ Frontend (React)
    │   ├─→ Pages
    │   ├─→ Components
    │   └─→ API Calls
    │
    └─→ Backend (Express)
        ├─→ Routes
        ├─→ Models (MongoDB)
        ├─→ Authentication
        └─→ Payments (Stripe)
```

## Troubleshooting

### MongoDB Connection Error
- Check MongoDB URI is correct
- Whitelist your IP in MongoDB Atlas
- Ensure MongoDB is running

### Stripe Error
- Verify API keys are correct
- Use test keys for development
- Check Stripe account is active

### CORS Error
- Ensure `cors` package is installed
- Check CORS middleware in server.js
- Verify frontend URL in environment variables

## Support

For issues, create a GitHub issue or contact support.

## License

MIT License - feel free to use this project
