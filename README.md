# 🐼 Panda Notes

A modern, feature-rich notes application built with React and Node.js.

## Features

✨ **Core Features**
- Create, read, update, and delete notes
- Real-time search and filtering
- Rich text editor with formatting
- Categories/tags for organization
- Dark mode support
- Local storage persistence
- Cloud sync with authentication
- Export notes as PDF or JSON

🔐 **Security & User Experience**
- User authentication (JWT)
- Password encryption
- Responsive design
- Keyboard shortcuts
- Auto-save functionality
- Note timestamps
- Markdown support

## Tech Stack

**Frontend:**
- React 18+
- TailwindCSS
- Axios for API calls
- React Router

**Backend:**
- Node.js & Express
- MongoDB
- JWT Authentication
- Bcrypt for password hashing

## Project Structure

```
panda-notes/
├── client/              # React frontend
│   ├── src/
│   ├── public/
│   └── package.json
├── server/              # Node.js backend
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   └── server.js
├── .env.example
└── README.md
```

## Getting Started

### Prerequisites
- Node.js (v16+)
- MongoDB
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone https://github.com/whoisdaylyn-cloud/panda-notes.git
cd panda-notes
```

2. Install dependencies
```bash
# Install server dependencies
cd server
npm install

# Install client dependencies
cd ../client
npm install
```

3. Set up environment variables
```bash
cp ../.env.example ../.env
```

4. Start the development servers
```bash
# Terminal 1: Start backend (from server/)
npm start

# Terminal 2: Start frontend (from client/)
npm start
```

The app will be available at `http://localhost:3000`

## Usage

- **Create Note**: Click the "+" button or press `Ctrl+N`
- **Search**: Use the search bar to filter notes by title or content
- **Tags**: Add multiple tags to organize your notes
- **Dark Mode**: Toggle in settings
- **Export**: Export single notes or bulk export all notes

## License

MIT
