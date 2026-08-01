## Expense Tracker Web Application

A full-stack CRUD web application built with **Node.js**, **Express.js**, **HTML5**, **CSS3**, and **JavaScript (Fetch API)**. This application allows users to manage their daily expenses by adding, viewing, editing, and deleting entries seamlessly.

---

## Features

* **Create**: Add new expenses with title, amount, and category.
* **Read**: Display all expenses dynamically from the server.
* **Update**: Edit existing expense details using interactive prompts.
* **Delete**: Remove unwanted expenses with confirmation prompts.
* **Responsive UI**: Clean and user-friendly interface styled with custom CSS.

---

## Tech Stack

* **Frontend**: HTML5, CSS3, JavaScript (DOM Manipulation & Fetch API)
* **Backend**: Node.js, Express.js
* **Data Storage**: In-Memory Data Structure (JavaScript Array)

---

## 📂 Project Structure

```text
expense-tracker/
├── public/
│   ├── index.html     # Main user interface
│   ├── style.css      # Custom styling
│   └── script.js      # Frontend JavaScript (API calls)
├── server.js          # Express server & REST API endpoints
├── package.json       # Project dependencies & scripts
└── README.md          # Project documentation

## How to Run

1. Open your terminal in the project folder and install dependencies:
   ```bash
   npm install

## Start the Express server:
node server.js

## Open your browser and go to:
http://localhost:3000