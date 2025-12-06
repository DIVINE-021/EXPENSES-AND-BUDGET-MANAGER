#!/bin/bash
# SMS Budget Manager - Quick Start Script

echo "🚀 SMS Budget Manager - Full Stack Setup"
echo "========================================"

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install it first."
    exit 1
fi

echo "✅ Node.js detected: $(node -v)"

# Create backend directory if not exists
if [ ! -d "sms_budget_backend" ]; then
    echo "📁 Creating backend directory..."
    mkdir -p sms_budget_backend/models
    mkdir -p sms_budget_backend/routes
    mkdir -p sms_budget_backend/middleware
fi

# Setup Backend
echo ""
echo "📦 Setting up Backend..."
cd sms_budget_backend

if [ ! -f "package.json" ]; then
    echo "Creating package.json..."
    npm init -y
fi

if [ ! -f ".env" ]; then
    echo "Creating .env file..."
    cp .env.example .env
    echo "⚠️  Please edit .env with your MongoDB URI"
fi

echo "Installing backend dependencies..."
npm install

cd ..

# Setup Frontend
echo ""
echo "📦 Setting up Frontend..."
cd sms_budget

if [ ! -f ".env" ]; then
    echo "Creating .env file..."
    echo "REACT_APP_API_URL=http://localhost:5000/api" > .env
fi

echo "Installing frontend dependencies..."
npm install

cd ..

echo ""
echo "✅ Setup Complete!"
echo ""
echo "📝 Next Steps:"
echo "1. Edit sms_budget_backend/.env with your MongoDB URI"
echo "2. Start Backend:  cd sms_budget_backend && npm run dev"
echo "3. Start Frontend: cd sms_budget && npm start"
echo ""
echo "📚 Documentation:"
echo "- Full Stack Guide: FULL_STACK_GUIDE.md"
echo "- Backend Setup: sms_budget_backend/SETUP.md"
echo "- Frontend Quick Start: sms_budget/QUICK_START.md"
