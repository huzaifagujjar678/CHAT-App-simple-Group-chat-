import { Box, IconButton, InputBase, styled } from "@mui/material";
import { useContext, useEffect, useRef, useState } from "react";
import SendIcon from "@mui/icons-material/Send";
import { SocketContext } from "../Context/SocketContext";

// Styled components
const StyledContainer = styled(Box)`
  height: 77vh;
  background-color: #bbdefb;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  overflow-y: auto;
`;

const MessageBubble = styled(Box)`
  max-width: 60%;
  padding: 10px 16px;
  border-radius: 12px;
  word-wrap: break-word;
`;

const LeftMessage = styled(MessageBubble)`
  background-color: white;
  color: black;
  align-self: flex-start;
`;

const RightMessage = styled(MessageBubble)`
  background-color: #1976d2;
  color: white;
  align-self: flex-end;
`;

const FooterContainer = styled(Box)`
  height: 60px;
  background-color: #ffffff;
  display: flex;
  align-items: center;
  padding: 0 16px;
  border-top: 1px solid #e0e0e0;
  position: sticky;
  bottom: 0;
  z-index: 100;
`;

const StyledInput = styled(InputBase)`
  flex: 1;
  background-color: #f1f1f1;
  padding: 8px 12px;
  border-radius: 20px;
  font-size: 19px;
  margin-right: 8px;
`;

export default function ChatBox({ userName }) {
  const socket = useContext(SocketContext);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const containerRef = useRef(null);

  // Scroll to bottom when messages update
  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [messages]);

  // Only attach listener once
  useEffect(() => {
    if (!socket) return;

    const handleReceive = (data) => {
      setMessages((prev) => [...prev, data]);
    };

    socket.off("receive", handleReceive); // ensure no duplicates
    socket.on("receive", handleReceive);

    return () => {
      socket.off("receive", handleReceive); // clean up on unmount
    };
  }, [socket]);

  const handleSend = () => {
    if (!input.trim()) return;

    const newMsg = {
      message: input,
      name: userName,
    };

    socket.emit("send", newMsg);
    setMessages((prev) => [...prev, newMsg]);
    setInput("");
  };

  return (
    <>
      <StyledContainer ref={containerRef}>
        {messages.map((msg, idx) =>
          msg.name === userName ? (
            <RightMessage key={idx}>
              <b>You:</b> {msg.message}
            </RightMessage>
          ) : (
            <LeftMessage key={idx}>
              <b>{msg.name}:</b> {msg.message}
            </LeftMessage>
          )
        )}
      </StyledContainer>

      <FooterContainer>
        <StyledInput
          placeholder="Type message here..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <IconButton onClick={handleSend}>
          <SendIcon color="primary" style={{ fontSize: "43px" }} />
        </IconButton>
      </FooterContainer>
    </>
  );
}
