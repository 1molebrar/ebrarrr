import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Badge,
  Button,
  Box,
  Container,
  Drawer,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Divider
} from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import DeckIcon from "@mui/icons-material/Deck"; 
import LogoutIcon from "@mui/icons-material/Logout";
import MenuIcon from "@mui/icons-material/Menu";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";

import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { useAbout } from "../context/AboutContext";
import { useService } from "../context/ServiceContext";
import { useContact } from "../context/ContactContext";
import { useLanguage } from "../context/LanguageContext";

export default function Header() {
  const { items } = useCart();
  const { user, admin, logout } = useAuth() || {};
  const { openAbout } = useAbout();
  const { openServices } = useService();
  const { openContact } = useContact();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountMenuAnchor, setAccountMenuAnchor] = useState(null);
  const { language, toggleLanguage, t } = useLanguage();

  const totalCount = items.reduce(
    (sum, it) => sum + (it.quantity || 1),
    0
  );

  return (
    <AppBar position="sticky" elevation={0} sx={{ backgroundColor: "rgba(255,254,251,.94)", borderBottom: "1px solid rgba(36,91,79,.12)", color: "#253A34", backdropFilter: "blur(14px)" }}>
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ justifyContent: "space-between", minHeight: { xs: 64, sm: 72 }, gap: 1 }}>
          
          <Box component={Link} to="/" sx={{ display: "flex", alignItems: "center", textDecoration: "none", color: "inherit" }}>
            <DeckIcon sx={{ mr: 1, color: "#C97850", fontSize: "2rem" }} />
            <Box>
              <Typography variant="h5" noWrap sx={{ fontFamily: "'Playfair Display', serif", fontWeight: 900, lineHeight: 1, color: "#245B4F", fontSize: { xs: "1.25rem", sm: "1.5rem" } }}>
                EROL
              </Typography>
              <Typography variant="caption" sx={{ fontFamily: "'Montserrat', sans-serif", letterSpacing: { xs: ".22rem", sm: ".3rem" }, fontWeight: 500, color: "#C97850", display: "block", fontSize: { xs: ".65rem", sm: ".75rem" } }}>
                CURTAIN
              </Typography>
            </Box>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: { xs: 0.25, md: 3 }, minWidth: 0 }}>
            
            <Box sx={{ display: { xs: "none", md: "flex" }, gap: 3 }}>
              <Button component={Link} to="/" onClick={() => window.scrollTo(0,0)} sx={{ color: "#43554D", fontWeight: 600 }}>{t("Home")}</Button>
              <Button onClick={openAbout} sx={{ color: "#43554D", fontWeight: 600 }}>{t("About Us")}</Button>
              <Button onClick={openServices} sx={{ color: "#43554D", fontWeight: 600 }}>{t("Services")}</Button>
              <Button onClick={openContact} sx={{ color: "#43554D", fontWeight: 600 }}>{t("Contact")}</Button>
              <Button component={Link} to="/help" sx={{ color: "#43554D", fontWeight: 600 }}>{t("Help & policies")}</Button>
            </Box>

            <IconButton onClick={() => setMobileMenuOpen(true)} aria-label="Open navigation" sx={{ display: { xs: "inline-flex", md: "none" }, color: "#245B4F", width: 44, height: 44 }}><MenuIcon /></IconButton>

            <Box sx={{ width: "1px", height: "24px", bgcolor: "#eaeaea", display: { xs: "none", md: "block" } }} />

            <IconButton color="inherit" aria-label={t("Shopping Cart")} onClick={() => navigate("/cart")} sx={{ width: 44, height: 44 }}>
              <Badge badgeContent={totalCount} color="error">
                <ShoppingCartIcon sx={{ color: "#1b4d3e" }} />
              </Badge>
            </IconButton>

            <Box sx={{ display: { xs: "none", md: "flex" }, alignItems: "center", gap: 1 }}>
              <Button onClick={toggleLanguage} size="small" aria-label="Change language" sx={{ minWidth: 36, px: 0.5, color: "#A85D3A", fontWeight: 800 }}>{language === "en" ? "TR" : "EN"}</Button>
              {admin && (
                <Button variant="contained" size="small" component={Link} to="/admin" sx={{ bgcolor: "#245B4F", "&:hover": { bgcolor: "#183F37" } }}>
                  Admin
                </Button>
              )}

              {user ? (
                <>
                  <Button onClick={(event) => setAccountMenuAnchor(event.currentTarget)} startIcon={<AccountCircleOutlinedIcon />} sx={{ color: "#245B4F", fontWeight: 700, whiteSpace: "nowrap" }}>
                    {t("My account")}
                  </Button>
                  <Menu anchorEl={accountMenuAnchor} open={Boolean(accountMenuAnchor)} onClose={() => setAccountMenuAnchor(null)}>
                    <MenuItem component={Link} to="/account" onClick={() => setAccountMenuAnchor(null)}>
                      <ListItemIcon><SettingsOutlinedIcon fontSize="small" /></ListItemIcon>
                      <ListItemText>{t("Account settings")}</ListItemText>
                    </MenuItem>
                    <MenuItem component={Link} to="/orders" onClick={() => setAccountMenuAnchor(null)}>
                      <ListItemIcon><ReceiptLongOutlinedIcon fontSize="small" /></ListItemIcon>
                      <ListItemText>{t("My Orders")}</ListItemText>
                    </MenuItem>
                    <Divider />
                    <MenuItem onClick={() => { setAccountMenuAnchor(null); logout(); }}>
                      <ListItemIcon><LogoutIcon fontSize="small" /></ListItemIcon>
                      <ListItemText>{t("Logout")}</ListItemText>
                    </MenuItem>
                  </Menu>
                </>
              ) : (
                <Button variant="outlined" component={Link} to="/login" sx={{ borderColor: "#245B4F", color: "#245B4F", borderRadius: 2 }}>
                  Login
                </Button>
              )}
            </Box>
          </Box>
        </Toolbar>
      </Container>
      <Drawer anchor="right" open={mobileMenuOpen} onClose={() => setMobileMenuOpen(false)}>
        <Box sx={{ width: "min(82vw, 320px)", p: 2.5, pt: 3, display: "flex", flexDirection: "column", gap: 1 }}>
          <Button component={Link} to="/" onClick={() => setMobileMenuOpen(false)} sx={{ justifyContent: "flex-start", color: "#245B4F" }}>{t("Home")}</Button>
          <Button onClick={() => { setMobileMenuOpen(false); openAbout(); }} sx={{ justifyContent: "flex-start", color: "#245B4F" }}>{t("About Us")}</Button>
          <Button onClick={() => { setMobileMenuOpen(false); openServices(); }} sx={{ justifyContent: "flex-start", color: "#245B4F" }}>{t("Services")}</Button>
          <Button onClick={() => { setMobileMenuOpen(false); openContact(); }} sx={{ justifyContent: "flex-start", color: "#245B4F" }}>{t("Contact")}</Button>
          <Button component={Link} to="/help" onClick={() => setMobileMenuOpen(false)} sx={{ justifyContent: "flex-start", color: "#245B4F" }}>{t("Help & policies")}</Button>
          <Button onClick={toggleLanguage} sx={{ justifyContent: "flex-start", color: "#A85D3A", fontWeight: 800 }}>{language === "en" ? "Türkçe" : "English"}</Button>
          {admin && <Button component={Link} to="/admin" onClick={() => setMobileMenuOpen(false)} sx={{ justifyContent: "flex-start", color: "#245B4F" }}>Admin</Button>}
          {user ? (
            <>
              <Button component={Link} to="/account" onClick={() => setMobileMenuOpen(false)} startIcon={<SettingsOutlinedIcon />} sx={{ justifyContent: "flex-start", color: "#245B4F" }}>{t("My account")}</Button>
              <Button component={Link} to="/orders" onClick={() => setMobileMenuOpen(false)} startIcon={<ReceiptLongOutlinedIcon />} sx={{ justifyContent: "flex-start", color: "#245B4F" }}>{t("My Orders")}</Button>
              <Button onClick={() => { setMobileMenuOpen(false); logout(); }} startIcon={<LogoutIcon />} sx={{ justifyContent: "flex-start", color: "#e74c3c" }}>{t("Logout")}</Button>
            </>
          ) : (
            <Button component={Link} to="/login" onClick={() => setMobileMenuOpen(false)} sx={{ justifyContent: "flex-start", color: "#245B4F" }}>{t("Login")}</Button>
          )}
        </Box>
      </Drawer>
    </AppBar>
  );
}
