# 🚌 Online Bus Ticket Booking System

## 📌 Project Overview
The Online Bus Ticket Booking System is a full-stack web application developed to simplify the bus ticket booking process. It allows users to search for available buses, check travel details, view seat availability, and manage their bookings through a user-friendly interface.

## 🚀 Features

- **Bus Search:** Search for buses based on source, destination, and travel date.
- **Bus Details:** View available buses and their travel information.
- **Seat Availability:** Check available seats before booking.
- **Ticket Booking:** Book bus tickets by providing passenger details.
- **Booking Cancellation:** Cancel existing ticket bookings.
- **Database Management:** Store and manage bus, passenger, and booking records.

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| Python | Programming Language |
| Django | Backend Framework |
| HTML5 | Web Structure |
| CSS3 | Styling |
| JavaScript | Frontend Functionality |
| MySQL | Database |

## 📂 Project Structure

```text
Bus-Ticket-Booking-System/
│
├── myproject/
│   ├── settings.py
│   ├── urls.py
│
├── booking/
│   ├── views.py
│   ├── models.py
│   ├── urls.py
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── manage.py
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Navigate to the project directory

```bash
cd Bus-Ticket-Booking-System
```

### 3. Create a virtual environment

```bash
python -m venv venv
```

### 4. Activate the virtual environment

Windows:

```bash
venv\Scripts\activate
```

### 5. Install dependencies

```bash
pip install django mysqlclient
```

### 6. Configure the database

Configure your MySQL database credentials in Django's `settings.py`.

### 7. Apply migrations

```bash
python manage.py makemigrations
python manage.py migrate
```

### 8. Start the development server

```bash
python manage.py runserver
```

Open your browser and visit:

http://127.0.0.1:8000/

## 🎯 Project Objective

The main objective of this project is to provide a convenient and efficient online platform for bus ticket reservations while reducing manual booking efforts and simplifying travel management
