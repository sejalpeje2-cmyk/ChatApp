\# Realtime Chat App (Socket.IO)



\## Overview



This is a Realtime Chat Application built using React, Node.js, Express, and Socket.IO. The application allows multiple users to communicate instantly without refreshing the page.



\## Features



\- Realtime messaging using Socket.IO

\- Username-based login (Dummy Authentication)

\- Instant message delivery

\- Join and Leave notifications

\- Multiple connected users

\- Clean and reusable component structure

\- Error handling for socket connection



\## Tech Stack



\### Frontend

\- React

\- Vite

\- Socket.IO Client



\### Backend

\- Node.js

\- Express.js

\- Socket.IO

\- CORS



\## Project Structure



```

ChatApp/

│

├── client/

│   ├── src/

│   │   ├── components/

│   │   ├── App.jsx

│   │   └── main.jsx

│   └── package.json

│

├── server/

│   ├── server.js

│   └── package.json

│

└── README.md

```



\## Setup Instructions



\### Clone Repository



```bash

git clone <your-github-repository-link>

```



\### Backend Setup



```bash

cd server

npm install

node server.js

```



Backend runs on:



```

http://localhost:5000

```



\### Frontend Setup



```bash

cd client

npm install

npm run dev

```



Frontend runs on:



```

http://localhost:5173

```



(If Vite selects another port like 5174 or 5175, open that URL instead.)



\## Environment Variables



No environment variables are required.



\## Design Decisions



\- Socket.IO is used for real-time communication.

\- React functional components with Hooks.

\- Components are separated for better code readability.

\- Client and Server are maintained independently.



\## Assumptions



\- Users enter their own username before joining.

\- Messages are stored only during the current session.

\- No database is used in this version.



\## Socket.IO Events



\### Client → Server



\- join

\- sendMessage

\- typing

\- stopTyping



\### Server → Client



\- receiveMessage

\- onlineUsers

\- userTyping

\- userStoppedTyping



\## Future Improvements



\- MongoDB integration

\- User Authentication

\- Message History

\- Online/Offline status

\- File Sharing

\- Emoji Support



\## Author



Sejal Peje

