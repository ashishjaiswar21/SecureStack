# 🔐 SecureStack API

> Scalable REST API with JWT Authentication & Role-Based Access Control
> **Backend Developer Intern Assignment – Primetrade.ai**

---

## 🚀 Overview

**SecureStack** is a full-stack task management system built to demonstrate **secure, scalable backend architecture**.

It includes:

* 🔐 JWT-based authentication
* 👥 Role-Based Access Control (RBAC)
* 📦 Task CRUD APIs
* ⚡ FastAPI backend + lightweight frontend
* 📊 Production-ready architecture concepts

---

## ✨ Features

### 🔧 Backend

* User Registration & Login
* Password hashing using bcrypt
* JWT Authentication (secure & stateless)
* Role-based authorization (`user`, `admin`)
* Full CRUD operations for tasks
* API versioning (`/api/v1`)
* Input validation using Pydantic
* Auto-generated Swagger docs (`/docs`)

### 🎨 Frontend

* Login & Register UI
* Protected dashboard
* Task management (Create, Update, Delete)
* Completion toggle
* API integration with clean UI

---

## 🛠 Tech Stack

| Layer      | Technology            |
| ---------- | --------------------- |
| Backend    | FastAPI (Python)      |
| Auth       | JWT, bcrypt           |
| Database   | PostgreSQL / SQLite   |
| ORM        | SQLAlchemy            |
| Validation | Pydantic              |
| Frontend   | HTML, CSS, JavaScript |
| Server     | Uvicorn               |

---

## 📁 Project Structure

```
securestack/
│
├── backend/
│   ├── app/
│   │   ├── api/v1/
│   │   ├── core/
│   │   ├── crud/
│   │   ├── models/
│   │   ├── schemas/
│   │   └── main.py
│   └── requirements.txt
│
├── frontend/
│   ├── index.html
│   ├── styles.css
│   └── app.js
│
└── README.md
```

---

## ⚙️ Getting Started

### 🔹 Backend Setup

```bash
git clone https://github.com/your-username/securestack.git
cd securestack/backend

python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate

pip install -r requirements.txt
```

Create `.env` file:

```env
DATABASE_URL=sqlite:///./test.db
SECRET_KEY=your-secret-key
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=60
```

Run server:

```bash
uvicorn app.main:app --reload
```

👉 Open: http://localhost:8000/docs

---

### 🔹 Frontend Setup

```bash
cd frontend
python -m http.server 5500
```

👉 Open: http://localhost:5500

---

## 📡 API Endpoints

| Method | Endpoint                  | Description       |
| ------ | ------------------------- | ----------------- |
| POST   | `/api/v1/auth/register`   | Register user     |
| POST   | `/api/v1/auth/login`      | Login & get token |
| GET    | `/api/v1/tasks/`          | Get user tasks    |
| POST   | `/api/v1/tasks/`          | Create task       |
| PUT    | `/api/v1/tasks/{id}`      | Update task       |
| DELETE | `/api/v1/tasks/{id}`      | Delete task       |
| GET    | `/api/v1/tasks/admin/all` | Admin: all tasks  |

---

## 🔐 Role-Based Access

| Role  | Access         |
| ----- | -------------- |
| User  | Own tasks only |
| Admin | All tasks      |

---

## 📈 Scalability & Production

This project is designed with **real-world scalability in mind**:

* ✅ Stateless JWT authentication
* ✅ Modular architecture
* ✅ API versioning
* ✅ PostgreSQL-ready
* ✅ Easily deployable with Docker
* ✅ Horizontal scaling support

Future improvements:

* Redis caching
* Microservices separation
* Load balancing (Nginx)
* Monitoring (Prometheus, Grafana)

---

## 🧪 Testing

1. Register user
2. Login → get JWT
3. Create tasks
4. Update / Delete
5. Test admin endpoint

---

## 📌 Deliverables

* ✅ Backend API
* ✅ Authentication system
* ✅ Frontend UI
* ✅ Swagger docs
* ✅ Scalable architecture

---

## 👨‍💻 Author

**Ashish Kumar**

* GitHub: https://github.com/your-username
* LinkedIn: https://linkedin.com/in/your-profile

---

## 📄 License

This project is created for internship assignment purposes.

---

💡 *Built with FastAPI + Clean Architecture mindset*
