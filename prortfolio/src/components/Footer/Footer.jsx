import { Box, Typography, IconButton, Divider } from "@mui/material";
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailIcon from '@mui/icons-material/Email';

export default function Footer() {
    return (
        <>
            <Divider sx={{ borderColor: "#333", mb: 3 }} />
            <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 3 }}>
                <Box sx={{ display: "flex", gap: 1 }}>
                    <IconButton href="https://github.com/" sx={{ color: "white", "&:hover": { color: "#7c2807" } }}>
                        <GitHubIcon />
                    </IconButton>
                    <IconButton href="https://linkedin.com/" target="_blank" sx={{ color: "white", "&:hover": { color: "#7c2807" } }}>
                        <LinkedInIcon />
                    </IconButton>
                    <IconButton href="mailto:your-email@gmail.com" sx={{ color: "white", "&:hover": { color: "#7c2807" } }}>
                        <EmailIcon />
                    </IconButton>
                </Box>
                <Typography sx={{ color: "gray", textAlign: "center" }}>
                    © Mayar. All Rights Reserved.
                </Typography>
            </Box>
        </>
    );
}