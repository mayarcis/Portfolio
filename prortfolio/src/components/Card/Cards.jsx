
import { Box, Card, CardContent, Typography } from "@mui/material";
import SchoolIcon from '@mui/icons-material/School';
import WebIcon from '@mui/icons-material/Web';
import CodeIcon from '@mui/icons-material/Code';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';

export default function Cards() {
    const cardStyle = {
        width: 300,
        minHeight: 220,
        bgcolor: "#151515",
        color: "white",
        borderRadius: "15px",
        border: "1px solid #333",
        transition: "0.3s",
        "&:hover": {
            borderColor: "#7c2807",
            transform: "translateY(-5px)",
        }
    };

    return (
        <Box sx={{
            bgcolor: "#0b0b0b",
            color: "white",
            p: 3
        }}>

            <Typography sx={{
                color: "#7c2807",
                textAlign: "left",
                fontSize: "18px",
                fontWeight: "bold",
                mb: 3
            }}>
                What I Have
                <ArrowDownwardIcon/>
            </Typography>

            <Box sx={{
                display: "flex",
                gap: 3,
                flexWrap: "wrap",
                justifyContent: "flex-start"
            }}>

                <Card sx={cardStyle}>
                    <CardContent sx={{ textAlign: "left" }}>
                        <SchoolIcon sx={{ color: "#7c2807", fontSize: 35 }} />

                        <Typography variant="h5" sx={{ mt: 2, mb: 1 }}>
                            Yarmouk University
                        </Typography>

                        <Typography variant="body2" sx={{ color: "gray" }}>
                            Studying Computer Information Systems and
                            building my knowledge in programming.
                        </Typography>
                    </CardContent>
                </Card>

                <Card sx={cardStyle}>
                    <CardContent sx={{ textAlign: "left" }}>
                        <WebIcon sx={{ color: "#7c2807", fontSize: 35 }} />

                        <Typography variant="h5" sx={{ mt: 2, mb: 1 }}>
                            SDK Jordan
                        </Typography>

                        <Typography variant="body2" sx={{ color: "gray" }}>
                            Learning Full Stack Web Development,
                            improving my front-end and back-end
                            development skills.
                        </Typography>
                    </CardContent>
                </Card>

                <Card sx={cardStyle}>
                    <CardContent sx={{ textAlign: "left" }}>
                        <CodeIcon sx={{ color: "#7c2807", fontSize: 35 }} />

                        <Typography variant="h5" sx={{ mt: 2, mb: 1 }}>
                            My Path
                        </Typography>

                        <Typography variant="body2" sx={{ color: "gray" }}>
                            High-converting pages for SaaS, apps and
                            personal brands. Designed to communicate
                            value instantly and drive action from the
                            first scroll.
                        </Typography>
                    </CardContent>
                </Card>

            </Box>
        </Box>
    );
}
