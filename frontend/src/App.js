import { useContext } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import { SocketContext } from "./Context/SocketContext";
import { useState } from "react";
import { useEffect } from "react";
import ChatBox from "./components/ChatBox";

function App() {
  const socket = useContext(SocketContext);
  const [name, setName] = useState("");

  useEffect(() => {
   
    const userName = prompt("Enter your name to join");
    setName(userName);

    if (userName) {
      socket.emit("new-user-joined", userName);
       socket.on("user-joined", (name) => {
      alert(`${name} joined the chat`);
    });
    }

   

    return () => {
      socket.disconnect();
    };
  }, [socket]);


  return (
    <>
      <Navbar />
      <ChatBox userName={name}/>
    </>
  );
}

export default App;
