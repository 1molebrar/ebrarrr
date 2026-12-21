import React, { useEffect, useMemo, useState } from "react";
import {
  Box, Typography, Button, TextField, MenuItem, Card, CardMedia,
  CardContent, Chip, Divider, IconButton
} from "@mui/material";
import StraightenIcon from "@mui/icons-material/Straighten";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import { useLanguage } from "../context/LanguageContext";

export default function ProductCard({ product, onAddToCart, isFavorite = false, onToggleFavorite }) {
  const { t } = useLanguage();
  const [width, setWidth] = useState(100);
  const [height, setHeight] = useState(200);
  const [pleat, setPleat] = useState(1);
  const [totalPrice, setTotalPrice] = useState(0);
  const stockQuantity = Number(product.stockQuantity ?? 0);
  const outOfStock = stockQuantity <= 0;

  const isMechanismCurtain = useMemo(
    () => ["2", "4", "6", "7", "Roller", "Zebra", "Vertical", "Plisse"].includes(String(product.category)),
    [product.category]
  );

  useEffect(() => {
    const safeWidth = Math.max(1, Number(width) || 0);
    const safeHeight = Math.max(1, Number(height) || 0);
    const area = (safeWidth * safeHeight) / 10000;
    const pleatFactor = isMechanismCurtain ? 1 : Number(pleat || 1);
    setTotalPrice(area * Number(product.pricePerMeter || product.price || 0) * pleatFactor);
  }, [width, height, pleat, product.pricePerMeter, product.price, isMechanismCurtain]);

  const handleAddToCart = () => {
    const lineId = `${product.id}-${width}-${height}-${isMechanismCurtain ? 1 : pleat}`;
    onAddToCart?.({
      id: lineId,
      productId: product.id,
      name: product.name,
      imageUrl: product.imageUrl,
      img: product.imageUrl,
      category: product.category,
      width: Number(width),
      height: Number(height),
      pleat: isMechanismCurtain ? 1 : Number(pleat),
      price: Number(totalPrice),
      basePrice: Number(product.pricePerMeter || product.price || 0),
    });
  };

  return (
    <Card sx={{
      borderRadius: 3,
      overflow: "hidden",
      border: "1px solid #E8E1D7",
      bgcolor: "#FFFEFB",
      boxShadow: "0 14px 40px rgba(49,57,48,.08)",
      height: "100%",
      display: "flex",
      flexDirection: "column",
      transition: "transform .25s ease, box-shadow .25s ease",
      "&:hover": { transform: "translateY(-6px)", boxShadow: "0 20px 46px rgba(49,57,48,.15)" }
    }}>
      <Box sx={{ position: "relative" }}>
        <CardMedia component="img" height="250" image={product.imageUrl} alt={product.name}
          sx={{ height: { xs: 210, sm: 250 }, objectFit: "cover", transition: "transform .5s ease", "&:hover": { transform: { xs: "none", sm: "scale(1.035)" } } }} />
        <IconButton
          onClick={() => onToggleFavorite?.(product.id)}
          aria-label={isFavorite ? t("Remove from favorites") : t("Add to favorites")}
          aria-pressed={isFavorite}
          sx={{ position: "absolute", top: 12, left: 12, bgcolor: "rgba(255,254,251,.95)", color: isFavorite ? "#C45A68" : "#245B4F", width: 42, height: 42, boxShadow: 1, "&:hover": { bgcolor: "#fff" } }}
        >
          {isFavorite ? <FavoriteIcon /> : <FavoriteBorderIcon />}
        </IconButton>
        <Chip label={`₺${Number(product.pricePerMeter || product.price || 0).toFixed(0)} / m²`}
          sx={{ position: "absolute", top: 14, right: 14, bgcolor: "rgba(255,254,251,.96)", color: "#245B4F", fontWeight: 800, border: "1px solid rgba(36,91,79,.12)" }} />
      </Box>

      <CardContent sx={{ flexGrow: 1, p: { xs: 2, sm: 3 } }}>
        <Typography variant="h6" sx={{ fontWeight: 800, mb: .5, color: "#245B4F" }}>{product.name}</Typography>
        <Typography variant="body2" sx={{ color: "#6b746f", minHeight: 40 }}>{product.description}</Typography>
        <Chip size="small" label={outOfStock ? t("Out of stock") : `${stockQuantity} ${t("in stock")}`} sx={{ mt: 1, bgcolor: outOfStock ? "#FDEDEC" : "#EAF2EB", color: outOfStock ? "#9C2F27" : "#245B4F", fontWeight: 700 }} />
        <Divider sx={{ my: 2.5 }} />

        <Box sx={{ display: "flex", gap: { xs: 1, sm: 1.5 } }}>
          <TextField label={t("Width (cm)")} type="number" size="small" value={width}
            onChange={(e) => setWidth(e.target.value)} fullWidth inputProps={{ min: 1 }} />
          <TextField label={t("Height (cm)")} type="number" size="small" value={height}
            onChange={(e) => setHeight(e.target.value)} fullWidth inputProps={{ min: 1 }} />
        </Box>

        {!isMechanismCurtain && (
          <TextField select label={t("Pleat frequency")} size="small" value={pleat}
            onChange={(e) => setPleat(e.target.value)} fullWidth sx={{ mt: 1.5 }}>
            <MenuItem value={1}>{t("1× — Flat")}</MenuItem>
            <MenuItem value={2}>{t("2× — Standard")}</MenuItem>
            <MenuItem value={3}>{t("3× — Full")}</MenuItem>
          </TextField>
        )}

        <Box sx={{ mt: 2.5, p: 2, bgcolor: "#EDF3ED", borderRadius: 2.5, border: "1px solid #DFE9DF" }}>
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1 }}>
            <Box>
              <Typography variant="caption" color="text.secondary">{t("Calculated total")}</Typography>
              <Typography variant="h5" sx={{ fontWeight: 900, color: "#245B4F", fontSize: { xs: "1.25rem", sm: "1.5rem" } }}>₺{totalPrice.toFixed(2)}</Typography>
            </Box>
            <StraightenIcon sx={{ color: "#C97850", fontSize: 34 }} />
          </Box>
        </Box>

        <Button onClick={handleAddToCart} disabled={outOfStock} variant="contained" fullWidth
          sx={{ mt: 2, py: 1.35, minHeight: 48, bgcolor: "#245B4F", fontWeight: 800, borderRadius: 2, "&:hover": { bgcolor: "#183F37" } }}>
          {outOfStock ? t("Out of stock") : t("Add custom size to cart")}
        </Button>
      </CardContent>
    </Card>
  );
}
