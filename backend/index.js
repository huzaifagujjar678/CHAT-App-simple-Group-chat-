const { Server } = require("socket.io");

const io = new Server(8000, {
  cors: {
    // origin: "http://localhost:3000",
    origin: "*",
    methods: ["GET", "POST"],
    credentials: true,
  },
});

const users = {};

io.on("connection", (socket) => {
  socket.on("new-user-joined", (name) => {
    // console.log("User Name:", name);
    users[socket.id] = name;
    socket.broadcast.emit("user-joined", name);
  });

  // socket.on("send", (message) => {
    // socket.broadcast.emit("receive", {
    //   message: message,
    //   name: users[socket.id],
    // });
  // });
  
   socket.on("send", (data) => {
      socket.broadcast.emit("receive", data); // simply forward the full object
    });
});
