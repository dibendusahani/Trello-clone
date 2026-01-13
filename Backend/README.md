# Backend API Setup Guide

This is a complete backend setup with Express, MySQL, CORS, and dotenv configuration.

## 📋 Prerequisites

- Node.js (v14 or higher)
- MySQL Server (v8.0 or higher)
- npm

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup MySQL Database

**Option A: Using MySQL Command Line**
```bash
# Connect to MySQL
mysql -u root -p

# Run the schema script
source database/schema.sql;

# Run the seed script (optional - for sample data)
source database/seed.sql;
```

**Option B: Using MySQL Workbench**
1. Open MySQL Workbench
2. Create a new query tab
3. Copy and paste contents of `database/schema.sql`
4. Execute it
5. (Optional) Copy and paste contents of `database/seed.sql` and execute

### 3. Configure Environment Variables

Edit the `.env` file with your MySQL credentials:
```env
PORT=5000
NODE_ENV=development

# MySQL Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=my_app
DB_PORT=3306
DB_WAITFORCONNECTIONS=true
DB_CONNECTIONLIMIT=10
DB_QUEUELIMIT=0

# CORS Configuration
CORS_ORIGIN=http://localhost:5173,http://localhost:5174,http://localhost:3000
```

### 4. Start the Server
```bash
npm start
```

The server will start on `http://localhost:5000` by default.

## 📚 API Endpoints

### Health Check
- `GET /health` - Server health status

### Products API
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create new product
  ```json
  {
    "name": "Product Name",
    "description": "Product description",
    "price": 99.99,
    "stock": 10
  }
  ```
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

### Users API
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create new user
  ```json
  {
    "name": "User Name",
    "email": "user@example.com",
    "password": "password",
    "role": "user"
  }
  ```
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

## 📁 Project Structure

```
Backend/
├── index.js                 # Main server file
├── .env                     # Environment variables
├── package.json             # Dependencies
├── database/
│   ├── schema.sql          # Database schema
│   └── seed.sql            # Sample data
└── src/
    ├── config/
    │   └── database.js      # MySQL connection pool
    ├── middlewares/
    │   ├── cors.js          # CORS configuration
    │   └── errorHandler.js  # Error handling middleware
    ├── modules/
    │   ├── productController.js  # Product CRUD operations
    │   └── userController.js     # User CRUD operations
    ├── utils/
    │   └── responseHandler.js    # Response formatting utilities
    └── routes.js            # API routes
```

## 🔧 Features

- ✅ **Express.js** - Fast and minimalist web framework
- ✅ **MySQL with Connection Pooling** - Efficient database management
- ✅ **CORS** - Cross-Origin Resource Sharing enabled
- ✅ **dotenv** - Environment variable management
- ✅ **Error Handling** - Global error handler middleware
- ✅ **Sample Data** - Pre-populated database with users, products, and orders
- ✅ **RESTful API** - Standard REST API endpoints
- ✅ **Nodemon** - Auto-restart on file changes (dev)

## 📝 Development

The project uses Nodemon for development. Any changes to files will automatically restart the server.

```bash
npm start
```

## 🚨 Common Issues

### Connection Refused
- Ensure MySQL server is running
- Check DB credentials in `.env` file
- Verify MySQL port (default: 3306)

### Port Already in Use
- Change the PORT in `.env` file
- Or kill the process using port 5000

### Database Not Found
- Run `database/schema.sql` to create database and tables
- Ensure database name matches `DB_NAME` in `.env`

## 📦 Dependencies

- **express** - Web framework
- **mysql2** - MySQL driver with promise support
- **cors** - CORS middleware
- **dotenv** - Environment variable loader
- **nodemon** (dev) - Auto-reload during development

## 🔐 Security Notes

- Change default database password in `.env`
- Use environment variables for sensitive data
- Never commit `.env` file to version control
- Implement proper authentication before production
- Hash passwords before storing in database

## 📖 Next Steps

1. Implement JWT authentication for user login
2. Add input validation and sanitization
3. Add more business logic modules
4. Implement file upload handling
5. Add database migrations
6. Add comprehensive error logging

## 💡 Tips

- Use Postman or Thunder Client to test API endpoints
- Check `database/seed.sql` for sample data you can use for testing
- Enable QUERY_LOG if debugging SQL issues
- Add more CORS origins in `.env` as needed

---

**Happy coding! 🎉**
