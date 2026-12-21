import React, { useEffect, useState } from "react";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { getMyProfile, updateMyProfile } from "../services/profileService";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import CardMedia from "@mui/material/CardMedia";
import TextField from "@mui/material/TextField";
import Alert from "@mui/material/Alert";
import IconButton from "@mui/material/IconButton";
import AddIcon from "@mui/icons-material/Add";
import RemoveIcon from "@mui/icons-material/Remove";
import DeleteIcon from "@mui/icons-material/Delete";
import { resolveImageUrl } from "../config";
import { Link, useNavigate } from "react-router-dom";
import { getErrorMessage } from "../utils/errors";
import { useLanguage } from "../context/LanguageContext";

export default function Checkout() {
  const { items, add, decrement, remove, clear } = useCart();
  const { user } = useAuth() || {};
  const { t } = useLanguage();
  const navigate = useNavigate();

  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let mounted = true;
    if (!user) return;

    (async () => {
      try {
        const profile = await getMyProfile();
        if (!mounted) return;
        setPhone(String(profile?.phone || "").replace(/\D/g, "").slice(0, 15));
        setAddress(profile?.address || "");
      } catch {
        // ignore (profile is optional)
      }
    })();

    return () => {
      mounted = false;
    };
  }, [user]);

  const totalPrice = items.reduce(
    (sum, it) => sum + it.price * (it.quantity || 1),
    0
  );

  const isValidPhone = /^\d{10,15}$/.test(phone.trim());

  if (items.length === 0) {
    return (
      <Container sx={{ py: 4 }}>
        <Typography variant="h4" gutterBottom>
          {t("Your cart is empty")}
        </Typography>
        <Button variant="contained" component={Link} to="/">
          {t("Go back to shopping")}
        </Button>
      </Container>
    );
  }

  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>
        {t("Checkout")}
      </Typography>

      {!user && (
        <Alert severity="info" sx={{ mb: 2 }}>
          {t("Please login to enter shipping details and place your order.")}
        </Alert>
      )}

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {String(error)}
        </Alert>
      )}

      <Box sx={{ mb: 2 }}>
        <Button color="secondary" onClick={clear}>
          Clear cart
        </Button>
      </Box>

      <Divider sx={{ mb: 2 }} />

      {/* Shipping / contact details */}
      <Box sx={{ mb: 3, p: 2, borderRadius: 2, boxShadow: 1 }}>
        <Typography variant="h6" gutterBottom>
          {t("Shipping details")}
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <TextField
              label={t("Telephone")}
              fullWidth
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 15))}
              inputProps={{ inputMode: "numeric", pattern: "[0-9]*", maxLength: 15, autoComplete: "tel" }}
              helperText={t("Enter a valid phone number (10–15 digits).")}
              disabled={!user}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <TextField
              label={t("Address")}
              fullWidth
              multiline
              minRows={3}
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              disabled={!user}
            />
          </Grid>
        </Grid>

        <Box sx={{ mt: 2, display: "flex", gap: 1, flexWrap: "wrap" }}>
          <Button
            variant="outlined"
            disabled={!user || saving}
            onClick={async () => {
              setError("");
              if (!isValidPhone) {
                setError(t("Enter a valid phone number (10–15 digits)."));
                return;
              }
              if (!address.trim()) {
                setError(t("Please enter telephone and address."));
                return;
              }
              try {
                setSaving(true);
                await updateMyProfile(phone.trim(), address.trim());
              } catch (e) {
              setError(t(getErrorMessage(e, "Failed to save profile")));
              } finally {
                setSaving(false);
              }
            }}
          >
            {saving ? t("Saving...") : t("Save details")}
          </Button>

          {!user && (
            <Button variant="contained" component={Link} to="/login">
              {t("Login")}
            </Button>
          )}
        </Box>
      </Box>

      {items.map((item) => (
        <Box key={item.id} sx={{ mb: 2 }}>
          <Grid container alignItems="center" spacing={2}>
            <Grid item xs={12} sm={2}>
              <CardMedia
                component="img"
                image={resolveImageUrl(item.imageUrl || item.img)}
                alt={item.name}
                sx={{ height: 80, width: "auto", borderRadius: 1 }}
              />
            </Grid>
            <Grid item xs={12} sm={4}>
              <Typography variant="subtitle1">{item.name}</Typography>
              <Typography variant="body2" color="text.secondary">
                ₺{Number(item.price).toFixed(2)} {t("each")}
              </Typography>
            </Grid>
            <Grid
              item
              xs={12}
              sm={3}
              sx={{ display: "flex", alignItems: "center", gap: 1 }}
            >
              <IconButton onClick={() => decrement(item.id)}>
                <RemoveIcon />
              </IconButton>
              <Typography>{item.quantity || 1}</Typography>
              <IconButton onClick={() => add(item)}>
                <AddIcon />
              </IconButton>
            </Grid>
            <Grid item xs={8} sm={2}>
              <Typography variant="subtitle1">
                ₺{(item.price * (item.quantity || 1)).toFixed(2)}
              </Typography>
            </Grid>
            <Grid item xs={4} sm={1}>
              <IconButton onClick={() => remove(item.id)}>
                <DeleteIcon />
              </IconButton>
            </Grid>
          </Grid>
          <Divider sx={{ mt: 2 }} />
        </Box>
      ))}

      <Box
        sx={{
          mt: 3,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 2,
        }}
      >
        <Typography variant="h5">
          {t("Total:")} ₺{totalPrice.toFixed(2)}
        </Typography>
        <Button
          variant="contained"
          size="large"
          disabled={!user || saving}
          onClick={async () => {
            setError("");
            if (!user) {
              setError(t("Please login first."));
              return;
            }
            if (!isValidPhone) {
              setError(t("Enter a valid phone number (10–15 digits)."));
              return;
            }
            if (!address.trim()) {
              setError(t("Please enter telephone and address before proceeding."));
              return;
            }

            // Save profile (so we persist info even if user closes the tab)
            try {
              setSaving(true);
              await updateMyProfile(phone.trim(), address.trim());
              navigate("/payment", { state: { phone: phone.trim(), address: address.trim() } });
            } catch (e) {
              setError(getErrorMessage(e, "Failed to save details"));
            } finally {
              setSaving(false);
            }
          }}
        >
          {t("Proceed")}
        </Button>
      </Box>
    </Container>
  );
}
