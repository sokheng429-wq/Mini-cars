"use client";

import {
  Box,
  Typography,
  Button,
  Card,
  CardContent,
  CardActions,
  Stack,
  Chip,
} from "@mui/material";

import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

// Mock data (later from Prisma)
const cars = [
  {
    id: 1,
    name: "Toyota Supra",
    price: 45000,
    status: "Available",
  },
  {
    id: 2,
    name: "BMW M3",
    price: 65000,
    status: "Sold",
  },
  {
    id: 3,
    name: "Tesla Model 3",
    price: 52000,
    status: "Available",
  },
];

export default function CarsPage() {
  return (
    <Box
      sx={{
        minHeight: "85vh",
        px: 4,
        py: 6,
        background: "#0f172a",
        color: "white",
      }}
    >
      {/* Header */}
      <Stack spacing={1} alignItems="center" mb={5}>
        <DirectionsCarIcon sx={{ fontSize: 50, color: "#60a5fa" }} />

        <Typography variant="h3" fontWeight="bold">
          Cars Management
        </Typography>

        <Typography sx={{ color: "#94a3b8" }}>
          Buy, update, or remove your cars
        </Typography>
      </Stack>

      {/* Add Button */}
      

      {/* Car List */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "repeat(3, 1fr)",
          },
          gap: 3,
        }}
      >
        {cars.map((car) => (
          <Card
            key={car.id}
            sx={{
              backgroundColor: "rgba(255,255,255,0.05)",
              color: "white",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 4,
              backdropFilter: "blur(10px)",
            }}
          >
            <CardContent>
              <Typography variant="h6" fontWeight="bold">
                {car.name}
              </Typography>

              <Typography sx={{ color: "#94a3b8", mt: 1 }}>
                Price: ${car.price}
              </Typography>

              <Chip
                label={car.status}
                size="small"
                sx={{
                  mt: 2,
                  backgroundColor:
                    car.status === "Available"
                      ? "rgba(34,197,94,0.2)"
                      : "rgba(239,68,68,0.2)",
                  color:
                    car.status === "Available"
                      ? "#22c55e"
                      : "#ef4444",
                }}
              />
            </CardContent>

            {/* Actions */}
            <CardActions sx={{ justifyContent: "space-between", px: 2 }}>
              <Button
                startIcon={<ShoppingCartIcon />}
                size="small"
                sx={{ color: "#22c55e", textTransform: "none" }}
              >
                Buy
              </Button>

              <Button
                startIcon={<EditIcon />}
                size="small"
                sx={{ color: "#60a5fa", textTransform: "none" }}
              >
                Edit
              </Button>

              <Button
                startIcon={<DeleteIcon />}
                size="small"
                sx={{ color: "#ef4444", textTransform: "none" }}
              >
                Delete
              </Button>
            </CardActions>
          </Card>
        ))}
      </Box>
    </Box>
  );
}