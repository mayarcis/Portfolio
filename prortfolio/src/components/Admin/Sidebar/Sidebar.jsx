import { Box, List, ListItem, ListItemButton } from "@mui/material";
import { useAuth } from "../../../Hooks/useAuth";
import { useNavigate } from "react-router-dom";
import CategoryIcon from "@mui/icons-material/Category";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import LogoutIcon from "@mui/icons-material/Logout";
import PersonIcon from "@mui/icons-material/Person";
import ReorderIcon from "@mui/icons-material/Reorder";

export default function Sidebar({ isOpen, handleToggle }) {
  const { logout } = useAuth();
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        position: "fixed",
        width: isOpen ? "235px" : "90px",
        height: "100vh",
        bgcolor: "#3e0707",
        color: "white",
        overflowY: "auto",
        transition: "0.3s"
      }}
    >
      <List>
        <ListItem disablePadding>
          <ListItemButton onClick={handleToggle}>
            <ReorderIcon sx={{ color: "white" }} />
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton onClick={() => navigate("/admin/dashboard")}>
            <DashboardIcon sx={{ color: "white" }} />
            {isOpen && <Box sx={{m: 2,color: "white" }}>Dashboard</Box>}
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton onClick={() => navigate("")}>
            <CategoryIcon sx={{ color: "white" }} />
            {isOpen && <Box sx={{m: 2,color: "white" }}>Categories</Box>}
          </ListItemButton>
        </ListItem>

        <ListItem disablePadding>
          <ListItemButton onClick={() => navigate("")}>
            <PeopleIcon sx={{ color: "white" }} />
            {isOpen && <Box sx={{ m: 2, color: "white" }}>Manage Users</Box>}
          </ListItemButton>
        </ListItem>


        <ListItem disablePadding>
          <ListItemButton onClick={() => {
            logout();
            navigate("/login");
          }}>
            <LogoutIcon sx={{ color: "white" }} />
            {isOpen && <Box sx={{ m: 2,color: "white" }}>Logout</Box>}
          </ListItemButton>
        </ListItem>
      </List>
    </Box>
  );
}