# Insyd Notification System (Full-Stack POC)

A **proof-of-concept full-stack application** for a next-gen social web for the architecture industry.  
This project demonstrates a **notification system** that alerts users when events happen (likes, comments, follows) in a social network.

---

## Table of Contents

- [Project Overview](#project-overview)  
- [Tech Stack](#tech-stack)  
- [Features](#features)  
- [Setup & Installation](#setup--installation)  
- [API Endpoints](#api-endpoints)  
- [Frontend Usage](#frontend-usage)  
- [Deployment](#deployment)  
- [Future Improvements](#future-improvements)  

---

## Project Overview

Insyd is designed to keep users engaged by notifying them of:
- Activities from users they follow  
- Followers interacting with their content  
- Organic content discovery  

This POC includes:
- Backend: Node.js + Express + MongoDB Atlas  
- Frontend: React.js  
- Real-time-ish notifications via polling (simplified for POC)  

---

## Tech Stack

- **Frontend:** React.js  
- **Backend:** Node.js, Express  
- **Database:** MongoDB Atlas  
- **Tools:** Postman, Axios, Mongoose  

---

## Features

- Create users with preferences  
- Trigger events: like, comment, follow  
- Generate notifications automatically from events  
- Fetch notifications with pagination  
- Mark notifications as read  
- Minimal frontend to view notifications and trigger events  

---

## Setup & Installation

1. **Clone the repository**
    git clone https://github.com/<your-username>/insyd-notification-system.git
    cd insyd-notification-system

2. **Backend Setup**
    cd backend
    npm init -y, npm install

3. **Database Connection**
    const uri = 'mongodb+srv://<username>:<password>@cluster0.mongodb.net/insyd?retryWrites=true&w=majority';


4. **Frontend**
    cd frontend
    npm install
