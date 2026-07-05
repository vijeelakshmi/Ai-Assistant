# AI Assistant - Real-Time Chat Application

A full-stack web application that provides an interactive AI chatbot with real-time messaging, user profiles, and chat history. Built with the MERN stack and Socket.IO, it features a rule-based AI that can answer questions, tell jokes, give weather/news, perform calculations, help with code, translate, and summarize text – all without external API costs.

## 🚀 Features

- **User Authentication** – Register, login, and guest access (no OAuth required)
- **Real-Time Chat** – Instant messaging with AI using Socket.IO
- **Rule-Based AI** – Responds to common patterns (weather, jokes, news, time, math, translation, code, summarization)
- **Chat History** – Persistent storage of all conversations; create, view, and switch between past chats
- **User Profile** – Display name, email, chat count, level, and first-letter avatar
- **Feature Switching** – Sidebar with dedicated modes: AI Chat, Document Analysis, Code Assistant, Translation, Text Summarizer, Smart Calculator
- **Quick Actions** – One-click buttons for weather, news, jokes, reminders, and clearing chat
- **Voice Input** – Speech-to-text using the Web Speech API (optional)
- **Responsive Design** – Works on desktop, tablet, and mobile

## 🛠️ Tech Stack

- **Frontend**: React, React Router, Axios, Socket.IO Client, Web Speech API
- **Backend**: Node.js, Express, Socket.IO, JSON Web Tokens (JWT), Bcrypt
- **Database**: MongoDB with Mongoose ODM
- **Real-Time**: Socket.IO for bidirectional communication
- **AI Engine**: Rule-based pattern matching (no external API calls)
- **Styling**: Custom CSS with glassmorphism effects

## 📦 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- MongoDB (local or Atlas)

### Backend Setup
1. Clone the repository:
   ```bash
   git clone https://github.com/yourusername/ai-assistant.git
   cd ai-assistant/server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the server root with:
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/ai_assistant
   JWT_SECRET=your_jwt_secret
   CLIENT_URL=http://localhost:5173
   SESSION_SECRET=your_session_secret
   ```
4. Start the backend server:
   ```bash
   npm run dev
   ```

### Frontend Setup
1. Navigate to the client folder:
   ```bash
   cd ../client
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the client root:
   ```env
   VITE_API_URL=http://localhost:5000/api
   VITE_SOCKET_URL=http://localhost:5000
   ```
4. Start the frontend development server:
   ```bash
   npm run dev
   ```

### MongoDB
- Ensure MongoDB is running locally or provide a connection string in `MONGO_URI`.
- The app will automatically create the database and collections.

## 🗂️ Project Structure

```
ai-assistant/
├── server/                      # Backend
│   ├── config/                  # Database, Socket.IO, Passport (optional)
│   ├── models/                  # User, Chat, FeatureUsage
│   ├── routes/                  # Auth, User, Chat, AI
│   ├── controllers/             # Logic for each route
│   ├── middleware/              # Auth, error handler
│   ├── services/                # AI rule-based engine
│   ├── .env
│   └── package.json
└── client/                      # Frontend
    ├── src/
    │   ├── components/          # Reusable UI components
    │   │   ├── Auth/            # Login, Register
    │   │   ├── Chat/            # ChatArea, InputArea, Message, TypingIndicator
    │   │   ├── Sidebar/         # UserProfile, FeaturesMenu, ChatHistory, Logout
    │   │   ├── Modals/          # Settings, Help
    │   │   └── QuickActions.jsx
    │   ├── context/             # AuthContext, SocketContext
    │   ├── hooks/               # useVoice, useSocket
    │   ├── pages/               # LoginPage, ChatPage
    │   ├── services/            # API, Socket
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── .env
    └── package.json
```

## 🔌 API Endpoints

| Method | Endpoint                     | Description                    | Access      |
|--------|------------------------------|--------------------------------|-------------|
| POST   | /api/auth/signup             | Register new user              | Public      |
| POST   | /api/auth/login              | Login user                     | Public      |
| POST   | /api/auth/logout             | Logout user                    | Private     |
| GET    | /api/auth/me                 | Get current user profile       | Private     |
| GET    | /api/chats                   | Get all user chats             | Private     |
| GET    | /api/chats/:id               | Get a single chat with messages| Private     |
| POST   | /api/chats                   | Create a new chat              | Private     |
| POST   | /api/chats/:id/messages      | Add a message (user/ai)        | Private     |
| DELETE | /api/chats/:id               | Delete a chat                  | Private     |

## 🧠 AI Engine (Rule-Based)

The assistant uses a pattern-matching engine that responds to:

- Greetings (hello, hi, hey)
- Weather forecast (simulated)
- Latest news headlines (simulated)
- Jokes (random from a set)
- Current time
- Simple arithmetic calculations
- Translation requests (simulated)
- Code snippets (JavaScript, Python, React)
- Document analysis (simulated)
- Text summarization (simulated)

All responses are generated locally without any API calls, making the app free to use and privacy-friendly.

## 🧪 Testing

- Backend: `npm test` (if tests are added)
- Frontend: `npm run test` (if tests are added)

## 🤝 Contributing

Contributions are welcome! Please open an issue or submit a pull request.

## 📄 License

This project is licensed under the MIT License.

---

Made with ❤️ by Vijayalskhmi R