# 🏡 HomelyHub

**A Full-Stack Property Rental & Booking Platform**

HomelyHub is a MERN stack web application designed to simplify property discovery and rental management. Users can explore available properties, search and filter listings, view property details, manage their profiles, and make bookings through an interactive interface.

## ✨ Features

- **User Authentication** – User registration, login, password recovery and account management.
- **Property Listings** – Browse property cards with images, descriptions and essential details.
- **Search & Filters** – Find properties using location, property type, room type, amenities, guest capacity and price.
- **Property Details** – View detailed property information, images, amenities and location.
- **Booking Management** – Create bookings, view booking history and access individual booking details.
- **User Profile** – View and update personal profile information.
- **Responsive Interface** – Clean and user-friendly interface for property discovery and management.

## 🛠️ Tech Stack

| Area | Technologies |
|---|---|
| Frontend | React.js, Vite, JavaScript |
| State Management | Redux Toolkit |
| Styling | CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT |
| Other Tools | Axios, ImageKit |

## 📁 Project Structure

```text
HomelyHub/
│
├── Frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── css/
│   │   ├── store/
│   │   └── utils/
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── scripts/
│   └── src/
│       ├── Models/
│       ├── controllers/
│       ├── routes/
│       └── utils/
│   └── package.json
│
├── docs/
└── .gitignore
```

## ⚙️ Getting Started

### Prerequisites

Make sure you have the following installed:

- Node.js
- npm
- MongoDB
- Git

### 1. Clone the repository

```bash
git clone https://github.com/rawshiii/HomelyHub.git
cd HomelyHub
```

### 2. Set up the backend

```bash
cd backend
npm install
```

Create a `.env` file inside the `backend` directory and configure the environment variables required by the backend, including database connection and external service credentials.

Start the backend using the development script defined in `backend/package.json`.

### 3. Set up the frontend

Open another terminal:

```bash
cd Frontend
npm install
npm run dev
```

Open the local URL displayed by Vite in your browser.

## 📸 Screenshots

Project screenshots are available in the [`docs/`](./docs) directory.

## 🔮 Future Improvements

- Online payment gateway integration
- Advanced property recommendations
- Improved mobile experience
- Additional booking and property management features

## 👩‍💻 Developer

**Rashi Jain**

B.Tech Computer Science & Engineering

- GitHub: [@rawshiii](https://github.com/rawshiii)

---

If you find this project interesting, consider giving the repository a ⭐.

**Built with curiosity and a passion for full-stack development.**
