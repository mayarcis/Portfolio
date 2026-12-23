import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Button,
  Container,
} from "@mui/material";

import LoginIcon from "@mui/icons-material/Login";
import CallMissedOutgoingTwoToneIcon from "@mui/icons-material/CallMissedOutgoingTwoTone";
import ExitToAppIcon from "@mui/icons-material/ExitToApp";
import LogoutIcon from "@mui/icons-material/Logout";

import { useNavigate } from "react-router-dom";
import { useAuth } from "../Hooks/useAuth";

export default function Header() {
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();

  return (
    <Container>
      <AppBar
        position="static"
        sx={{
          bgcolor: "#0a0a0a",
          borderRadius: "0px 0px 15px 15px",
          boxShadow: "none",
        }}
      >
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>

          <Box sx={{ display: "flex", alignItems: "center" }}>
            
            <Typography variant="h6" sx={{ color: "#7c2807", fontWeight: "bold" }}>
              Going
            </Typography>

            <Typography variant="h6" sx={{ color: "#f7f6f5", fontWeight: "bold" }}>
              Up
              <CallMissedOutgoingTwoToneIcon />
            </Typography>
          </Box>

          <Box sx={{ display: "flex", gap: 2 }}>
            <Button sx={{ color: "#ffffff" }} onClick={()=>navigate("/Project")}>Projects</Button>
            <Button sx={{ color: "#ffffff" }} onClick={()=>navigate("/About")}>About</Button>
            <Button sx={{ color: "#ffffff" }} onClick={()=>navigate("/Contact")}>Contact</Button>
          </Box>

          <Box sx={{ display: "flex", gap: 2 }}>

            {!currentUser || Object.keys(currentUser).length === 0 ? (
              <>
                <Box sx={{ bgcolor: "#7c2807", borderRadius: "10px" }}>
                  <Button
                    onClick={() => navigate("/login")}
                    sx={{ color: "#ffffff" }}
                  >
                    Login
                    <LoginIcon sx={{ ml: 1 }} />
                  </Button>
                </Box>

                
              </>
            ) : (
              <Box sx={{ bgcolor: "#7c2807", borderRadius: "10px" }}>
                <Button
                  onClick={logout}
                  sx={{ color: "#ffffff" }}
                >
                  Logout
                  <LogoutIcon sx={{ ml: 1 }} />
                </Button>
              </Box>
            )}

          </Box>

        </Toolbar>
      </AppBar>
    </Container>
  );
}
