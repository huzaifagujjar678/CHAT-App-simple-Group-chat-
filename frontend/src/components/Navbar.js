import { Box, styled, Typography } from "@mui/material";
import Logo from "../assets/Logo.jpeg";

const NavBar = styled(Box)`
  display: flex;
  align-items: center;
  justify-content: flex-start;
  padding: 16px 24px;
  background-color: #1976d2;
  height: 13vh;
`;

const LogoWrapper = styled(Box)`
  height: 44px;
  width: 44px;
  border-radius: 50%;
  background-color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 16px;
`;

const LogoImg = styled("img")`
  height: 36px;
  width: 36px;
  border-radius: 50%;
  object-fit: cover;
`;

const ChatTitle = styled(Typography)`
  font-weight: bold;
  color: white;
  cursor: pointer;
  transition: 0.3s;

`;

export default function Navbar() {
  return (
    <NavBar component="nav">
      <LogoWrapper>
        <LogoImg src={Logo} alt="Logo" />
      </LogoWrapper>
      <ChatTitle variant="h6">Chatify</ChatTitle>
    </NavBar>
  );
}
