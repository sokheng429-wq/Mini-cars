"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
} from "@mui/material";
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import PersonIcon from "@mui/icons-material/Person";

export default function Navbar() {
  const pathname = usePathname();

  const navItems = [
    { label: "Home", path: "/" },
    { label: "Cars", path: "/cars" },
    { label: "Dashboard", path: "/dashboard" },
  ];

  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        backgroundColor: "#0f172a",
        borderBottom: "1px solid rgba(255,255,255,0.08)",
      }}
    >
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>

        {/* Logo */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <DirectionsCarIcon sx={{ color: "#60a5fa" }} />
          <Typography
            variant="h6"
            sx={{ fontWeight: "bold", letterSpacing: 1 }}
          >
            MiniCar
          </Typography>
        </Box>

        {/* Center Nav */}
        <Box sx={{ display: "flex", gap: 1 }}>
          {navItems.map((item) => {
            const active = pathname === item.path;

            return (
              <Button
                key={item.path}
                component={Link}
                href={item.path}
                sx={{
                  color: active ? "#60a5fa" : "white",
                  fontWeight: 500,
                  px: 2,
                  borderRadius: 2,
                  backgroundColor: active
                    ? "rgba(96,165,250,0.15)"
                    : "transparent",
                  "&:hover": {
                    backgroundColor: "rgba(96,165,250,0.12)",
                  },
                }}
              >
                {item.label}
              </Button>
            );
          })}
        </Box>

        {/* Right Side */}
        <Box>
          <Button
            component={Link}
            href="/login"
            variant="contained"
            startIcon={<PersonIcon />}
            sx={{
              backgroundColor: "#2563eb",
              borderRadius: 2,
              textTransform: "none",
              "&:hover": {
                backgroundColor: "#1d4ed8",
              },
            }}
          >
            Login
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}