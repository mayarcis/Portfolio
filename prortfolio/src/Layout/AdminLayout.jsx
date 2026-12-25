import { Box } from "@mui/material";
import { useState } from "react";
import Sidebar from "../components/Admin/Sidebar/Sidebar";
import { Outlet } from "react-router-dom";

export default function AdminLayout() {
  const [open, setOpen] = useState(true);

  const handleToggle = () => {
    setOpen(!open);
  };

  return (
    <Box sx={{ display: "flex" }}>

      <Sidebar
        isOpen={open}
        handleToggle={handleToggle}
      />

      <Box
        sx={{
          flex: 1,
          ml: open ? "235px" : "90px",
          p: 3
        }}
      >
        <Outlet />
      </Box>

    </Box>
  );
}
