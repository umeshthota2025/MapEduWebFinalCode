import React from "react";
import {
  Box,
  Grid,
  Typography,
  Button,
  Rating,
} from "@mui/material";
import { useParams } from "react-router-dom";
import products from "../data/products";

const products = [
  {
    id: 1,
    name: "School Desk",
    price: "₹5000",
    description: "Durable classroom desk for students.",
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914",
    rating: 4,
  },
  {
    id: 2,
    name: "Office Chair",
    price: "₹3000",
    description: "Comfortable ergonomic chair.",
    image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7",
    rating: 4.5,
  },
  {
    id: 3,
    name: "Laptop",
    price: "₹45000",
    description: "High performance laptop for institutions.",
    image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8",
    rating: 5,
  },
  {
    id: 4,
    name: "Microscope",
    price: "₹15000",
    description: "Advanced lab microscope.",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b",
    rating: 4,
  },
];

function ProductPage() {
  const { id } = useParams();

  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return <Typography p={5}>Product not found</Typography>;
  }

  return (
    <Box p={5}>
      <Grid container spacing={5}>

        {/* Image */}
        <Grid item xs={12} md={6}>
          <Box
            component="img"
            src={product.image}
            alt={product.name}
            sx={{
              width: "100%",
              borderRadius: "10px",
              transition: "0.3s",
              "&:hover": { transform: "scale(1.05)" },
            }}
          />
        </Grid>

        {/* Details */}
        <Grid item xs={12} md={6}>
          <Typography variant="h4" fontWeight="bold">
            {product.name}
          </Typography>

          <Rating value={product.rating} precision={0.5} readOnly />

          <Typography variant="h5" color="primary" mt={2}>
            {product.price}
          </Typography>

          <Typography mt={2} color="text.secondary">
            {product.description}
          </Typography>

          <Box mt={4} display="flex" gap={2}>
            <Button variant="contained">Add to Cart</Button>
            <Button variant="outlined">Buy Now</Button>
          </Box>
        </Grid>

      </Grid>
    </Box>
  );
}

export default ProductPage;