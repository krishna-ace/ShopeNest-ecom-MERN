🛍️ ShopNest – Full Stack E-Commerce Platform

A modern, responsive, and feature-rich e-commerce web application built using the MERN Stack (MongoDB, Express.js, React.js, and Node.js).

ShopNest provides a seamless online shopping experience with user authentication, product browsing, shopping cart management, order processing, and a dedicated admin dashboard.

---

🚀 Features

👤 User Features

- User registration and secure login.
- JWT-based authentication.
- Browse and explore products.
- Add and remove products from cart.
- Manage shopping cart.
- Place orders and view order history.
- User profile management.

🔐 Admin Features

- Dedicated admin dashboard.
- Manage products.
- View and manage users.
- Monitor orders.
- Analytics dashboard.

💳 Payment Integration

- Razorpay payment gateway integration.
- Secure payment processing.
- Payment status management.

☁️ Additional Features

- Cloudinary integration for image management.
- Responsive user interface.
- RESTful API architecture.
- MongoDB database integration.
- Protected routes and role-based authorization.

---

🛠️ Tech Stack

Technology| Purpose
React.js| Frontend Development
Redux Toolkit| State Management
JavaScript| Application Logic
HTML5 & CSS3| UI Structure and Styling
Node.js| Backend Runtime
Express.js| Backend Framework
MongoDB| Database
Mongoose| Database Modeling
JWT| Authentication
Bcrypt.js| Password Hashing
Cloudinary| Image Management
Razorpay| Payment Integration
Git & GitHub| Version Control

---

📂 Project Structure

ShopNest/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   └── server.js
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── admin/
│       ├── components/
│       ├── context/
│       ├── pages/
│       ├── redux/
│       └── styles/
│
├── README.md
├── package.json
└── .gitignore

---

⚙️ Installation & Setup

Follow these steps to run the project locally.

1. Clone the Repository

git clone https://github.com/krishna-ace/shopnest-ecom-MERN.git

2. Navigate to Project Directory

cd shopnest-ecom-MERN

3. Install Dependencies

npm run build

4. Configure Environment Variables

Create a ".env" file inside the "backend" directory.

PORT=5000
NODE_ENV=development
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret

RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

Replace the placeholder values with your actual credentials.

5. Start the Application

npm run dev

Frontend: "http://localhost:3000"

Backend: "http://localhost:5000"

---

🔑 Authentication & Security

- JWT-based user authentication.
- Password hashing using Bcrypt.js.
- Role-based access control for administrators.
- Protected backend API routes.
- Secure environment variable configuration.

---

📸 Screenshots

Add your project screenshots here:

- Home Page
- Product Listing
- Product Details
- Login & Registration
- Shopping Cart
- Admin Dashboard
- About Page

---

🎯 Project Objectives

The main objective of ShopNest is to develop a scalable and practical e-commerce application while implementing real-world full-stack development concepts, including REST APIs, database management, authentication, authorization, state management, and third-party service integration.

---

👨‍💻 Author

Koushalendra

MCA Student | Full Stack Developer

- GitHub: "krishna-ace" (https://github.com/krishna-ace)
- LinkedIn: "Koushalendra" (https://linkedin.com/in/koushalendra)

---

📄 License

This project is intended for educational and portfolio purposes.

---

⭐ If you find this project interesting, consider giving it a star on GitHub!

Built with ❤️ by Koushalendra