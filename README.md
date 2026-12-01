# 🔎 FindIt – Campus Lost & Found Portal

FindIt is a MERN Stack-based Campus Lost & Found Portal that helps students and campus staff report, search, and recover lost belongings.

The platform provides a centralized place to post lost or found items, submit claim requests, and discover possible matches.

## 🚀 Features

### 👤 User Authentication
- User registration and login.
- Password hashing using bcrypt.
- JWT access and refresh tokens.
- Role-based access control (User and Admin).

### 📦 Lost & Found Management
- Post lost or found items.
- Add item title, description, category, place, date, and photo URL.
- View all reported items.
- Update and delete authorized posts.

### 🔍 Search and Filters
- Search items by title and description.
- Filter by category.
- Filter by location/place.
- Filter by date and item type.

### 🤝 Claim Management
- Submit claims for found items.
- Item owners can approve or reject claims.
- Claim status management.

### 🛡️ Admin Features
- Admin-only protected routes.
- View and manage users.
- Remove fake or inappropriate item posts.
- View dashboard statistics.

### ✨ Unique Feature – Possible Matches
- Suggests found items for lost-item reports and vice versa.
- Matches items with the same category.
- Compares title keywords.
- Checks whether item dates are within seven days.

## 🛠️ Tech Stack

**Frontend**
- React.js
- Vite
- React Router
- Axios
- CSS

**Backend**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs

## 📁 Project Structure

```text
FindIt/
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── index.html
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd FindIt
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_ACCESS_SECRET=your_access_secret
JWT_REFRESH_SECRET=your_refresh_secret
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL provided by Vite, usually:

```text
http://localhost:5173
```

## 🔐 User Roles

| Role | Permissions |
|---|---|
| User | Register, login, post items, search items, submit claims |
| Admin | Manage users, remove fake posts, access admin dashboard |

## 🗄️ Main Database Collections

- **User:** Stores user details, passwords and roles.
- **Item:** Stores lost and found item information.
- **Claim:** Stores claim requests and their approval status.

## 🔒 Security

- Passwords are hashed using bcryptjs.
- JWT protects authenticated routes.
- Admin routes use role-based authorization.
- Refresh tokens are stored in HTTP-only cookies.
- Environment variables are used for sensitive configuration.

## 🎯 Project Objective

The objective of FindIt is to make the campus lost-and-found process easier, faster, and more organized by connecting people who have lost belongings with people who have found them.

---

**Developed as a MERN Stack Project – FindIt**
