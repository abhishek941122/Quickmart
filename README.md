# 🛒 QuickMart – Full Stack Grocery Delivery App

## 📖 Project Description

QuickMart is a full-stack grocery shopping application developed using the MERN stack (MongoDB, Express.js, React.js and Node.js). The application is designed to provide users with a convenient, fast and user-friendly online grocery shopping experience.

Users can browse products across multiple categories, search for groceries, manage their shopping cart and access their account and order history. The application combines a responsive frontend with a REST API-based backend and MongoDB database.

## ✨ Features

- Responsive and modern user interface
- User authentication interface
- Product search functionality
- Category-based product filtering
- Shopping cart management
- Product quantity management
- Automatic cart price calculation
- Order history page
- Toast notifications
- REST API integration
- MongoDB database integration

## 🛠️ Technology Stack

### Frontend
- React.js
- Vite
- JavaScript
- Tailwind CSS
- Zustand
- React Router DOM
- React Hot Toast

### Backend
- Node.js
- Express.js
- REST APIs

### Database
- MongoDB

### Development Tools
- Git
- GitHub
- VS Code
- npm

## 📁 Project Structure

    Quickmart/
    ├── 01quickmart/
    │   ├── public/
    │   ├── src/
    │   │   ├── assets/
    │   │   ├── components/
    │   │   ├── context/
    │   │   ├── data/
    │   │   ├── pages/
    │   │   ├── store/
    │   │   ├── api.js
    │   │   ├── App.jsx
    │   │   └── main.jsx
    │   └── package.json
    │
    ├── server/
    │   ├── config/
    │   ├── middleware/
    │   ├── models/
    │   ├── routes/
    │   └── package.json
    │
    ├── .gitignore
    └── README.md

## 🚀 Installation and Setup

### 1. Clone the repository

Clone the Quickmart repository from GitHub and open the project in VS Code.

### 2. Install backend dependencies

    cd server
    npm install

### 3. Configure backend environment variables

Create a .env file inside the server folder.

Example configuration:

    PORT=5000
    MONGO_URI=mongodb://127.0.0.1:27017/quickmart
    JWT_SECRET=your_own_secret_key

Use the environment variable names required by the backend code.

### 4. Start the backend server

    npm run dev

If the product collection is empty, review and run the project's database seed script.

### 5. Install frontend dependencies

Open another terminal from the project root.

    cd 01quickmart
    npm install

### 6. Configure frontend environment variables

Create a .env file inside the frontend folder.

    VITE_API_URL=http://localhost:5000/api

Make sure the variable name matches src/api.js.

### 7. Start the frontend

    npm run dev

Open http://localhost:5173 or the URL displayed by Vite.

## 🔄 Application Architecture

    React Frontend
          ↓
    Express REST API
          ↓
    MongoDB Database

The frontend handles user interactions, navigation and cart state, while the backend manages API requests and database operations.

## 📌 Project Status

The frontend is implemented, and backend integration is in progress. Product retrieval, authentication and order workflows require end-to-end testing before deployment.

## 🔮 Future Enhancements

- Admin dashboard
- Online payment integration
- Real-time order tracking
- Inventory management
- Discount coupons
- Product ratings and reviews
- Cloud deployment

## 🤝 Contributing

Contributions, suggestions and improvements are welcome.

## ⭐ Support

If you like this project, consider giving the repository a star on GitHub.

**Built with React.js, Node.js, Express.js and MongoDB.**
