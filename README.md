# Football Connect — API

A REST + real-time API for a platform that connects football players with licensed agents. Players build a profile and upload skill videos; agents search for players and send connection requests; once a request is accepted, both sides get a private real-time chat.

## Features

- **Auth** — JWT-based register/login, passwords hashed with bcrypt
- **Player profiles** — position, age, club, nationality, availability, skill videos
- **Agent profiles** — agency name, license number, verification status
- **Search** — filter players by position, nationality, age range, availability
- **Connection requests** — agents send requests, players accept/reject, both sides can list their own requests
- **Real-time chat** — Socket.io, scoped to accepted connections only, with persisted message history
- **Media uploads** — player skill videos and profile pictures uploaded to Cloudinary via Multer

## Tech stack

- Node.js + Express (ES modules)
- MongoDB + Mongoose
- Socket.io
- JWT + bcryptjs
- Multer + Cloudinary

## Project structure

```
src/
├── index.js              # app entry, middleware, route mounting
├── conf/
│   ├── DB.js              # MongoDB connection
│   └── cloudinary.js      # Cloudinary config
├── model/                 # Mongoose schemas
├── controllers/           # route handlers
├── routes/                # Express routers
├── middlewares/
│   ├── auth.js             # JWT auth guard
│   └── upload.js           # Multer disk storage + file filters
└── sockets/
    └── index.js            # Socket.io auth + chat events
```

## API

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Create an account (auto-creates a Player/Agent profile based on role) |
| POST | `/api/auth/login` | Log in, returns a JWT |
| POST | `/api/auth/profile-image` | Upload/replace profile picture |
| GET/PUT | `/api/player/profile` | Get/update the logged-in player's profile |
| POST | `/api/player/video` | Upload a skill video |
| GET/PUT | `/api/agent/profile` | Get/update the logged-in agent's profile |
| GET | `/api/searsh/players` | Search players (position, nationality, minAge, maxAge, isAvailableForTransfer) |
| POST | `/api/request/send` | Agent sends a connection request to a player |
| GET | `/api/request/get` | Player lists requests received |
| GET | `/api/request/sent` | Agent lists requests sent |
| POST | `/api/request/respond/:id` | Player accepts/rejects a request |
| GET | `/api/messages/:connectionId` | Chat history for an accepted connection |

All routes except register/login require `Authorization: Bearer <token>`.

### Socket.io events

- `joinRoom` (connectionId) — join the chat room for an accepted connection
- `sendMessage` ({ connectionId, text }) — persist and broadcast a message
- `newMessage` — emitted to both participants when a message is sent

## Setup

```bash
npm install
```

Create a `.env` file:

```
MONGO_URL=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=3000
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

```bash
npm run dev
```
