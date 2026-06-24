import express from "express";
import http from "http";
import cors from "cors";
import { Server } from "socket.io";

const app = express();
app.use(cors());
app.use(express.json());

const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "*"
    }
});

let poll = {
    question: "Która technologia jest najciekawsza?",
    options: ["WebSockets", "REST", "GraphQL", "gRPC"],
    votes: [0, 0, 0, 0],
    active: true
};

io.on("connection", (socket) => {
    console.log("Połączono:", socket.id);

    socket.emit("poll:update", poll);

    socket.on("poll:create", (data) => {
        poll = {
            question: data.question,
            options: data.options,
            votes: data.options.map(() => 0),
            active: true
        };

        io.emit("poll:update", poll);
    });

    socket.on("poll:vote", (index) => {
        if (!poll.active) return;
        if (index < 0 || index >= poll.options.length) return;

        poll.votes[index]++;
        io.emit("poll:update", poll);
    });

    socket.on("poll:reset", () => {
        poll.votes = poll.options.map(() => 0);
        io.emit("poll:update", poll);
    });

    socket.on("disconnect", () => {
        console.log("Rozłączono:", socket.id);
    });
});

app.get("/", (req, res) => {
    res.json({
        status: "Live-Techniki backend działa",
        websocket: "Socket.IO"
    });
});

server.listen(4000, () => {
    console.log("Backend działa na porcie 4000");
});