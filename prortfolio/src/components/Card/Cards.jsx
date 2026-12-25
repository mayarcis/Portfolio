import { Box, Card, CardContent, Typography } from "@mui/material";
import SchoolIcon from '@mui/icons-material/School';
import WebIcon from '@mui/icons-material/Web';
import CodeIcon from '@mui/icons-material/Code';
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';

export default function Cards() {
    return (
        <Box sx={{ bgcolor: "#0b0b0b", color: "white", p: 3 }}>
            <Typography sx={{ color: "#7c2807", textAlign: "left", fontSize: "18px", fontWeight: "bold", mb: 3 }}>
                What I Have <ArrowDownwardIcon />
            </Typography>

            <Box sx={{ display: "flex", gap: 3, flexWrap: "wrap", width: "100%" }}>

                <Box sx={{
    display: "flex",
    gap: 3,
    flexWrap: "wrap",
    justifyContent: "space-between"
}}>

    <Card sx={{
        width: { xs: "100%", sm: "48%", md: "31%" },
        minHeight: 220,
        bgcolor: "#151515",
        color: "white",
        borderRadius: "15px",
        border: "1px solid #333",
        "&:hover": {
            borderColor: "#7c2807",
            bgcolor: "#1c1c1c"
        }
    }}>
        <CardContent sx={{ textAlign: "left" }}>
            <SchoolIcon sx={{
                color: "#7c2807",
                fontSize: 35,
                bgcolor: "#29180f",
                borderRadius: "10px",
                p: 1
            }} />

            <Typography variant="h5" sx={{ mt: 2, mb: 1 }}>
                Yarmouk University
            </Typography>

            <Typography variant="body2" sx={{ color: "gray", lineHeight: 1.8 }}>
                Studying Computer Information Systems and building my knowledge in programming.
            </Typography>
        </CardContent>
    </Card>

    <Card sx={{
        width: { xs: "100%", sm: "48%", md: "31%" },
        minHeight: 220,
        bgcolor: "#151515",
        color: "white",
        borderRadius: "15px",
        border: "1px solid #333",
        "&:hover": {
            borderColor: "#7c2807",
            bgcolor: "#1c1c1c"
        }
    }}>
        <CardContent sx={{ textAlign: "left" }}>
            <WebIcon sx={{
                color: "#7c2807",
                fontSize: 35,
                bgcolor: "#29180f",
                borderRadius: "10px",
                p: 1
            }} />

            <Typography variant="h5" sx={{ mt: 2, mb: 1 }}>
                SDK Jordan
            </Typography>

            <Typography variant="body2" sx={{ color: "gray", lineHeight: 1.8 }}>
                Learning Full Stack Web Development, improving my front-end and back-end development skills.
            </Typography>
        </CardContent>
    </Card>

    <Card sx={{
        width: { xs: "100%", sm: "48%", md: "31%" },
        minHeight: 220,
        bgcolor: "#151515",
        color: "white",
        borderRadius: "15px",
        border: "1px solid #333",
        "&:hover": {
            borderColor: "#7c2807",
            bgcolor: "#1c1c1c"
        }
    }}>
        <CardContent sx={{ textAlign: "left" }}>
            <CodeIcon sx={{
                color: "#7c2807",
                fontSize: 35,
                bgcolor: "#29180f",
                borderRadius: "10px",
                p: 1
            }} />

            <Typography variant="h5" sx={{ mt: 2, mb: 1 }}>
                My Path
            </Typography>

            <Typography variant="body2" sx={{ color: "gray", lineHeight: 1.8 }}>
                Exploring programming, databases, and web development while building practical projects.
            </Typography>
        </CardContent>
    </Card>

</Box>

            </Box>
        </Box>
    );
}
