
import { useState } from "react";
import {
    Box,
    Card,
    CardContent,
    Typography,
    TextField,
    Button,
    Link,
} from "@mui/material";

import { Link as RouterLink } from "react-router-dom";
import { useAuth } from ".././src/Hooks/useAuth"

export default function Login() {
    const { login } = useAuth();

    const [userData, setUserData] = useState({
        email: "",
        password: ""
    });

    const handleSubmit = () => {
        login(userData);
    };

    return (
        <Box sx={{
            bgcolor: "#f5f5f5",
            minHeight: "100vh",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            p: 2
        }}>

            <Card sx={{
                width: "100%",
                maxWidth: 450,
                borderRadius: "12px",
                boxShadow: "0 2px 15px rgba(0,0,0,0.08)"
            }}>

                <CardContent>
                    <Typography variant="h3" fontWeight="bold" sx={{ p: 2 }}>
                        Welcome back
                    </Typography>

                    <Box sx={{ display: "flex", flexDirection: "column", gap: 3 }}>

                        <TextField
                            fullWidth
                            label="Email address"
                            type="email"
                            value={userData.email}
                            onChange={(e) => setUserData({
                                ...userData,
                                email: e.target.value
                            })}
                        />

                        <TextField
                            fullWidth
                            label="Password"
                            type="password"
                            value={userData.password}
                            onChange={(e) => setUserData({
                                ...userData,
                                password: e.target.value
                            })}
                        />

                    </Box>

                    <Button
                        fullWidth
                        variant="contained"
                        onClick={handleSubmit}
                        sx={{
                            mt: 4,
                            py: 1.5,
                            bgcolor: "#7c2807",
                            fontSize: "16px",
                            textTransform: "none",
                        }}
                    >
                        Sign in
                    </Button>

                    <Typography sx={{ textAlign: "center", mt: 4, color: "gray" }}>
                        Don't have an account?{" "}
                        <Link
                            component={RouterLink}
                            to="/register"
                            sx={{ color: "#7c2807" }}
                        >
                            Sign up
                        </Link>
                    </Typography>

                </CardContent>
            </Card>
        </Box>
    );
}
