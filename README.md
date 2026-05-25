# 📝 Blog API

A RESTful API for a full-featured blog platform built with Node.js, Express, and MongoDB. Supports user authentication, post management, comments, likes, and image uploads.

## 🚀 Live Demo

> Deployed on Railway — [https://blogapi-production-070d.up.railway.app/]

---

## ✨ Features

- 🔐 User authentication with JWT (register & login)
- 👤 User management with avatar image upload
- 📝 Full CRUD for blog posts
- 💬 Comments on posts (create, update, delete)
- ❤️ Like / Unlike posts (toggle)
- 🛡️ Role-based access control (admin / user)
- 📁 Image upload with Multer (file type validation)
- ✅ Input validation with express-validator
- 🌐 CORS enabled

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Node.js | Runtime environment |
| Express.js | Web framework |
| MongoDB | Database |
| Mongoose | ODM for MongoDB |
| JWT | Authentication |
| Bcrypt | Password hashing |
| Multer | File uploads |
| express-validator | Input validation |
| dotenv | Environment variables |

---

## 📁 Project Structure

```
blog-api/
├── controllers/
│   ├── usersControl.js
│   ├── postscontrol.js
│   └── commentscontrol.js
├── middlewares/
│   ├── verifytoken.js
│   ├── allowedTo.js
│   ├── validator.js
|   └── asyncWrapper.js
|    
├── models/
|   ├──usermodel.js
|   ├──postmodel.js
|   └──commentmodel.js
├── routes/
│   ├── users.js
│   ├── posts.js
│   └── comments.js
├── uploads/
├── utils/
│   ├── appErrors.js
│   ├── generatetoken.js
│   └── httpstatus.js
├── .env
├── index.js
└── package.json
```

---

## ⚙️ Installation & Setup

**1. Clone the repository**
```bash
git clone https://github.com/imohamed-ahmed/Blog_API.git
cd Blog_API
```

**2. Install dependencies**
```bash
npm install
```

**3. Create a `.env` file in the root directory**
```env
MONGODB_URL=your_mongodb_connection_string
PORT=5003
JWT_SECRET=your_jwt_secret_key
```

**4. Run the server**
```bash
npm start
```

Server will start at `http://localhost:5003`

---

## 📌 API Endpoints

### Auth & Users
| Method | Endpoint | Description | Auth |
|---|---|---|---|
| POST | `/api/Blog/signUp` | Register a new user | ❌ |
| POST | `/api/Blog/login` | Login and get JWT token | ❌ |
| GET | `/api/Blog/users` | Get all users | ✅ Admin only |

### Posts
| Method | Endpoint | Description | Auth |
|---|---|---|---|
| GET | `/api/Blog/posts` | Get all posts | ❌ |
| POST | `/api/Blog/posts` | Create a new post | ✅ |
| GET | `/api/Blog/posts/:postId` | Get a single post | ✅ |
| PATCH | `/api/Blog/posts/:postId` | Update a post | ✅ |
| DELETE | `/api/Blog/posts/:postId` | Delete a post | ✅ |
| POST | `/api/Blog/posts/:postId/like` | Like / Unlike a post | ✅ |

### Comments
| Method | Endpoint | Description | Auth |
|---|---|---|---|
| GET | `/api/Blog/posts/:postId/comments` | Get all comments on a post | ❌ |
| POST | `/api/Blog/posts/:postId/comments` | Add a comment | ✅ |
| PATCH | `/api/Blog/posts/:postId/comments/:commentId` | Update a comment | ✅ |
| DELETE | `/api/Blog/posts/:postId/comments/:commentId` | Delete a comment | ✅ |

---

## 🔐 Authentication

This API uses **JWT (JSON Web Tokens)** for authentication.

After login, include the token in the request header:
```
Authorization: Bearer <your_token>
```

---

## 📷 Image Upload

- Supported formats: `jpg`, `jpeg`, `png`, `gif`
- Avatar images are stored in the `/uploads` directory
- Only image file types are accepted (validated server-side)

---

## 🌍 Environment Variables

| Variable | Description |
|---|---|
| `MONGODB_URL` | MongoDB connection string |
| `PORT` | Server port number |
| `JWT_SECRET` | Secret key for JWT signing |

---

## 👤 Author

**Mohamed Ahmed**
- GitHub: [@imohamed-ahmed](https://github.com/imohamed-ahmed)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
