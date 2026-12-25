import { AppBar, Toolbar, Typography, Box, Button } from "@mui/material";
import LoginIcon from "@mui/icons-material/Login";
import LogoutIcon from "@mui/icons-material/Logout";

import { useNavigate } from "react-router-dom";
import { useAuth } from "../Hooks/useAuth";

export default function Header() {
    const navigate = useNavigate();
    const { currentUser, logout } = useAuth();

    const linkStyle = {
        color: "#9ca3af",
        textTransform: "none",
        fontSize: "10px",
        "&:hover": { color: "white", bgcolor: "transparent" }
    };

    return (
        <AppBar
            position="fixed"
            
            sx={{
                bgcolor: "#0b0c10",
                borderRadius: 0
            }}
        >
            <Toolbar
                sx={{
                    width: "90%",
                    mx: "auto",
                    minHeight: "70px",
                    display: "flex",
                    justifyContent: "space-between"
                }}
            >
            
                <Typography sx={{
                    fontSize: "23px",
                    fontWeight: "bold",
                    letterSpacing: "-1px",
                    color: "white"
                }}>
                    Mayar
                    <span style={{ color: "#780418" }}>.</span>
                </Typography>

               
                <Box sx={{ display: "flex", alignItems: "center", gap: 6 }}>

                   
                    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>

                        <Button onClick={() => navigate("/")} sx={linkStyle}>
                            Home
                        </Button>

                        <Button onClick={() => navigate("/projects")} sx={linkStyle}>
                            Projects
                        </Button>

                        <Button href="/#about" sx={linkStyle}>
                            About
                        </Button>

                        <Button href="/#Contact" sx={linkStyle}>
                            Contact
                        </Button>
                    </Box>

                    {!currentUser || Object.keys(currentUser).length === 0 ? (
                        <Button onClick={() => navigate("/login")} sx={linkStyle}>
                            Login <LoginIcon sx={{ ml: 1 }} />
                        </Button>
                    ) : (
                        <Button onClick={logout} sx={linkStyle}>
                            Logout <LogoutIcon sx={{ ml: 1 }} />
                        </Button>
                    )}

                </Box>

            </Toolbar>
        </AppBar>
    );
}
