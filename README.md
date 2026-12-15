# Expense Tracker REST API 💸

A production-ready backend REST API built with Node.js, Express, MongoDB, and JWT authentication. Users can register, log in securely, manage personal expenses, filter transactions by category, and view aggregated spending analytics.

🔗 **Live API Base URL:** `https://onrender.com` *(Coming on Day 14)*

---

## 🛠️ Tech Stack
- **Runtime & Framework:** Node.js, Express.js
- **Database & ODM:** MongoDB Atlas, Mongoose
- **Authentication & Security:** JSON Web Tokens (JWT), bcryptjs, CORS, dotenv
- **Architecture:** MVC (Models, Controllers, Routes, Middleware)

---

## ✨ Key Features
- **Secure Authentication:** Password hashing with `bcryptjs` and stateless JWT-based route protection.
- **User-Scoped CRUD:** Authenticated users can only view, update, or delete their own expenses.
- **Query Filtering:** Filter expenses dynamically by category or date range via query parameters.
- **Spending Analytics:** MongoDB aggregation pipeline (`$group`) calculating total spending per category.
- **Centralized Error Handling:** Consistent JSON error responses and HTTP status codes across all endpoints.

---

## 📂 Project Structure
```text
expense-tracker-api/
├── src/
│   ├── config/
│   │   └── db.js              # MongoDB Atlas connection setup
│   ├── controllers/           # Route business logic (auth & expenses)
│   │   └── authController.js
│   ├── middleware/            # JWT auth guard & centralized error handler
│   │   └── authMiddleware.js
│   ├── models/                # Mongoose schemas (User & Expense)
│   │   ├── User.js
│   │   └── Expense.js
│   ├── routes/                # Express API route definitions
│   │   └── authRoutes.js
│   └── server.js              # App entry point
├── .env.example               # Environment variable template
├── .gitignore
├── package.json
└── README.md
```

---

## 🚀 API Endpoints

### Health Check

| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/health` | Check server status | Public |

### Authentication (`/api/auth`)

| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Register a new user | Public |
| `POST` | `/api/auth/login` | Authenticate user & return JWT | Public |

### Expenses (`/api/expenses`)

| Method | Endpoint | Description | Access |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/expenses` | Get all expenses for logged-in user (supports `?category=`) | Private |
| `POST` | `/api/expenses` | Create a new expense | Private |
| `GET` | `/api/expenses/summary` | Get total spending grouped by category | Private |
| `PATCH` | `/api/expenses/:id` | Update an existing expense | Private |
| `DELETE` | `/api/expenses/:id` | Delete an expense | Private |

---

## 💻 Local Setup & Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Raw-Coder-Rahul/mern-warmup-week2.git
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure environment variables:**
   Create a `.env` file in the root directory based on `.env.example`:
   ```env
   PORT=0000
   MONGO_URI=your_mongodb_atlas_connection_string
   JWT_SECRET=your_jwt_secret_key
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

---

## 📅 Week 2 Build Progress
- [x] **Day 8:** MVC folder structure & MongoDB Atlas connection
- [x] **Day 9:** `User` & `Expense` Mongoose schemas + user registration with password hashing
- [ ] **Day 10:** User login with JWT generation & `protect` auth middleware
- [ ] **Day 11:** User-scoped Expense CRUD endpoints
- [ ] **Day 12:** Category filtering & MongoDB `$group` spending summary aggregation
- [ ] **Day 13:** Input validation, centralized error handler & Postman documentation
- [ ] **Day 14:** Live deployment on Render & final API testing
