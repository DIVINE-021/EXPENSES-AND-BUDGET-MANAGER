# Backend Setup Instructions

## Quick Start

### 1. Prerequisites
- Node.js v14+
- MongoDB (local or Atlas cloud)
- npm or yarn

### 2. Installation Steps

```bash
# Navigate to backend directory
cd sms_budget_backend

# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Edit .env with your configuration
# For local MongoDB:
# MONGODB_URI=mongodb://localhost:27017/sms_budget

# Start development server
npm run dev
```

### 3. Verify Server is Running

```bash
# Test health endpoint
curl http://localhost:5000/api/health

# Expected response:
# { "status": "Backend is running!" }
```

## MongoDB Setup

### Local MongoDB
```bash
# Install MongoDB locally or use Docker
docker run -d -p 27017:27017 --name mongodb mongo

# Connection string
MONGODB_URI=mongodb://localhost:27017/sms_budget
```

### MongoDB Atlas (Cloud)
1. Create account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get connection string: `mongodb+srv://username:password@cluster.mongodb.net/database`
4. Add to .env: `MONGODB_URI=<your_connection_string>`

## API Testing

### Using Postman

1. **Register User**
   - Method: POST
   - URL: http://localhost:5000/api/auth/register
   - Body (JSON):
   ```json
   {
     "username": "testuser",
     "email": "test@example.com",
     "password": "password123",
     "fullName": "Test User",
     "mobile": "9876543210"
   }
   ```

2. **Login User**
   - Method: POST
   - URL: http://localhost:5000/api/auth/login
   - Body (JSON):
   ```json
   {
     "username": "testuser",
     "password": "password123"
   }
   ```

3. **Add Authorization Header**
   - Copy the token from login response
   - Add header: `Authorization: Bearer <token>`

4. **Create Transaction**
   - Method: POST
   - URL: http://localhost:5000/api/transactions
   - Headers: Add Authorization header
   - Body (JSON):
   ```json
   {
     "type": "DEPOSIT",
     "amount": 500,
     "reason": "Salary",
     "date": "2025-12-06",
     "category": "Income"
   }
   ```

### Using cURL

```bash
# Register
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "email": "test@example.com",
    "password": "password123",
    "fullName": "Test User",
    "mobile": "9876543210"
  }'

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "username": "testuser",
    "password": "password123"
  }'

# Get transactions (replace TOKEN with actual token)
curl -X GET http://localhost:5000/api/transactions \
  -H "Authorization: Bearer TOKEN"
```

## Frontend Integration

### Update Frontend .env
Create `sms_budget/.env` file:
```
REACT_APP_API_URL=http://localhost:5000/api
```

### Use API Services
```javascript
import { authAPI, transactionsAPI, budgetsAPI } from './services/api';

// Register
const result = await authAPI.register({
  username: 'user',
  email: 'user@example.com',
  password: 'password123',
  fullName: 'User Name',
  mobile: '9876543210'
});

// Save token
localStorage.setItem('token', result.token);

// Get transactions
const transactions = await transactionsAPI.getAll();
```

## Troubleshooting

### Port Already in Use
```bash
# Change port in .env
PORT=5001

# Or kill process using port 5000
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# macOS/Linux
lsof -i :5000
kill -9 <PID>
```

### MongoDB Connection Failed
```bash
# Check if MongoDB is running
# For local: mongosh or mongo
# For Atlas: Check connection string in .env

# Test connection
mongosh "mongodb+srv://username:password@cluster.mongodb.net/sms_budget"
```

### CORS Error
- Verify frontend URL
- Update CORS in server.js if needed
- Ensure Authorization header is sent

### Token Invalid
- Login again and get new token
- Check token format: `Bearer <token>`
- Verify JWT_SECRET in .env matches

## Production Deployment

### Environment Variables
```env
MONGODB_URI=<production_mongodb_url>
PORT=5000
JWT_SECRET=<strong_random_secret>
NODE_ENV=production
```

### Heroku Deploy
```bash
git init
git add .
git commit -m "Initial commit"
heroku create your-app-name
git push heroku main
```

### AWS/DigitalOcean Deploy
1. Set up Node.js environment
2. Install MongoDB or use managed service
3. Set environment variables
4. Deploy code

## Performance Tips

1. **Indexing**: MongoDB indexes are set up for fast queries
2. **Pagination**: Implement pagination for large datasets
3. **Caching**: Add Redis for frequently accessed data
4. **Compression**: Use gzip compression
5. **Load Balancing**: Use multiple server instances

## Security Checklist

- [ ] Change JWT_SECRET in production
- [ ] Use HTTPS in production
- [ ] Enable MongoDB authentication
- [ ] Implement rate limiting
- [ ] Add input sanitization
- [ ] Enable CORS properly
- [ ] Use environment variables
- [ ] Keep dependencies updated

## Support

For issues:
1. Check MongoDB connection
2. Verify .env configuration
3. Check console for error messages
4. Review API documentation
