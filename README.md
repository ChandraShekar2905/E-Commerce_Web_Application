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

### Prerequisites
- Node.js 20 or later
- A MongoDB Atlas account and a Stripe account (both free)

### 1. Create a MongoDB Atlas cluster
1. Sign up at [mongodb.com/atlas](https://www.mongodb.com/atlas) and create a free cluster.
2. Under **Database Access**, create a database user with a password.
3. Under **Network Access**, add your current IP address.
4. Choose **Connect > Drivers** and copy the connection string. Add a database name before the `?`, for example `...mongodb.net/ecommerce?retryWrites=true&w=majority`. URL-encode any special characters in the password.

### 2. Get Stripe test keys
In the [Stripe Dashboard](https://dashboard.stripe.com/test/apikeys), switch to test mode and copy the **publishable** and **secret** keys. Both must come from the same account.

### 3. Configure environment variables
```bash
cp server/.env.example server/.env
cp my-app/.env.example my-app/.env
```

| File | Variable | Required | Description |
|---|---|---|---|
| `server/.env` | `MONGODB_URI` | Yes | Atlas connection string |
| `server/.env` | `STRIPE_SECRET_KEY` | Yes | Stripe test secret key |
| `server/.env` | `JWT_SECRET` | Yes | Random string that signs login tokens |
| `my-app/.env` | `REACT_APP_STRIPE_PUBLISHABLE_KEY` | For checkout | Stripe test publishable key |
| `my-app/.env` | `REACT_APP_API_URL` | No | Backend URL, defaults to `http://localhost:8000` |
| `my-app/.env` | `REACT_APP_EMAILJS_*` | No | [EmailJS](https://www.emailjs.com) IDs for order confirmation emails |

Generate a value for `JWT_SECRET`:
```bash
node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
```

The `.env` files are ignored by Git. Never commit them.

### 4. Start the backend
```bash
cd server
npm install
npm run starts
```
The server runs on port 8000. If a required variable is missing, it exits and names the variable.

### 5. Start the frontend
In a second terminal:
```bash
cd my-app
npm install
npm start
```

The application will be available at:  
```
http://localhost:3000
```

### 6. Load sample products (optional)
A new database has no products. With the [MongoDB Database Tools](https://www.mongodb.com/docs/database-tools/) installed, run this from the project root for each `products copy*.json` file in `my-app/src/model/`:
```bash
mongoimport --uri "<your MONGODB_URI>" --collection products --jsonArray --file "my-app/src/model/products copy.json"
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
