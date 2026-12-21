import React, { useState } from "react";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Grid from "@mui/material/Grid";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";
import { confirmOrder } from "../services/orderService";
import { getErrorMessage } from "../utils/errors";
import { useLanguage } from "../context/LanguageContext";

export default function Payment() {
  const { items, clear } = useCart();
  const { user } = useAuth() || {};
  const { t } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [card, setCard] = useState({ number: "", expiry: "", cvc: "" });
  const shipping = location.state;
  const total = items.reduce((sum, item) => sum + Number(item.price || 0) * (item.quantity || 1), 0);

  const pay = async () => {
    setError("");
    if (!user) return setError(t("Please log in before placing your order."));
    if (!shipping?.phone || !shipping?.address || items.length === 0) {
      return setError(t("Your cart or delivery details are missing. Please return to checkout."));
    }
    const digits = card.number.replace(/\D/g, "");
    if (digits.length < 12 || digits.length > 19) return setError(t("Enter a valid demo card number."));
    if (!/^(0[1-9]|1[0-2])\/[0-9]{2}$/.test(card.expiry)) return setError(t("Enter expiry as MM/YY."));
    const [expiryMonth, expiryYear] = card.expiry.split("/").map(Number);
    const now = new Date();
    const currentYear = now.getFullYear() % 100;
    const currentMonth = now.getMonth() + 1;
    if (expiryYear < currentYear || (expiryYear === currentYear && expiryMonth < currentMonth)) {
      return setError(t("This card has expired. Enter a future expiry date."));
    }
    if (!/^[0-9]{3,4}$/.test(card.cvc)) return setError(t("Enter a 3 or 4 digit CVC."));

    setSubmitting(true);
    try {
      // Demo only: card details remain in this browser and are never sent to the API.
      await confirmOrder(items, shipping);
      clear();
      navigate("/orders", { replace: true, state: { orderPlaced: true } });
    } catch (e) {
      setError(t(getErrorMessage(e, "Could not complete demo payment")));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Container sx={{ py: 4, maxWidth: 720 }}>
      <Typography variant="h4" gutterBottom>{t("Card payment")}</Typography>
      {error && <Box role="alert" sx={{ mt: 2, p: 1.5, borderRadius: 2, bgcolor: "#FDEDEC", color: "#9C2F27" }}>{error}</Box>}
      <Box sx={{ mt: 3, p: 2, borderRadius: 2, boxShadow: 1 }}>
        <Typography variant="h6" gutterBottom>{t("Card details")}</Typography>
        <TextField
          label={t("Card number")} placeholder="4242 4242 4242 4242" fullWidth margin="normal"
          value={card.number} onChange={(e) => setCard({ ...card, number: e.target.value })}
          inputProps={{ inputMode: "numeric", autoComplete: "off" }}
        />
        <Grid container spacing={2}>
          <Grid item xs={6}>
            <TextField label={t("Expiry (MM/YY)")} placeholder="12/30" fullWidth margin="normal"
              value={card.expiry} onChange={(e) => setCard({ ...card, expiry: e.target.value })}
              inputProps={{ autoComplete: "off" }} />
          </Grid>
          <Grid item xs={6}>
            <TextField label={t("CVC")} placeholder="123" fullWidth margin="normal"
              value={card.cvc} onChange={(e) => setCard({ ...card, cvc: e.target.value })}
              inputProps={{ inputMode: "numeric", maxLength: 4, autoComplete: "off" }} />
          </Grid>
        </Grid>
        <Typography variant="h6" sx={{ mt: 2 }}>{t("Total:")} ₺{total.toFixed(2)}</Typography>
      </Box>
      <Box sx={{ mt: 3, display: "flex", gap: 2 }}>
        <Button component={Link} to="/checkout" variant="outlined">{t("Back to checkout")}</Button>
        <Button variant="contained" onClick={pay} disabled={submitting || !items.length}>
          {submitting ? t("Processing...") : t("Confirm payment")}
        </Button>
      </Box>
    </Container>
  );
}
