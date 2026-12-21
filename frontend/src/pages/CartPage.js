import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { Box, Container, Typography, Button, IconButton, Paper } from "@mui/material";
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import { useLanguage } from "../context/LanguageContext";

export default function CartPage() {
  const { t } = useLanguage();
  const { items, add, decrement, remove, clear } = useCart();

  // Fiyatları toplarken Number'a çeviriyoruz, hata olmasın
  const total = items.reduce((acc, item) => acc + (Number(item.price) * (item.quantity || 1)), 0).toFixed(2);

  if (items.length === 0) {
    return (
      <Container sx={{ py: 10, textAlign: "center" }}>
        <Typography variant="h4" sx={{ color: "#999", mb: 3 }}>{t("Your Cart is Empty")}</Typography>
        <Button component={Link} to="/" variant="contained" sx={{ bgcolor: "#1b4d3e" }}>
          {t("Go Shopping")}
        </Button>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ py: { xs: 4, sm: 8 }, px: { xs: 2, sm: 3 } }}>
      <Typography variant="h4" sx={{ fontWeight: 800, color: "#1b4d3e", mb: 4, fontSize: { xs: "1.8rem", sm: "2.125rem" } }}>{t("Shopping Cart")}</Typography>
      
      {items.map((item) => (
        <Paper key={item.id} sx={{ p: 2, mb: 2, display: "flex", alignItems: "center", justifyContent: "space-between", flexDirection: { xs: "column", sm: "row" }, gap: 2 }}>
          <Box sx={{ display: "flex", alignItems: "center", width: "100%", minWidth: 0 }}>
            <Box component="img" src={item.img} alt="" sx={{ width: { xs: 68, sm: 80 }, height: { xs: 68, sm: 80 }, flexShrink: 0, borderRadius: 2, mr: { xs: 1.5, sm: 3 }, objectFit: "cover" }} />
            <Box sx={{ minWidth: 0 }}>
              <Typography variant="h6" fontWeight="bold" sx={{ overflowWrap: "anywhere", fontSize: { xs: "1rem", sm: "1.25rem" } }}>{item.name}</Typography>
              <Typography variant="body2" color="text.secondary">
                {item.width} x {item.height} cm {item.pleat && `| ${item.pleat}x Pleat`}
              </Typography>
              <Typography variant="h6" color="#1b4d3e">
                ₺{Number(item.price).toFixed(2)}
              </Typography>
            </Box>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "flex-end", width: "100%" }}>
            <IconButton onClick={() => decrement(item.id)}><RemoveIcon /></IconButton>
            <Typography sx={{ mx: 2, fontWeight: "bold" }}>{item.quantity || 1}</Typography>
            <IconButton onClick={() => add(item)}><AddIcon /></IconButton>
            
            <IconButton onClick={() => remove(item.id)} color="error" aria-label={t("Remove item")} sx={{ ml: { xs: 1, sm: 3 }, width: 44, height: 44 }}>
              <DeleteIcon />
            </IconButton>
          </Box>
        </Paper>
      ))}

      <Box sx={{ mt: 4, textAlign: { xs: "left", sm: "right" } }}>
        <Typography variant="h4" sx={{ fontWeight: 800, color: "#1b4d3e", fontSize: { xs: "1.7rem", sm: "2.125rem" } }}>{t("Total")}: ₺{total}</Typography>
        <Box sx={{ mt: 2, display: "flex", flexDirection: { xs: "column-reverse", sm: "row" }, justifyContent: "flex-end", gap: 1.5 }}>
        <Button variant="outlined" color="error" onClick={clear} sx={{ minHeight: 48 }}>{t("Clear Cart")}</Button>
        <Button 
          component={Link} 
          to="/checkout" 
          variant="contained" 
          sx={{ bgcolor: "#e6ae6a", color: "#000", fontWeight: "bold", px: 4, py: 1.5, minHeight: 48 }}
        >
          {t("Proceed to Checkout")}
        </Button>
        </Box>
      </Box>
    </Container>
  );
}
