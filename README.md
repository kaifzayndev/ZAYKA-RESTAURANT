# ZAFRÁN ZAYKA — Royal Restaurant

A minimalistic, real-time **Indian–Middle Eastern (Mughlai & Levantine)** restaurant management, food ordering, and table reservation web application built with **AngularJS**, **Express.js**, **Node.js**, and **MongoDB Atlas**.

---

## Student & Course Details

| Field | Details |
| :--- | :--- |
| **Name** | KAIF RZA |
| **Student Code** | BWU/BCA/24/416 |
| **Roll No** | 24103460392 |
| **Reg No** | 24103003177 of 2024-2025 |
| **Course Name** | FULL STACK DEVELOPMENT-2 |
| **Course Code** | BCA57115 (PRACTICAL) |
| **Department** | BACHELOR OF COMPUTER APPLICATION (HONOURS) |
| **Teacher Name** | MRS. RIYANKA & PRITHA |

---

## Tech Stack

![AngularJS](https://img.shields.io/badge/AngularJS-1.8.3-E23237?style=for-the-badge&logo=angularjs&logoColor=white)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Express.js](https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB Atlas](https://img.shields.io/badge/MongoDB_Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-Auth-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)

- **Frontend (`client/`):** AngularJS `1.8.3` (`ngRoute`), HTML5, Custom Editorial CSS3 (`Cormorant Garamond` & `Plus Jakarta Sans`), `http-server`
- **Backend (`server/`):** Node.js, Express.js `4.x`, JSON Web Tokens (`jsonwebtoken`), `bcryptjs`, `cors`, `dotenv`
- **Database:** MongoDB Atlas (Cloud) with Mongoose ODM `8.x`

---

## Key Features

- **Starting Role-Based Portal (`#!/login`):**
  - Clean split-screen design featuring **ZAFRÁN ZAYKA** (*Park Circus, Near Quest Mall, Kolkata*) and an 8-pointed Islamic geometric star emblem.
  - Separate **User** and **Admin** login/registration tabs with JWT authentication.
- **User Portal (`#!/user`):**
  - **Menu & Order Food:** Live keyword search, category filters (`Mezze & Kebabs`, `Dum Biryani & Mains`, `Tandoor & Tagine`, `Shahi Desserts`, `Kahwa & Sharbat`), unique dish photography, and a persistent **Cart** (`localStorage`) supporting **Delivery**, **Takeaway**, and **Dine-In** with `+91` Indian mobile number input.
  - **Reserve a Table:** Select dining zone (*Diwan Courtyard*, *Majlis Lounge*, *Shahi Terrace*, *Dastarkhwan Private*), 12-hour time slots, and pick an available table directly from the live floor map (preventing double-booking).
  - **My Reservations & My Orders:** Separate history tabs with real-time status updates and self-cancellation for active bookings.
- **Admin Console (`#!/admin`):**
  - **5 Clickable KPI Navigation Cards:** *Reservations*, *Kitchen Orders* (live ₹ revenue), *Floor & Tables* (live availability), *Menu*, and *Users*.
  - **Kitchen Orders:** Track orders with date/time, `+91` phone, delivery address, and update status (`Preparing`, `Delivered`, `Done`) or clear from the Admin queue without removing the customer's order history.
  - **Reservations & Floor Sync:** Confirm, Seat, Complete, or clear reservations with automatic table status synchronization (`available`, `reserved`, `occupied`).
  - **Menu Management:** Add, Edit (name, subtitle, category, ₹ price, description, image URL, availability), and Delete dishes.
- **Real-Time Sync:** Automatic 4-second background polling keeps User and Admin views synchronized with MongoDB Atlas.

---

## Project Structure

```text
restaurant management/
├── client/                         # AngularJS Frontend
│   ├── app/
│   │   ├── controllers/
│   │   │   ├── admin.controller.js
│   │   │   ├── login.controller.js
│   │   │   ├── main.controller.js
│   │   │   └── user.controller.js
│   │   ├── services/
│   │   │   └── api.service.js
│   │   ├── views/
│   │   │   ├── admin.html
│   │   │   ├── login.html
│   │   │   └── user.html
│   │   └── app.module.js
│   ├── css/
│   │   └── app.css
│   ├── images/                     # Hero & dish photography
│   ├── angular.json
│   ├── favicon.svg
│   ├── index.html
│   ├── package.json
│   └── package-lock.json
├── screenshots/                    # Login, User & Admin UI screenshots
├── server/                         # Express + Node.js + MongoDB Atlas Backend
│   ├── config/
│   │   └── db.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   ├── MenuItem.js
│   │   ├── Order.js
│   │   ├── Reservation.js
│   │   ├── Table.js
│   │   └── User.js
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── menuRoutes.js
│   │   ├── orderRoutes.js
│   │   ├── reservationRoutes.js
│   │   └── tableRoutes.js
│   ├── .env.example
│   ├── package.json
│   ├── package-lock.json
│   ├── seed.js
│   └── server.js
├── .gitignore
├── LICENSE
└── README.md
```

---

## Setup & Run Commands

### 1. Configure Environment Variables
Create `server/.env` (see `server/.env.example`) and add your MongoDB Atlas connection string:

```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/zafran_noor?retryWrites=true&w=majority
JWT_SECRET=your_jwt_secret
```

### 2. Install Dependencies (Client & Server)
```bash
cd server
npm install

cd ../client
npm install
cd ..
```

### 3. Seed Menu & Tables (Optional)
```bash
cd server
npm run seed
```

### 4. Run the Application
Run the backend and frontend in separate terminals:

```bash
# Terminal 1 — Start Express + MongoDB Atlas server (http://localhost:5000)
cd server
npm run server

# Terminal 2 — Start AngularJS client (http://localhost:3000)
cd client
npm run client
```

### 5. Access URLs
- **Frontend (AngularJS):** `http://localhost:3000`
- **Backend API & Health Check:** `http://localhost:5000/api/health`

---

## Screenshots

### Starting Login & Role Portal
![Login & Registration Portal](screenshots/01-login-portal.jpg)

---

### User Section

#### Menu & Order Food Cart
![User Menu & Order Food Cart](screenshots/02-user-menu-cart.jpg)

#### Reserve a Table
![User Reserve a Table](screenshots/03-user-reserve-table.jpg)

#### My Orders History
![User My Orders](screenshots/04-user-my-orders.png)

---

### Admin Section

#### All Reservations
![Admin Reservations](screenshots/05-admin-reservations.png)

#### Kitchen Orders
![Admin Kitchen Orders](screenshots/06-admin-kitchen-orders.png)

#### Floor & Tables
![Admin Floor & Tables](screenshots/07-admin-floor-tables.png)

#### Menu Management
![Admin Menu Management](screenshots/08-admin-menu-management.png)

---

## License

This project is licensed under the [MIT License](LICENSE).
