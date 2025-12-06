@echo off
REM SMS Budget Manager - Quick Start for Windows

echo.
echo 🚀 SMS Budget Manager - Full Stack Setup
echo ========================================

REM Check Node.js
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install it first.
    pause
    exit /b 1
)

for /f "tokens=*" %%i in ('node -v') do set NODE_VERSION=%%i
echo ✅ Node.js detected: %NODE_VERSION%

REM Create backend directory
if not exist "sms_budget_backend" (
    echo 📁 Creating backend directory...
    mkdir sms_budget_backend\models
    mkdir sms_budget_backend\routes
    mkdir sms_budget_backend\middleware
)

REM Setup Backend
echo.
echo 📦 Setting up Backend...
cd sms_budget_backend

if not exist "package.json" (
    echo Creating package.json...
    call npm init -y
)

if not exist ".env" (
    echo Creating .env file...
    copy .env.example .env 2>nul
    echo ⚠️  Please edit .env with your MongoDB URI
)

echo Installing backend dependencies...
call npm install

cd ..

REM Setup Frontend
echo.
echo 📦 Setting up Frontend...
cd sms_budget

if not exist ".env" (
    echo Creating .env file...
    (
        echo REACT_APP_API_URL=http://localhost:5000/api
    ) > .env
)

echo Installing frontend dependencies...
call npm install

cd ..

echo.
echo ✅ Setup Complete!
echo.
echo 📝 Next Steps:
echo 1. Edit sms_budget_backend\.env with your MongoDB URI
echo 2. Start Backend:  cd sms_budget_backend ^&^& npm run dev
echo 3. Start Frontend: cd sms_budget ^&^& npm start
echo.
echo 📚 Documentation:
echo - Full Stack Guide: FULL_STACK_GUIDE.md
echo - Backend Setup: sms_budget_backend\SETUP.md
echo - Frontend Quick Start: sms_budget\QUICK_START.md
echo.
pause
