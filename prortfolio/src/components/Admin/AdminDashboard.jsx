import { Box, Typography, Card, CardContent } from "@mui/material";

import WorkIcon from "@mui/icons-material/Work";
import CodeIcon from "@mui/icons-material/Code";
import MessageIcon from "@mui/icons-material/Message";

export default function AdminDashboard() {
    return (
        <Box sx={{ p: 3 }}>



            <Typography color="text.secondary" mb={4}>
                Welcome to your portfolio management system.
            </Typography>

            <Box sx={{
                display: "flex",
                gap: 3,
                flexWrap: "wrap"
            }}>

                <Card sx={{ flex: 1, minWidth: "200px" }}>
                    <CardContent>
                        <WorkIcon sx={{ fontSize: 40, color: "#3e0707" }} />

                        <Typography variant="h6">
                            Total Projects
                        </Typography>

                        <Typography variant="h4" fontWeight="bold">
                            0
                        </Typography>
                    </CardContent>
                </Card>

                <Card sx={{ flex: 1, minWidth: "200px" }}>
                    <CardContent>
                        <CodeIcon sx={{ fontSize: 40, color: "#3e0707"}} />

                        <Typography variant="h6">
                            Total Skills
                        </Typography>

                        <Typography variant="h4" fontWeight="bold">
                            0
                        </Typography>
                    </CardContent>
                </Card>

                <Card sx={{ flex: 1, minWidth: "200px" }}>
                    <CardContent>
                        <MessageIcon sx={{ fontSize: 40, color: "#3e0707" }} />

                        <Typography variant="h6">
                            Total Messages
                        </Typography>

                        <Typography variant="h4" fontWeight="bold">
                            0
                        </Typography>
                    </CardContent>
                </Card>

            </Box>
        </Box>
    );
}
