# E-Course Web Application

## Overview
This project is a full-stack web application with a **React.js frontend** and a **Node.js/Express backend**.  
It provides a complete user journey from signup and login to shopping, checkout, and order management, all while maintaining a clean and responsive user interface.

---

## Features
- **Authentication**
  - User login and signup functionality.
  - Secure authentication logic handled by backend.

- **Frontend (React)**
  - Dashboard & control panel.
  - Product browsing and shopping cart.
  - Checkout workflow with confirmation pages.
  - Order history and supplier management.
  - Responsive design with custom styling.

- **Backend (Node.js + Express)**
  - REST API defined under `server/routes/`.
  - Manages user data, authentication, and checkout operations.
  - Environment variables handled with `.env`.

- **State Management**
  - Context API (`GlobalProvider.js`) for shared state across components.

- **User Experience**
  - Consistent navigation across the app.
  - Success modals and error handling.
  - Clean, responsive UI with reusable components.

---

## Project Structure
```
group-assignment/
│── loginPage/              # Static HTML prototype (Login.html)
│── my-app/                 # React frontend
│   ├── src/
│   │   ├── Components/     # Core UI components
│   │   ├── Pages/          # Signup page and related views
│   │   ├── App.js          # Main app entry
│   │   ├── GlobalProvider.js  # Context provider
│   │   └── styles.css      # Global styles
│── server/                 # Node.js backend
│   ├── main.js             # Server entry point
│   ├── routes/             # API routes
│   └── package.json
│── documents/              # Requirements and design docs
│── README.md               # Project readme
```

---

## Tech Stack
- **Frontend**: React.js, JavaScript, CSS  
- **Backend**: Node.js, Express.js  
- **Package Management**: npm  
- **Environment Config**: dotenv  
- **Testing**: React Testing Library

---

## Installation & Setup

### Backend Setup
```bash
cd server
npm install
npm start
```

### Frontend Setup
```bash
cd my-app
npm install
npm start
```

The application will be available at:  
```
http://localhost:3000
```

---

## Usage
- Create an account through the signup page or log in as an existing user.  
- Browse products and add them to the shopping cart.  
- Complete the checkout process and receive confirmation.  
- View past orders and supplier information.  

---

## Future Enhancements
- Integration with a database (MongoDB/MySQL) for persistent storage.  
- Role-based dashboards for suppliers, admins, and customers.  
- Enhanced validation and error reporting.  
- Deployment on cloud hosting platforms (Heroku, Vercel, AWS).  
