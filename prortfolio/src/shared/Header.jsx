import { AppBar, Toolbar, Typography, Box, Button } from "@mui/material";
import LoginIcon from "@mui/icons-material/Login";
import CallMissedOutgoingTwoToneIcon from "@mui/icons-material/CallMissedOutgoingTwoTone";
import LogoutIcon from "@mui/icons-material/Logout";

import { useNavigate } from "react-router-dom";
import { useAuth } from "../Hooks/useAuth";

export default function Header() {
    const navigate = useNavigate();
    const { currentUser, logout } = useAuth();

    return (
        <AppBar
            position="fixed"
            sx={{
                bgcolor: "#0a0a0a",
                borderRadius: "0px 0px 15px 15px",
            }}
        >
            <Toolbar
                sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: 2,
                    py: 2
                }}
            >

                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <Box sx={{
                        bgcolor: "#7c2807",
                        borderRadius: "10px",
                        display: "flex",
                        alignItems: "center",
                        p: 1
                    }}>
                        <CallMissedOutgoingTwoToneIcon sx={{ color: "white", fontSize: 25 }} />
                    </Box>

                    <Box>
                        <Typography sx={{ fontSize: "21px", fontWeight: "bold" }}>
                            <span style={{ color: "#7c2807" }}>Going</span>
                            <span style={{ color: "white" }}> Up</span>
                        </Typography>

                        <Typography sx={{ color: "#888", fontSize: "10px" }}>
                            CIS STUDENT • DEVELOPER
                        </Typography>
                    </Box>
                </Box>

                <Box sx={{
                    display: "flex",
                    flexWrap: "wrap",
                    justifyContent: "center",
                    gap: 1,
                    bgcolor: "#181818",
                    border: "1px solid #292929",
                    borderRadius: "30px",
                    p: 1
                }}>
                    <Button onClick={() => navigate("/projects")} sx={{
                        color: "#ccc",
                        textTransform: "none",
                        "&:hover": { bgcolor: "#492315", borderRadius: "25px" }
                    }}>
                        Projects
                    </Button>

                    <Button href="#about" sx={{
                        color: "#ccc",
                        textTransform: "none",
                        "&:hover": { bgcolor: "#492315", borderRadius: "25px" }
                    }}>
                        About
                    </Button>

                    <Button href="#Contact" sx={{
                        color: "#ccc",
                        textTransform: "none",
                        "&:hover": { bgcolor: "#492315", borderRadius: "25px" }
                    }}>
                        Contact
                    </Button>
                </Box>

                {!currentUser || Object.keys(currentUser).length === 0 ? (
                    <Box sx={{ bgcolor: "#7c2807", borderRadius: "10px" }}>
                        <Button onClick={() => navigate("/login")} sx={{
                            color: "#fff",
                            textTransform: "none",
                            "&:hover": { bgcolor: "#963b18" }
                        }}>
                            Login <LoginIcon sx={{ ml: 1 }} />
                        </Button>
                    </Box>
                ) : (
                    <Box sx={{ bgcolor: "#7c2807", borderRadius: "10px" }}>
                        <Button onClick={logout} sx={{
                            color: "#fff",
                            textTransform: "none",
                            "&:hover": { bgcolor: "#963b18" }
                        }}>
                            Logout <LogoutIcon sx={{ ml: 1 }} />
                        </Button>
                    </Box>
                )}

            </Toolbar>
        </AppBar>
    );
}
