import React, { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext"; 
import { useAuth } from "../context/AuthContext";
import { getAllProducts } from "../services/productService"; 
import { 
  Box, Typography, Container, Grid, Stack, Paper, Avatar, 
  Drawer, IconButton, Badge, List, ListItem, ListItemAvatar, ListItemText, Divider, Button,
  TextField, MenuItem, Snackbar, Alert
} from "@mui/material";
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import CloseIcon from '@mui/icons-material/Close';
import DeleteIcon from '@mui/icons-material/Delete';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import HomeWorkIcon from '@mui/icons-material/HomeWork';
import SquareFootIcon from '@mui/icons-material/SquareFoot';
import WorkspacePremiumIcon from '@mui/icons-material/WorkspacePremium';
import { useLanguage } from "../context/LanguageContext";

import ProductCard from "./ProductCard"; 
import { Link } from "react-router-dom";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [dbProducts, setDbProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [favoriteState, setFavoriteState] = useState({ key: "", ids: [] });
  const [stockMessage, setStockMessage] = useState("");

  const { items, add, remove } = useCart();
  const { user } = useAuth() || {};
  const { t } = useLanguage();
  const navigate = useNavigate(); 
  const publicPath = process.env.PUBLIC_URL;
  const favoritesKey = user?.uid ? `erol-curtain-favorites-${user.uid}` : "erol-curtain-favorites-guest";
  const favoriteIds = useMemo(
    () => favoriteState.key === favoritesKey ? favoriteState.ids : [],
    [favoriteState, favoritesKey]
  );

  useEffect(() => {
    try {
      const stored = JSON.parse(window.localStorage.getItem(favoritesKey) || "[]");
      setFavoriteState({ key: favoritesKey, ids: Array.isArray(stored) ? stored.map(String) : [] });
    } catch {
      setFavoriteState({ key: favoritesKey, ids: [] });
    }
  }, [favoritesKey]);

  useEffect(() => {
    if (favoriteState.key !== favoritesKey) return;
    try { window.localStorage.setItem(favoritesKey, JSON.stringify(favoriteState.ids)); } catch { /* optional local preference */ }
  }, [favoriteState, favoritesKey]);

  const toggleFavorite = (productId) => {
    const id = String(productId);
    setFavoriteState((current) => {
      const ids = current.key === favoritesKey ? current.ids : [];
      const nextIds = ids.includes(id) ? ids.filter((savedId) => savedId !== id) : [...ids, id];
      try { window.localStorage.setItem(favoritesKey, JSON.stringify(nextIds)); } catch { /* optional local preference */ }
      return { key: favoritesKey, ids: nextIds };
    });
  };

  // --- 1. BACKEND'DEN VERİLERİ ÇEK ---
  useEffect(() => {
    getAllProducts()
      .then(data => {
        setDbProducts(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Backend Hatası:", err);
        setLoading(false);
      });
  }, []);

  // --- 2. SEPET İŞLEMLERİ ---
  const handleAddToCart = (productData) => {
    const product = dbProducts.find((item) => String(item.id) === String(productData.productId));
    const stock = product?.stockQuantity == null ? null : Number(product.stockQuantity);
    const currentQuantity = items
      .filter((item) => String(item.productId || item.id) === String(productData.productId))
      .reduce((sum, item) => sum + Number(item.quantity || 1), 0);
    if (stock !== null && Number.isFinite(stock) && currentQuantity >= stock) {
      setStockMessage(t("You have reached the available stock for this product."));
      return;
    }
    add(productData);
    setIsCartOpen(true);
  };

  const calculateCartTotal = () => {
    return items.reduce((total, item) => total + (parseFloat(item.price) * (item.quantity || 1)), 0).toFixed(2);
  };

  // --- 3. KATEGORİLER (ID'ler Backend ile tam uyumlu) ---
  const curtainTypes = useMemo(() => [
    { id: "all", name: t("All curtains"), img: `${publicPath}/aaa.jpg` },
    ...(favoriteIds.length > 0 ? [{ id: "favorites", name: t("Favorites"), img: `${publicPath}/ccc.jpg` }] : []),
    { id: "1", name: t("Tulle Curtains"), img: `${publicPath}/types/tulle.jpg` },
    { id: "2", name: t("Roller Blinds"), img: `${publicPath}/types/rollerr.jpg` },
    { id: "3", name: t("Blackout Curtains"), img: `${publicPath}/types/blackoutt.jpg` }, 
    { id: "4", name: t("Zebra Blinds"), img: `${publicPath}/types/zebra.jpg` },
    { id: "5", name: t("Drapery Curtains"), img: `${publicPath}/types/drapery.jpg` },
    { id: "6", name: t("Vertical Blinds"), img: `${publicPath}/types/vertical.jpg` },
    { id: "7", name: t("Plisse Curtains"), img: `${publicPath}/types/plisse.jpg` }
  ], [favoriteIds.length, publicPath, t]);

  // --- 4. FİLTRELEME VE RESİM URL DÜZELTME ---
  const filteredProducts = useMemo(() => {
    const processed = dbProducts.map(p => {
      let imgUrl = p.imageUrl;
      if (imgUrl && imgUrl.startsWith("/types/")) {
        imgUrl = `${publicPath}${imgUrl}`; 
      } else if (imgUrl && !imgUrl.startsWith("http")) {
        imgUrl = `http://localhost:8081${imgUrl}`; 
      }
      return { ...p, imageUrl: imgUrl, pricePerMeter: p.price };
    });

    let result = processed;
    if (selectedCategory === "favorites") result = result.filter((product) => favoriteIds.includes(String(product.id)));
    else if (selectedCategory !== "all") result = result.filter(p => String(p.category).trim() === selectedCategory);

    const query = searchTerm.trim().toLowerCase();
    if (query) result = result.filter((product) => `${product.name || ""} ${product.description || ""}`.toLowerCase().includes(query));

    return [...result].sort((a, b) => {
      if (sortBy === "price-low") return Number(a.price) - Number(b.price);
      if (sortBy === "price-high") return Number(b.price) - Number(a.price);
      return String(a.name || "").localeCompare(String(b.name || ""));
    });
  }, [dbProducts, selectedCategory, publicPath, favoriteIds, searchTerm, sortBy]);

  const visibleCurtainTypes = useMemo(() => {
    if (loading) return curtainTypes;
    const availableCategories = new Set(dbProducts.map((product) => String(product.category).trim()));
    return curtainTypes.filter((type) => type.id === "all" || type.id === "favorites" || availableCategories.has(type.id));
  }, [curtainTypes, dbProducts, loading]);

  return (
    <Box sx={{ backgroundColor: "#FFFEFB", position: "relative" }}>
      <Snackbar open={Boolean(stockMessage)} autoHideDuration={4000} onClose={() => setStockMessage("")} anchorOrigin={{ vertical: "bottom", horizontal: "center" }}>
        <Alert severity="warning" onClose={() => setStockMessage("")}>{stockMessage}</Alert>
      </Snackbar>
      
      {/* SEPET BUTONU */}
      <Box sx={{ position: "fixed", top: 100, right: 20, zIndex: 999, display: { xs: "none", sm: "block" } }}>
        <IconButton 
          onClick={() => setIsCartOpen(true)} 
          sx={{ backgroundColor: "#245B4F", color: "#fff", width: 54, height: 54, boxShadow: "0 10px 26px rgba(36,91,79,.28)", "&:hover": { backgroundColor: "#183F37" } }}
        >
          <Badge badgeContent={items.length} color="error">
            <ShoppingCartIcon />
          </Badge>
        </IconButton>
      </Box>

      {/* SEPET DRAWER */}
      <Drawer anchor="right" open={isCartOpen} onClose={() => setIsCartOpen(false)}>
        <Box sx={{ width: 350, p: 3 }}>
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
            <Typography variant="h5" sx={{ fontWeight: 800, color: "#1b4d3e" }}>Shopping Cart</Typography>
            <IconButton onClick={() => setIsCartOpen(false)}><CloseIcon /></IconButton>
          </Box>
          <Divider sx={{ mb: 2 }} />
          
          {items.length === 0 ? (
            <Typography sx={{ textAlign: "center", mt: 5, color: "#999" }}>Your cart is empty.</Typography>
          ) : (
            <List>
              {items.map((item) => (
                <ListItem key={item.id} alignItems="flex-start" sx={{ px: 0, borderBottom: "1px solid #eee" }}>
                  <ListItemAvatar>
                    <Avatar variant="square" src={item.imageUrl || item.img} sx={{ width: 60, height: 60, borderRadius: 2, mr: 2 }} />
                  </ListItemAvatar>
                  <ListItemText
                    primary={<Typography variant="subtitle1" fontWeight="bold">{item.name}</Typography>}
                    secondary={
                      <Typography variant="subtitle1" sx={{ color: "#1b4d3e", fontWeight: "bold" }}>
                        ₺{Number(item.price).toFixed(2)}
                      </Typography>
                    }
                  />
                  <IconButton onClick={() => remove(item.id)} color="error" size="small"><DeleteIcon /></IconButton>
                </ListItem>
              ))}
            </List>
          )}

          {items.length > 0 && (
            <Box sx={{ mt: 3 }}>
              <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
                <Typography variant="h6">Total:</Typography>
                <Typography variant="h6" sx={{ fontWeight: "bold", color: "#1b4d3e" }}>₺{calculateCartTotal()}</Typography>
              </Box>
              <Button 
                onClick={() => { setIsCartOpen(false); navigate("/checkout"); }}
                variant="contained" fullWidth sx={{ backgroundColor: "#e6ae6a", color: "#000", fontWeight: "bold", py: 1.5 }}
              >
                Go to Checkout
              </Button>
            </Box>
          )}
        </Box>
      </Drawer>

      {/* 1. HERO SECTION */}
      <Box sx={{ py: { xs: 7, md: 11 }, background: "radial-gradient(circle at 78% 20%, rgba(201,120,80,.14), transparent 28%), linear-gradient(135deg, #F7F3EC 0%, #F4EEE5 52%, #E9F0E9 100%)", overflow: "hidden" }}>
        <Container maxWidth="lg">
          <Grid container spacing={{ xs: 3, md: 6 }} alignItems="center">
            <Grid item xs={12} md={7}>
              <Box sx={{ borderLeft: "5px solid #C97850", pl: { xs: 2.5, md: 4 }, py: 1 }}>
                <Typography variant="overline" sx={{ color: "#A85D3A", fontWeight: 800, letterSpacing: ".2em" }}>
                  {t("MADE TO MEASURE · MADE FOR YOU")}
                </Typography>
                <Typography variant="h2" sx={{ fontWeight: 800, color: "#245B4F", fontFamily: "'Playfair Display', serif", mb: 2, mt: 1, fontSize: { xs: "2.25rem", sm: "3rem", md: "4.2rem" }, lineHeight: 1.08 }}>
                  {t("A softer light.")} <br />{t("A warmer home.")}
                </Typography>
                <Typography variant="h6" sx={{ color: "#68746B", fontWeight: 400, lineHeight: 1.8, mb: 3, maxWidth: 520, fontSize: { xs: "1rem", md: "1.15rem" } }}>
                  {t("Discover thoughtfully crafted curtains, measured to fit your windows and your way of living.")}
                </Typography>
                <Button onClick={() => document.getElementById("collections")?.scrollIntoView({ behavior: "smooth" })}
                  variant="contained" sx={{ bgcolor: "#245B4F", borderRadius: 99, px: 3.5, py: 1.4, "&:hover": { bgcolor: "#183F37" } }}>
                  {t("Explore the collection")}
                </Button>
              </Box>
            </Grid>
            <Grid item xs={12} md={5} sx={{ position: "relative", minHeight: { xs: 340, sm: 410, md: 450 }, display: "block", mt: { xs: 2, md: 0 }, maxWidth: "100%", overflow: "hidden" }}>
              <Box sx={{ position: "absolute", width: { xs: "78%", sm: 320 }, aspectRatio: "1 / 1", borderRadius: 8, bgcolor: "#DCE8DC", right: { xs: "8%", sm: 48 }, top: { xs: 34, sm: 58 }, transform: "rotate(4deg)" }} />
              <Box component="img" src={`${publicPath}/aaa.jpg`} alt="Warm sheer and drapery curtains" sx={{ width: { xs: "78%", sm: 320 }, height: "auto", aspectRatio: "1 / 1", objectFit: "cover", objectPosition: "center 55%", boxSizing: "border-box", borderRadius: 5, border: "8px solid #fff", boxShadow: "0 18px 42px rgba(42,55,43,.18)", ml: { xs: "3%", sm: "1%" }, mt: { xs: "28px", sm: "48px" }, position: "relative", zIndex: 1 }} />
              <Box component="img" src={`${publicPath}/bbb.jpg`} alt="Layered curtains in a sunlit room" sx={{ position: "absolute", top: { xs: 6, sm: 10 }, right: { xs: "4%", sm: 10 }, width: { xs: "42%", sm: 184 }, height: { xs: "auto", sm: 184 }, aspectRatio: "1 / 1", objectFit: "cover", objectPosition: "center 38%", boxSizing: "border-box", borderRadius: 5, border: "8px solid #fff", boxShadow: "0 18px 42px rgba(42,55,43,.18)", zIndex: 3 }} />
              <Box component="img" src={`${publicPath}/ccc.jpg`} alt="Warm wood venetian blinds" sx={{ position: "absolute", bottom: { xs: 6, sm: 10 }, right: { xs: "4%", sm: 10 }, width: { xs: "42%", sm: 184 }, height: { xs: "auto", sm: 184 }, aspectRatio: "1 / 1", objectFit: "cover", objectPosition: "left center", boxSizing: "border-box", borderRadius: 5, border: "8px solid #fff", boxShadow: "0 18px 42px rgba(42,55,43,.18)", zIndex: 4 }} />
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* 2. CATEGORIES */}
      <Box id="collections" sx={{ py: 6, backgroundColor: "#FFFEFB", borderTop: "1px solid #E8E1D7", borderBottom: "1px solid #E8E1D7" }}>
        <Container maxWidth="lg">
          <Typography variant="overline" display="block" textAlign="center" sx={{ color: "#C97850", fontWeight: 800, letterSpacing: ".18em" }}>{t("FIND YOUR FIT")}</Typography>
          <Typography variant="h4" textAlign="center" sx={{ fontWeight: 700, color: "#245B4F", mb: 4, fontFamily: "'Playfair Display', serif" }}>{t("Explore our collections")}</Typography>
          <Stack direction="row" spacing={{ xs: 1.5, sm: 3 }} sx={{ overflowX: "auto", pb: 3, px: { xs: 1, sm: 2 }, WebkitOverflowScrolling: "touch", scrollSnapType: "x mandatory", "&::-webkit-scrollbar": { height: 6 }, "&::-webkit-scrollbar-thumb": { bgcolor: "#D5DED6", borderRadius: 99 } }}>
            {visibleCurtainTypes.map((type) => (
              <Paper key={type.id} onClick={() => setSelectedCategory(type.id)} 
                sx={{ 
                  minWidth: { xs: 148, sm: 180 }, flexShrink: 0, scrollSnapAlign: "start", p: { xs: 1.25, sm: 2 }, borderRadius: "16px", textAlign: "center", cursor: "pointer", 
                  bgcolor: selectedCategory === type.id ? "#245B4F" : "#F8F5EF", 
                  color: selectedCategory === type.id ? "#fff" : "#3F5048", 
                  border: selectedCategory === type.id ? "1px solid #245B4F" : "1px solid #E8E1D7", transition: "0.25s", boxShadow: selectedCategory === type.id ? "0 12px 26px rgba(36,91,79,.2)" : "none", "&:hover": { transform: "translateY(-5px)", boxShadow: "0 12px 26px rgba(36,91,79,.12)" } 
                }}
              >
                <Box component="img" src={type.img} alt="" sx={{ width: "100%", height: { xs: 82, sm: 100 }, objectFit: "cover", borderRadius: "10px", mb: 1 }} />
                <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>{type.name}</Typography>
              </Paper>
            ))}
          </Stack>
        </Container>
      </Box>

      {/* 3. PRODUCTS AREA */}
      <Container maxWidth="lg" sx={{ py: { xs: 7, md: 10 } }}>
        <Typography variant="overline" display="block" textAlign="center" sx={{ color: "#C97850", fontWeight: 800, letterSpacing: ".18em" }}>{t("CRAFTED FOR YOUR HOME")}</Typography>
          <Typography variant="h3" textAlign="center" sx={{ fontWeight: 800, color: "#245B4F", mb: 4, fontFamily: "'Playfair Display', serif", fontSize: { xs: "2rem", sm: "2.5rem", md: "3rem" }, lineHeight: 1.15 }}>{t("Made to measure, made to last")}</Typography>
        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: { xs: "stretch", sm: "center" }, flexDirection: { xs: "column", sm: "row" }, gap: 1.5, mb: 3 }}>
          <TextField
            size="small"
            label={t("Search products")}
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            sx={{ width: { xs: "100%", sm: 300 } }}
          />
          <TextField select size="small" label={t("Sort by")} value={sortBy} onChange={(event) => setSortBy(event.target.value)} sx={{ width: { xs: "100%", sm: 220 } }}>
            <MenuItem value="name">{t("Name A–Z")}</MenuItem>
            <MenuItem value="price-low">{t("Price: low to high")}</MenuItem>
            <MenuItem value="price-high">{t("Price: high to low")}</MenuItem>
          </TextField>
        </Box>
        <Grid container spacing={4}>
          {loading ? (
             <Grid item xs={12}><Typography textAlign="center">{t("Loading products...")}</Typography></Grid>
          ) : filteredProducts.length > 0 ? (
             filteredProducts.map((product) => (
              <Grid item key={product.id} xs={12} sm={6} md={4}>
                <ProductCard product={product} onAddToCart={handleAddToCart} isFavorite={favoriteIds.includes(String(product.id))} onToggleFavorite={toggleFavorite} />
              </Grid>
            ))
          ) : (
            <Grid item xs={12}>
              <Box sx={{ textAlign: "center", py: 2 }}>
                <Typography textAlign="center">{searchTerm.trim() ? t("No matching products found.") : t("No products found for this category.")}</Typography>
                {selectedCategory !== "all" && dbProducts.length > 0 && (
                  <Button onClick={() => setSelectedCategory("all")} sx={{ mt: 1, color: "#245B4F", fontWeight: 700 }}>
                    {t("Browse all curtains")}
                  </Button>
                )}
              </Box>
            </Grid>
          )}
        </Grid>
      </Container>
      
      {/* 4. WHY CHOOSE US? */}
      <Box sx={{ py: { xs: 8, md: 11 }, background: "linear-gradient(135deg, #E9F0E9, #F7F3EC)" }}>
        <Container maxWidth="lg">
          <Typography variant="overline" display="block" textAlign="center" sx={{ color: "#C97850", fontWeight: 800, letterSpacing: ".18em" }}>{t("THE EROL DIFFERENCE")}</Typography>
          <Typography variant="h3" textAlign="center" sx={{ fontWeight: 800, color: "#245B4F", mb: 6, fontFamily: "'Playfair Display', serif", fontSize: { xs: "2rem", sm: "2.5rem", md: "3rem" }, lineHeight: 1.15 }}>{t("Thoughtful details, beautiful results")}</Typography>
          <Grid container spacing={3}>
            {[
              { title: t("Free measurement"), desc: t("We visit your home and help you get the right fit for every window."), icon: <SquareFootIcon sx={{ fontSize: 32, color: "#245B4F" }} />, tint: "#E7F0EB" },
              { title: t("Made for your space"), desc: t("Choose your style and measurements for a curtain tailored to your room."), icon: <CheckCircleOutlineIcon sx={{ fontSize: 32, color: "#A85D3A" }} />, tint: "#F8E9DF" },
              { title: t("Care you can count on"), desc: t("Enjoy professional installation and a 2-year product warranty."), icon: <WorkspacePremiumIcon sx={{ fontSize: 32, color: "#9B7635" }} />, tint: "#F4EEDC" }
            ].map((item, index) => (
              <Grid item xs={12} md={4} key={index}>
                <Paper elevation={0} sx={{ p: { xs: 3, md: 3.5 }, height: "100%", minHeight: 235, borderRadius: 4, bgcolor: "#FFFEFB", border: "1px solid #E8E1D7", transition: "transform .22s ease, box-shadow .22s ease", "&:hover": { transform: "translateY(-5px)", boxShadow: "0 18px 38px rgba(49,57,48,.11)" } }}>
                  <Avatar sx={{ width: 64, height: 64, mb: 2.5, bgcolor: item.tint }}>{item.icon}</Avatar>
                  <Typography variant="h5" sx={{ fontWeight: 800, mb: 1, color: "#245B4F" }}>{item.title}</Typography>
                  <Typography variant="body1" sx={{ color: "#68746B", lineHeight: 1.75 }}>{item.desc}</Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      {/* 5. HOW IT WORKS */}
      <Box sx={{ py: { xs: 8, md: 11 }, backgroundColor: "#FFFEFB", borderTop: "1px solid #E8E1D7" }}>
        <Container maxWidth="lg">
          <Typography variant="overline" display="block" textAlign="center" sx={{ color: "#C97850", fontWeight: 800, letterSpacing: ".18em" }}>{t("A SIMPLE THREE-STEP JOURNEY")}</Typography>
          <Typography variant="h3" textAlign="center" sx={{ fontWeight: 800, color: "#245B4F", mb: 2, fontFamily: "'Playfair Display', serif", fontSize: { xs: "2rem", sm: "2.5rem", md: "3rem" }, lineHeight: 1.15 }}>{t("From your window to your home")}</Typography>
          <Typography variant="body1" textAlign="center" sx={{ maxWidth: 600, mx: "auto", mb: 6, color: "#68746B", lineHeight: 1.75 }}>
            {t("Create a look that feels like yours, with a clear path from choosing a style to placing your order.")}
          </Typography>
          <Grid container spacing={3}>
            {[
              { number: "01", title: t("Choose your style"), desc: t("Browse curtain and blind styles to find the look you love."), icon: <HomeWorkIcon sx={{ fontSize: 28 }} /> },
              { number: "02", title: t("Set your measurements"), desc: t("Enter your window width and height to see your custom price."), icon: <SquareFootIcon sx={{ fontSize: 28 }} /> },
              { number: "03", title: t("Place your order"), desc: t("Review your selection and delivery details, then send your order."), icon: <CheckCircleOutlineIcon sx={{ fontSize: 28 }} /> }
            ].map((item, index) => (
              <Grid item xs={12} md={4} key={item.number}>
                <Paper elevation={0} sx={{ p: { xs: 3, md: 3.5 }, height: "100%", minHeight: 230, borderRadius: 4, bgcolor: index === 1 ? "#F7F3EC" : "#FFFEFB", border: "1px solid #E8E1D7" }}>
                  <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", mb: 3 }}>
                    <Avatar sx={{ width: 56, height: 56, bgcolor: index === 1 ? "#F8E9DF" : "#E7F0EB", color: index === 1 ? "#A85D3A" : "#245B4F" }}>{item.icon}</Avatar>
                    <Typography sx={{ fontFamily: "'Playfair Display', serif", fontSize: 32, fontWeight: 700, color: "#D8C7B7" }}>{item.number}</Typography>
                  </Box>
                  <Typography variant="h5" sx={{ fontWeight: 800, mb: 1, color: "#245B4F" }}>{item.title}</Typography>
                  <Typography variant="body1" sx={{ color: "#68746B", lineHeight: 1.75 }}>{item.desc}</Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>
          <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
            <Button onClick={() => document.getElementById("collections")?.scrollIntoView({ behavior: "smooth" })} variant="contained" sx={{ bgcolor: "#245B4F", borderRadius: 99, px: 3.5, py: 1.3, "&:hover": { bgcolor: "#183F37" } }}>
              {t("Explore the collection")}
            </Button>
          </Box>
        </Container>
      </Box>
      {/* 6. FOOTER */}
      <Box sx={{ py: 8, backgroundColor: "#245B4F", color: "#FFFEFB", textAlign: 'center' }}>
        <Container maxWidth="md">
          <Typography variant="overline" sx={{ color: "#E9B48C", fontWeight: 800, letterSpacing: ".18em" }}>{t("LET'S TALK")}</Typography>
          <Typography variant="h4" sx={{ color: "#FFFEFB", mb: 6, fontWeight: 800, fontFamily: "'Playfair Display', serif" }}>{t("Make room for beautiful")}</Typography>
          <Grid container spacing={4} justifyContent="center">
            <Grid item xs={12} md={6}>
              <Typography variant="h6" sx={{ color: "#E9B48C", fontWeight: 700, mb: 1 }}>{t("LOCATION")}</Typography>
              <Typography variant="body1">Bagcilar / ISTANBUL</Typography>
              <Typography variant="body1" sx={{ mt: 0.5 }}>Basaksehir / ISTANBUL</Typography>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="h6" sx={{ color: "#E9B48C", fontWeight: 700, mb: 1 }}>{t("PHONE")}</Typography>
              <Typography variant="h5" sx={{ fontWeight: 800, color: "#FFFEFB" }}>+90 543 419 57 39</Typography>
            </Grid>
          </Grid>
          <Button component={Link} to="/help" sx={{ mt: 4, color: "#E9B48C", borderColor: "rgba(233,180,140,.6)" }}>{t("Help & policies")}</Button>
        </Container>
      </Box>
    </Box>
  );
}
