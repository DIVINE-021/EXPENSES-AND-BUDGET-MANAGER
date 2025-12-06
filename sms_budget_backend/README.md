# SMS Budget Manager - Backend API

A complete Node.js/Express backend for the SMS Budget Manager application with MongoDB database integration.

## Features

- User authentication with JWT
- Transaction management (deposits and expenses)
- Budget creation and tracking
- User profile management
- RESTful API endpoints
- MongoDB integration
- CORS support
- Input validation

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or cloud)
- npm or yarn

## Installation

1. **Install dependencies**:
```bash
cd sms_budget_backend
npm install
```

2. **Configure environment variables**:
   - Create or edit `.env` file
   - Set MongoDB URI, JWT secret, and port

```env
MONGODB_URI=mongodb://localhost:27017/sms_budget
PORT=5000
JWT_SECRET=your_jwt_secret_key_change_this_in_production
NODE_ENV=development
```

3. **Start the server**:

Development mode (with auto-reload):
```bash
npm run dev
```

Production mode:
```bash
npm start
```

The server will run on `http://localhost:5000`

## API Endpoints

### Authentication

#### Register User
```
POST /api/auth/register
Content-Type: application/json

{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "password123",
  "fullName": "John Doe",
  "mobile": "9876543210"
}

Response: { token, user }
```

#### Login User
```
POST /api/auth/login
Content-Type: application/json

{
  "username": "john_doe",
  "password": "password123"
}

Response: { token, user }
```

### Transactions

#### Get All Transactions
```
GET /api/transactions
Authorization: Bearer <token>

Response: [{ id, type, amount, reason, date, ... }]
```

#### Get Transaction by ID
```
GET /api/transactions/:id
Authorization: Bearer <token>

Response: { id, type, amount, reason, date, ... }
```

#### Create Transaction
```
POST /api/transactions
Authorization: Bearer <token>
Content-Type: application/json

{
  "type": "DEPOSIT" | "EXPENSE",
  "amount": 100.50,
  "reason": "Salary" | "Food",
  "date": "2025-12-06",
  "category": "Income" | "Food",
  "description": "Optional description"
}

Response: { message, transaction }
```

#### Update Transaction
```
PUT /api/transactions/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "amount": 150.50,
  "reason": "Updated reason",
  "date": "2025-12-07"
}

Response: { message, transaction }
```

#### Delete Transaction
```
DELETE /api/transactions/:id
Authorization: Bearer <token>

Response: { message }
```

#### Get Summary Stats
```
GET /api/transactions/summary/stats
Authorization: Bearer <token>

Response: { totalDeposit, totalExpense, balance, transactionCount }
```

### Budgets

#### Get All Budgets
```
GET /api/budgets
Authorization: Bearer <token>

Response: [{ id, name, amount, spent, category, ... }]
```

#### Get Budget by ID
```
GET /api/budgets/:id
Authorization: Bearer <token>

Response: { id, name, amount, spent, category, ... }
```

#### Create Budget
```
POST /api/budgets
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Monthly Groceries",
  "amount": 500.00,
  "category": "Food",
  "startDate": "2025-12-01",
  "endDate": "2025-12-31",
  "description": "Grocery budget for December"
}

Response: { message, budget }
```

#### Update Budget
```
PUT /api/budgets/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "spent": 250.00,
  "status": "active" | "completed" | "cancelled"
}

Response: { message, budget }
```

#### Delete Budget
```
DELETE /api/budgets/:id
Authorization: Bearer <token>

Response: { message }
```

### User Profile

#### Get Current User
```
GET /api/users/me
Authorization: Bearer <token>

Response: { id, username, email, fullName, mobile, ... }
```

#### Update Profile
```
PUT /api/users/profile
Authorization: Bearer <token>
Content-Type: application/json

{
  "fullName": "John Updated",
  "mobile": "9876543211",
  "email": "john.new@example.com"
}

Response: { message, user }
```

### Health Check
```
GET /api/health

Response: { status: "Backend is running!" }
```

## Database Schema

### User
```javascript
{
  _id: ObjectId,
  username: String (unique, required),
  email: String (unique, required),
  mobile: String (required),
  fullName: String (required),
  password: String (hashed, required),
  createdAt: Date
}
```

### Transaction
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  type: String (DEPOSIT | EXPENSE),
  amount: Number,
  reason: String,
  date: Date,
  category: String,
  description: String,
  status: String (pending | completed | failed),
  createdAt: Date,
  updatedAt: Date
}
```

### Budget
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  name: String,
  amount: Number,
  spent: Number (default: 0),
  category: String,
  startDate: Date,
  endDate: Date,
  description: String,
  status: String (active | completed | cancelled),
  createdAt: Date,
  updatedAt: Date
}
```

## Error Handling

All errors return JSON response with appropriate HTTP status codes:

```json
{
  "message": "Error description",
  "error": "Detailed error (development only)"
}
```

Common status codes:
- 200: Success
- 201: Created
- 400: Bad Request
- 401: Unauthorized
- 403: Forbidden
- 404: Not Found
- 500: Server Error

## Security Features

✅ Password hashing with bcryptjs  
✅ JWT authentication  
✅ Input validation  
✅ CORS protection  
✅ User data isolation  
✅ Environment variables for secrets  

## Development

### Project Structure
```
sms_budget_backend/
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
├── package.json
└── .env
```

### Adding New Routes

1. Create model in `models/`
2. Create route handler in `routes/`
3. Import and use in `server.js`

Example:
```javascript
// routes/newfeature.js
const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');

router.get('/', auth, (req, res) => {
  // Your code here
});

module.exports = router;

// In server.js
app.use('/api/newfeature', require('./routes/newfeature'));
```

## Deployment

### Heroku
```bash
git push heroku main
```

### Environment Setup
```
MONGODB_URI=<your_production_mongodb_url>
JWT_SECRET=<strong_secret_key>
NODE_ENV=production
```

## Troubleshooting

### MongoDB Connection Error
- Check MongoDB is running
- Verify connection string in .env
- Ensure network access is allowed (if cloud)

### Token Expired
- User needs to login again
- Frontend should refresh token on login

### CORS Issues
- Verify frontend URL in CORS configuration
- Check `Access-Control-Allow-Origin` header

## Testing

Use Postman or similar tool to test endpoints:

1. Register a user
2. Get the token from response
3. Add token to `Authorization: Bearer <token>` header
4. Test other endpoints

## Future Enhancements

- Add refresh token mechanism
- Implement rate limiting
- Add email verification
- Add password reset
- Implement two-factor authentication
- Add transaction categories API
- Add analytics endpoints
- Add recurring transactions

## License

ISC

## Support

For issues or questions, refer to the project documentation or create an issue.
