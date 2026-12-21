import React, { useEffect, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Grid,
  TextField,
  Typography,
} from "@mui/material";
import SettingsOutlinedIcon from "@mui/icons-material/SettingsOutlined";
import ReceiptLongOutlinedIcon from "@mui/icons-material/ReceiptLongOutlined";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";
import { getMyProfile, updateMyProfile } from "../services/profileService";
import { getErrorMessage } from "../utils/errors";

export default function Account() {
  const { user } = useAuth() || {};
  const { t } = useLanguage();
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    let mounted = true;
    getMyProfile()
      .then((profile) => {
        if (!mounted) return;
        setPhone(profile?.phone || "");
        setAddress(profile?.address || "");
      })
      .catch((e) => {
        if (mounted) setError(getErrorMessage(e, "Could not load profile."));
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => { mounted = false; };
  }, []);

  const save = async () => {
    setError("");
    setSuccess(false);
    setSaving(true);
    try {
      await updateMyProfile(phone.trim(), address.trim());
      setSuccess(true);
    } catch (e) {
      setError(getErrorMessage(e, "Could not save profile."));
    } finally {
      setSaving(false);
    }
  };

  return (
    <Container maxWidth="md" sx={{ py: { xs: 4, md: 6 } }}>
      <Typography variant="overline" sx={{ color: "#A85D3A", fontWeight: 800, letterSpacing: ".16em" }}>
        EROL CURTAIN
      </Typography>
      <Typography variant="h3" sx={{ color: "#245B4F", fontWeight: 800, fontFamily: "'Playfair Display', serif", fontSize: { xs: "2rem", sm: "2.6rem" }, mb: 3 }}>
        {t("My account")}
      </Typography>

      {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
      {success && <Alert severity="success" sx={{ mb: 2 }}>{t("Profile updated.")}</Alert>}

      <Grid container spacing={2.5}>
        <Grid item xs={12} md={7}>
          <Card id="settings" elevation={0} sx={{ height: "100%", border: "1px solid #E8E1D7", borderRadius: 3, bgcolor: "#FFFEFB" }}>
            <CardContent sx={{ p: { xs: 2.5, sm: 3 } }}>
              <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2.5, color: "#245B4F" }}>
                <SettingsOutlinedIcon />
                <Typography variant="h6" fontWeight={800}>{t("Account settings")}</Typography>
              </Box>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                <TextField label={t("Full name")} value={user?.displayName || ""} fullWidth disabled />
                <TextField label={t("Email")} value={user?.email || ""} fullWidth disabled />
                <TextField
                  label={t("Telephone")}
                  value={phone}
                  onChange={(event) => setPhone(event.target.value.replace(/\D/g, "").slice(0, 15))}
                  type="tel"
                  inputProps={{ inputMode: "numeric", pattern: "[0-9]*", maxLength: 15, autoComplete: "tel" }}
                  fullWidth
                  disabled={loading || saving}
                />
                <TextField
                  label={t("Address")}
                  value={address}
                  onChange={(event) => setAddress(event.target.value)}
                  multiline
                  minRows={3}
                  fullWidth
                  disabled={loading || saving}
                />
                <Button variant="contained" onClick={save} disabled={loading || saving} sx={{ alignSelf: "flex-start", minHeight: 46, px: 3, bgcolor: "#245B4F" }}>
                  {saving ? t("Saving...") : t("Save changes")}
                </Button>
              </Box>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={5}>
          <Card elevation={0} sx={{ height: "100%", border: "1px solid #DCE8DC", borderRadius: 3, background: "linear-gradient(145deg, #EDF3ED, #FFFEFB)" }}>
            <CardContent sx={{ p: { xs: 2.5, sm: 3 } }}>
              <ReceiptLongOutlinedIcon sx={{ color: "#245B4F", fontSize: 32, mb: 1 }} />
              <Typography variant="h6" fontWeight={800} color="#245B4F">{t("My Orders")}</Typography>
              <Typography color="text.secondary" sx={{ mt: 1.2, mb: 2.5, lineHeight: 1.7 }}>
                {t("View your previous orders and check their current status.")}
              </Typography>
              <Button component={Link} to="/orders" variant="outlined" endIcon={<ArrowForwardIcon />} sx={{ borderColor: "#245B4F", color: "#245B4F", minHeight: 44 }}>
                {t("View orders")}
              </Button>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  );
}
