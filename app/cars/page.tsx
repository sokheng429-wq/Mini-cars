"use client";

import { useState } from "react";
import {
  Box,
  Typography,
  Button,
  Paper,
  Stack,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  TextField,
  DialogActions,
} from "@mui/material";

import AddCircleIcon from "@mui/icons-material/AddCircle";
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";

export default function CarsPage() {
  const [open, setOpen] = useState(false);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState<File | null>(null);

  // OPEN / CLOSE
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  // ADD CAR (WITH FILE UPLOAD)
  const handleAddCar = async () => {
    try {
      const formData = new FormData();

      formData.append("name", name);
      formData.append("price", price);

      if (image) {
        formData.append("image", image);
      }

      const res = await fetch("/api/cars", {
        method: "POST",
        body: formData,
      });

      if (res.ok) {
        setName("");
        setPrice("");
        setImage(null);
        setOpen(false);
        alert("Car added successfully 🚗");
      } else {
        alert("Failed to add car");
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <Box
      sx={{
        minHeight: "85vh",
        px: 4,
        py: 6,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        background: "linear-gradient(to bottom, #0f172a, #020617)",
        color: "white",
      }}
    >
      {/* HEADER */}
      <Stack spacing={1} alignItems="center">
        <DirectionsCarIcon sx={{ fontSize: 50, color: "#60a5fa" }} />

        <Typography variant="h3" fontWeight="bold">
          Cars Management
        </Typography>

        <Typography sx={{ color: "#94a3b8" }}>
          Add, edit, and manage your MiniCar collection
        </Typography>
      </Stack>

      {/* ADD BUTTON */}
      <Button
        onClick={handleOpen}
        variant="contained"
        startIcon={<AddCircleIcon />}
        sx={{
          mt: 4,
          px: 4,
          py: 1.2,
          borderRadius: 3,
          textTransform: "none",
          fontSize: "16px",
          background: "linear-gradient(90deg, #2563eb, #60a5fa)",
        }}
      >
        Add New Car
      </Button>

      {/* EMPTY STATE */}
      <Paper
        elevation={0}
        sx={{
          mt: 6,
          p: 5,
          width: "100%",
          maxWidth: 650,
          textAlign: "center",
          borderRadius: 4,
          backgroundColor: "rgba(255,255,255,0.05)",
          border: "1px solid rgba(255,255,255,0.08)",
          color: "white",
        }}
      >
        <Chip label="No Data" sx={{ mb: 2 }} />

        <Typography variant="h5" fontWeight="bold">
          No cars found 🚗
        </Typography>

        <Typography sx={{ mt: 1, color: "#94a3b8" }}>
          Start building your garage
        </Typography>
      </Paper>

      {/* DIALOG */}
      <Dialog open={open} onClose={handleClose} fullWidth>
        <DialogTitle>Add New Car</DialogTitle>

        <DialogContent>
          <TextField
            fullWidth
            label="Car Name"
            margin="dense"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <TextField
            fullWidth
            label="Price"
            margin="dense"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />

          {/* FILE UPLOAD */}
          <Box
          sx={{
            mt: 2,
            p: 3,
            border: "2px dashed #60a5fa",
            borderRadius: 3,
            textAlign: "center",
            cursor: "pointer",
            backgroundColor: "rgba(96,165,250,0.05)",
            transition: "0.3s",
            "&:hover": {
              backgroundColor: "rgba(96,165,250,0.1)",
            },
          }}
        >
          <Typography sx={{ mb: 1, fontWeight: "bold" }}>
            📷 Upload Car Image
          </Typography>

          <Typography sx={{ fontSize: 13, color: "gray", mb: 2 }}>
            Click or drag image here
          </Typography>

          <input
            type="file"
            accept="image/*"
            style={{ width: "100%" }}
            onChange={(e) =>
              setImage(e.target.files?.[0] || null)
            }
          />
        </Box>
        </DialogContent>

        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>

          <Button variant="contained" onClick={handleAddCar}>
            Save Car
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}