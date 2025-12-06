# SMS Budget Manager - Full Stack Application

A complete budget and expense management application built with React, Node.js, Express, and MongoDB.

![License](https://img.shields.io/badge/license-ISC-blue)
![Version](https://img.shields.io/badge/version-1.0.0-green)

## 🎯 Overview

SMS Budget Manager is a full-stack web application that helps users:
- Track deposits and expenses
- Create and manage budgets
- Analyze spending patterns
- Export financial data
- Manage user profiles

## 🚀 Quick Start

### Prerequisites
- Node.js v14+
- MongoDB
- npm or yarn

### Installation (Windows)
```bash
# Run setup script
setup.bat

# Or manual setup
cd sms_budget_backend
npm install
# Edit .env with MongoDB URI
npm run dev

# In another terminal
cd sms_budget
npm install
npm start
```

### Installation (macOS/Linux)
```bash
# Run setup script
chmod +x setup.sh
./setup.sh

# Or manual setup
cd sms_budget_backend
npm install
# Edit .env with MongoDB URI
npm run dev

# In another terminal
cd sms_budget
npm install
npm start
```

## 📁 Project Structure

```
sms-budget-manager/
├── sms_budget/                 # React Frontend
│   ├── src/
│   │   ├── pages/              # Page components
│   │   ├── components/         # Reusable components
│   │   ├── styles/             # CSS styles
│   │   ├── services/           # API services
│   │   └── App.js
│   ├── .env                    # Frontend config
│   ├── package.json
│   └── README.md
│
├── sms_budget_backend/         # Node/Express Backend
│   ├── models/                 # Database models
│   ├── routes/                 # API routes
│   ├── middleware/             # Express middleware
│   ├── server.js               # Main server file
│   ├── .env                    # Backend config
│   ├── package.json
│   ├── README.md
│   └── SETUP.md
│
└── Documentation Files
    ├── FULL_STACK_GUIDE.md
    ├── setup.bat
    └── setup.sh
```

## ✨ Features

### Authentication & Security
- ✅ User registration with validation
- ✅ Secure login with JWT tokens
- ✅ Password hashing with bcryptjs
- ✅ Protected API routes
- ✅ User session management

### Transaction Management
- ✅ Add deposits and expenses
- ✅ View transaction history
- ✅ Edit transactions
- ✅ Delete transactions
- ✅ Filter by date range
- ✅ Real-time statistics
- ✅ Export transaction data

### Budget Management
- ✅ Create budgets by category
- ✅ Track spending against budget
- ✅ Visual progress indicators
- ✅ Budget status management
- ✅ Edit and delete budgets

### User Interface
- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Modern UI with gradients
- ✅ Intuitive navigation
- ✅ Dark mode ready
- ✅ Real-time updates

### Data Management
- ✅ MongoDB persistence
- ✅ Data validation
- ✅ Error handling
- ✅ Transaction logging
- ✅ User data isolation

## 🛠 Technology Stack

### Frontend
- **React** 19.2.1 - UI framework
- **JavaScript ES6+** - Language
- **CSS3** - Styling with flexbox and grid
- **Local Storage** - Client-side data persistence

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin requests

### Tools & Libraries
- **npm** - Package manager
- **Nodemon** - Development auto-reload
- **dotenv** - Environment configuration
- **Express Validator** - Input validation

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api
```

### Authentication Endpoints
```
POST   /auth/register     - Register new user
POST   /auth/login        - Login user
```

### Transaction Endpoints
```
GET    /transactions              - Get all transactions
GET    /transactions/:id          - Get specific transaction
POST   /transactions              - Create transaction
PUT    /transactions/:id          - Update transaction
DELETE /transactions/:id          - Delete transaction
GET    /transactions/summary/stats - Get summary statistics
```

### Budget Endpoints
```
GET    /budgets          - Get all budgets
GET    /budgets/:id      - Get specific budget
POST   /budgets          - Create budget
PUT    /budgets/:id      - Update budget
DELETE /budgets/:id      - Delete budget
```

### User Endpoints
```
GET    /users/me         - Get user profile
PUT    /users/profile    - Update user profile
```

## 🔐 Security Features

- ✅ Password hashing with salt
- ✅ JWT token authentication
- ✅ Protected routes with middleware
- ✅ Input validation and sanitization
- ✅ CORS protection
- ✅ Environment variable secrets
- ✅ User data isolation
- ✅ Secure cookie settings

## 📊 Database Models

### User
```javascript
{
  username: String (unique),
  email: String (unique),
  mobile: String,
  fullName: String,
  password: String (hashed),
  createdAt: Date
}
```

### Transaction
```javascript
{
  userId: ObjectId,
  type: String (DEPOSIT | EXPENSE),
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

### Budget
```javascript
{
  userId: ObjectId,
  name: String,
  amount: Number,
  spent: Number,
  category: String,
  startDate: Date,
  endDate: Date,
  status: String (active | completed | cancelled),
  createdAt: Date,
  updatedAt: Date
}
```

## 🚀 Running the Application

### Terminal 1 - Backend
```bash
cd sms_budget_backend
npm run dev
# Server running on http://localhost:5000
```

### Terminal 2 - Frontend
```bash
cd sms_budget
npm start
# App running on http://localhost:3000
```

## 🧪 Testing

### Using Postman
1. Register user
2. Login to get token
3. Add Bearer token to Authorization header
4. Test endpoints

### Using cURL
```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"username":"user","email":"user@email.com",...}'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"user","password":"pass"}'

# Get transactions
curl -X GET http://localhost:5000/api/transactions \
  -H "Authorization: Bearer TOKEN"
```

## 🌐 Deployment

### Frontend (Vercel/Netlify)
1. Build: `npm run build`
2. Deploy build folder
3. Set environment variables

### Backend (Heroku/Railway)
1. Set environment variables
2. Push to deployment platform
3. Start server

## 📋 Environment Variables

### Backend (.env)
```env
MONGODB_URI=mongodb://localhost:27017/sms_budget
PORT=5000
JWT_SECRET=your_secret_key
NODE_ENV=development
```

### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:5000/api
```

## 🐛 Troubleshooting

### Backend Issues
- MongoDB not running: Start MongoDB service
- Port in use: Change PORT in .env
- Connection failed: Check MONGODB_URI

### Frontend Issues
- API not responding: Verify backend is running
- CORS error: Check frontend URL in CORS config
- Token invalid: Login again to get new token

See detailed troubleshooting in:
- `sms_budget_backend/SETUP.md`
- `sms_budget/QUICK_START.md`

## 📝 Documentation

- **Full Stack Guide**: `FULL_STACK_GUIDE.md`
- **Backend Setup**: `sms_budget_backend/SETUP.md`
- **Backend API**: `sms_budget_backend/README.md`
- **Frontend Guide**: `sms_budget/PROJECT_GUIDE.md`
- **Frontend Quick Start**: `sms_budget/QUICK_START.md`

## 🗺 Roadmap

### Completed ✅
- User authentication (register/login)
- Transaction management (CRUD)
- Budget tracking
- Basic UI/UX
- Backend API

### In Progress 🔄
- Email notifications
- Monthly reports
- Advanced analytics
- Mobile optimization

### Planned 🔮
- Two-factor authentication
- Data export (PDF/CSV)
- Recurring transactions
- Mobile app (React Native)
- Dark mode
- Multilingual support
- Advanced analytics

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the ISC License - see LICENSE file for details.

## 👥 Authors

- Created: December 6, 2025
- Version: 1.0.0

## 💬 Support

For support or questions:
1. Check documentation files
2. Review API endpoints
3. Check troubleshooting sections
4. Review console logs for errors

## 🔗 Quick Links

- [Frontend README](./sms_budget/README.md)
- [Backend README](./sms_budget_backend/README.md)
- [Backend Setup](./sms_budget_backend/SETUP.md)
- [Full Stack Guide](./FULL_STACK_GUIDE.md)

---

**Happy budgeting! 💰**
