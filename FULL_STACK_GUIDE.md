# Complete SMS Budget Manager - Full Stack Guide

## Project Structure

```
WKDEC5/
├── sms_budget/                 (React Frontend)
│   ├── src/
│   │   ├── pages/
│   │   ├── components/
│   │   ├── styles/
│   │   ├── services/
│   │   │   └── api.js          (API Service)
│   │   ├── App.js
│   │   └── index.js
│   ├── .env
│   ├── package.json
│   └── README.md
│
└── sms_budget_backend/         (Node/Express Backend)
    ├── models/
    │   ├── User.js
    │   ├── Transaction.js
    │   └── Budget.js
    ├── routes/
    │   ├── auth.js
    │   ├── transactions.js
    │   ├── budgets.js
    │   └── users.js
    ├── middleware/
    │   └── auth.js
    ├── server.js
    ├── .env
    ├── .env.example
    ├── package.json
    ├── README.md
    └── SETUP.md
```

## Getting Started

### Part 1: Backend Setup

1. **Install MongoDB**
   - Download from https://www.mongodb.com/try/download/community
   - Or use Docker: `docker run -d -p 27017:27017 --name mongodb mongo`
   - Or use MongoDB Atlas cloud

2. **Setup Backend**
```bash
cd sms_budget_backend
npm install
```

3. **Configure .env**
```bash
cp .env.example .env
# Edit .env with your MongoDB connection string
MONGODB_URI=mongodb://localhost:27017/sms_budget
PORT=5000
JWT_SECRET=your_secret_key
NODE_ENV=development
```

4. **Start Backend**
```bash
npm run dev
# Server running on http://localhost:5000
```

### Part 2: Frontend Setup

1. **Install Dependencies**
```bash
cd sms_budget
npm install
```

2. **Configure .env**
```
REACT_APP_API_URL=http://localhost:5000/api
```

3. **Start Frontend**
```bash
npm start
# App running on http://localhost:3000
```

## Features

### Authentication
- ✅ User Registration (username, email, password, full name, mobile)
- ✅ User Login with JWT
- ✅ Secure password hashing
- ✅ Token-based authentication

### Expense Management
- ✅ Add Deposits
- ✅ Add Expenses
- ✅ View all transactions
- ✅ Edit transactions
- ✅ Delete transactions
- ✅ Filter by date range
- ✅ Export data

### Budget Management
- ✅ Create budgets
- ✅ Track spending
- ✅ Delete budgets
- ✅ Category-based budgets
- ✅ Progress tracking

### User Profile
- ✅ View profile
- ✅ Update profile information
- ✅ Manage account

## API Endpoints Summary

| Method | Endpoint | Auth | Purpose |
|--------|----------|------|---------|
| POST | /api/auth/register | No | Register new user |
| POST | /api/auth/login | No | Login user |
| GET | /api/transactions | Yes | Get all transactions |
| POST | /api/transactions | Yes | Create transaction |
| PUT | /api/transactions/:id | Yes | Update transaction |
| DELETE | /api/transactions/:id | Yes | Delete transaction |
| GET | /api/transactions/summary/stats | Yes | Get summary stats |
| GET | /api/budgets | Yes | Get all budgets |
| POST | /api/budgets | Yes | Create budget |
| PUT | /api/budgets/:id | Yes | Update budget |
| DELETE | /api/budgets/:id | Yes | Delete budget |
| GET | /api/users/me | Yes | Get user profile |
| PUT | /api/users/profile | Yes | Update profile |

## Testing Workflow

### 1. Register New User
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "demo",
    "email": "demo@example.com",
    "password": "demo123",
    "fullName": "Demo User",
    "mobile": "9876543210"
  }'
```

### 2. Login
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "demo",
    "password": "demo123"
  }'
```

### 3. Add Transaction
```bash
# Copy token from login response
TOKEN="your_token_here"

curl -X POST http://localhost:5000/api/transactions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "type": "DEPOSIT",
    "amount": 500,
    "reason": "Salary",
    "date": "2025-12-06"
  }'
```

## Deployment

### Frontend (Vercel/Netlify)
```bash
cd sms_budget
npm run build
# Deploy build folder
```

### Backend (Heroku)
```bash
# Create Heroku app
heroku create your-app-name

# Set environment variables
heroku config:set MONGODB_URI=<your_mongodb_url>
heroku config:set JWT_SECRET=<strong_secret>

# Deploy
git push heroku main
```

## Database

### MongoDB Schema

**Users Collection**
```javascript
{
  _id: ObjectId,
  username: String,
  email: String,
  mobile: String,
  fullName: String,
  password: String (hashed),
  createdAt: Date
}
```

**Transactions Collection**
```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  type: String, // DEPOSIT or EXPENSE
  amount: Number,
  reason: String,
  date: Date,
  category: String,
  description: String,
  status: String,
  createdAt: Date,
  updatedAt: Date
}
```

**Budgets Collection**
```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  name: String,
  amount: Number,
  spent: Number,
  category: String,
  startDate: Date,
  endDate: Date,
  description: String,
  status: String,
  createdAt: Date,
  updatedAt: Date
}
```

## Development Commands

### Frontend
```bash
npm start          # Start dev server
npm build          # Build for production
npm test           # Run tests
npm run eject      # Eject from CRA
```

### Backend
```bash
npm run dev        # Start with nodemon
npm start          # Start production
npm test           # Run tests
```

## Security Checklist

- [x] Password hashing with bcryptjs
- [x] JWT authentication
- [x] Input validation
- [x] CORS protection
- [x] Environment variables for secrets
- [ ] HTTPS in production
- [ ] Rate limiting
- [ ] Input sanitization
- [ ] CSRF protection
- [ ] Regular security updates

## Performance Optimization

- MongoDB indexes for fast queries
- Pagination for large datasets
- JWT token caching
- Environment-based configuration
- Error handling and logging
- GZIP compression ready

## Troubleshooting

### Backend won't start
- Check MongoDB is running
- Verify .env file exists
- Check port 5000 is available
- See backend SETUP.md

### Frontend won't connect to backend
- Verify backend is running
- Check REACT_APP_API_URL in .env
- Check browser console for errors
- Verify CORS is enabled

### Database errors
- Check MongoDB connection string
- Verify database exists
- Check user permissions
- Review MongoDB logs

## Next Steps

1. ✅ Implement complete authentication
2. ✅ Create transaction management
3. ✅ Build budget tracking
4. ✅ Add user profiles
5. 🔄 Add email notifications
6. 🔄 Add monthly reports
7. 🔄 Add data export (PDF/CSV)
8. 🔄 Mobile app (React Native)

## Support & Documentation

- Frontend: `sms_budget/README.md`
- Backend: `sms_budget_backend/README.md`
- Setup: `sms_budget_backend/SETUP.md`
- Quick Start: `sms_budget/QUICK_START.md`

## License

ISC - Open source project

---

**Built with:**
- React 19
- Node.js/Express
- MongoDB
- JWT Authentication
- RESTful API

**Created:** December 6, 2025
