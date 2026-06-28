# 💬 Streamify

Streamify is a modern real-time chat and video communication platform that enables users to connect seamlessly through instant messaging and high-quality video calls. Built with the MERN stack and powered by Stream APIs, it offers a responsive, secure, and scalable communication experience with a clean, customizable interface.

---

## ✨ Features

### 👤 Authentication & Onboarding

- Secure JWT-based authentication
- User registration and login
- Personalized onboarding flow
- Protected routes for authenticated users

### 👥 Social Features

- Add and manage friends
- View friend list
- User profile management

### 💬 Real-Time Messaging

- One-to-one real-time chat
- Instant message delivery
- Live conversation updates
- Online user status

### 📹 Video Calling

- High-quality one-to-one video calls
- Real-time audio and video communication
- Powered by Stream Video API

### 🎨 User Experience

- 32 beautiful UI themes
- Fully responsive design
- Modern and intuitive interface
- Fast state management using Zustand

### 🛠 Developer Features

- RESTful API architecture
- Custom React Hooks
- TanStack Query for efficient server-state management
- API testing for reliable endpoints
- Production-ready deployment

---

## 🛠 Tech Stack

### Frontend

- React
- Tailwind CSS
- DaisyUI
- Zustand
- TanStack Query

### Backend

- Node.js
- Express.js
- JWT Authentication

### Database

- MongoDB

### Real-Time Communication

- Stream Chat API
- Stream Video API

### Deployment

- Deployment Ready

## 🚀 Getting Started

### Clone the Repository

```bash
git clone https://github.com/yourusername/streamify.git
```

```bash
cd streamify
```

### Install Dependencies

Backend

```bash
cd server
npm install
```

Frontend

```bash
cd ../client
npm install
```

---

## ⚙️ Environment Variables

Create a `.env` file inside the server directory.

```env
PORT=5000

MONGO_URI=

JWT_SECRET=

STREAM_API_KEY=

STREAM_API_SECRET=

```

Create another `.env` file inside the client directory.

```env
VITE_STREAM_API_KEY=

VITE_API_URL=http://localhost:5000
```

---

## ▶️ Run Locally

Backend

```bash
cd server
npm run dev
```

Frontend

```bash
cd client
npm run dev
```

---

## 📸 Screenshots

Create a folder named **README Images**.

```
README Images/

├── login.png
├── onboarding.png
├── home.png
├── chat.png
├── videocall.png
├── themes.png
```

Example:

```md
![Login](assets/login.png)

![Dahboard](assets/dashboard.png)

![Home](assets/home.png)

![Friends](assets/friends.png)

![chat](assets/chat.png)

```

---

## 💡 How It Works

1. Users create an account or log in securely using JWT authentication.
2. Complete the onboarding process.
3. Add friends and build your network.
4. Start real-time conversations instantly.
5. Initiate high-quality video calls with friends.
6. Personalize the interface using one of 32 available themes.

---

## 📜 Available Scripts

### Backend

```bash
npm run dev
npm start
```

### Frontend

```bash
npm run dev
npm run build
npm run preview
```

---

## 🚀 Future Improvements

- Group Chats
- Voice Messages
- File & Image Sharing
- Emoji Reactions
- Read Receipts
- Typing Indicators
- Push Notifications
- Screen Sharing
- Message Search
- End-to-End Encryption

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a feature branch

```bash
git checkout -b feature/new-feature
```

3. Commit your changes

```bash
git commit -m "Add new feature"
```

4. Push to GitHub

```bash
git push origin feature/new-feature
```

5. Open a Pull Request

## 👨‍💻 Author

Developed by **Mohd Yawar**

If you found this project helpful, consider giving it a ⭐ on GitHub!