"use client";

import { Box, Typography } from "@mui/material";
import Image from "next/image";

export default function Home() {
  return (
    <Box
      sx={{
        height: "80vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
        textAlign: "center",
        px: 2,
      }}
    >
      {/* Car Image */}
      <Image
        src="/images/car1.png"
        alt="Mini Car"
        width={320}
        height={220}
        style={{
          marginBottom: "20px",
          borderRadius: "12px",
        }}
      />

      {/* Title */}
      <Typography variant="h2" fontWeight="bold" sx={{fontSize: { xs: "40px", md: "70px" },}}>
        🚗 Hi Im McQueen
      </Typography>

      {/* Subtitle */}
      <Typography
        sx={{
          mt: 2,
          fontSize: "18px",
          color: "gray",
        }}
      >
        Manage cars, brands, and data easily with Next.js + Prisma + PostgreSQL
      </Typography>
    </Box>
  );
}