# 🎓 Student Management System (CRUD API)

A simple **Student Management System** built using **Node.js** and **Express.js** that performs **CRUD (Create, Read, Update, Delete)** operations through **REST APIs** and is tested using **Postman**.

----------------------------------------------------------------------------------------------------

## 📌 Project Overview

This project demonstrates how to build backend REST APIs using Node.js and Express.js.  
Student data is managed using in-memory storage and APIs are tested using Postman.

-----------------------------------------------------------------------------------------------------

## 🎯 Objective

- Understand REST API concepts 🌐  
- Implement CRUD operations ✍️  
- Learn Express routing 🛣️  
- Test APIs using Postman 🧪  

-----------------------------------------------------------------------------------------------------

## 🛠️ Technologies Used

- 🟢 **Node.js**
- ⚡ **Express.js**
- 📜 **JavaScript**
- 📮 **Postman**

-----------------------------------------------------------------------------------------------------

## 📁 Project Structure

```

student-management-app
│
├── index.js
├── routers
│   └── studentRouters.js
├── package.json
└── node_modules

````

---

## 🚀 Getting Started

### 1️⃣ Install Node.js  
Download and install Node.js from the official website.

### 2️⃣ Clone the Repository
```bash
git clone https://github.com/your-username/your-repo-name.git
````

### 3️⃣ Install Dependencies

```bash
npm install
```

### 4️⃣ Run the Server

```bash
node index.js
```

✅ Server will run on:

```
http://localhost:3000
```

---------------------------------------------------------------------------------------------------

## 🔗 API Endpoints

### 📥 Get All Students

* **Method:** GET
* **URL:** `/students`

---------------------------------------------------------------------------------------------------

### 🔍 Get Student by ID

* **Method:** GET
* **URL:** `/students/:id`

---------------------------------------------------------------------------------------------------

### ✏️ Update Student

* **Method:** PUT
* **URL:** `/students/:id`
* **Body (JSON):**

```json
{
  "dept": "EEE",
  "age": 24
}
```

----------------------------------------------------------------------------------------------------

### 🗑️ Delete Student

* **Method:** DELETE
* **URL:** `/students/:id`

-----------------------------------------------------------------------------------------------------

## 🧪 Testing

All APIs were tested using **Postman** and returned correct JSON responses with successful status codes.

-----------------------------------------------------------------------------------------------------

## 📌 Key Features

* RESTful API design 🌐
* Modular routing 📂
* Clean and simple code ✨
* Beginner-friendly project 👨‍🎓

-----------------------------------------------------------------------------------------------------

## 🏁 Conclusion

This project provides a basic understanding of backend development using **Node.js and Express.js**.
It serves as a strong foundation for building larger applications with databases and authentication.

------------------------------------------------------------------------------------------------------

## 👨‍💻 Author

**Dorai Murugan**
🎓 CSE – Aalim Muhammed Salegh College of Engineering

------------------------------------------------------------------------------------------------------
