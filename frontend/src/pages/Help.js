import React from "react";
import { Box, Button, Container, Grid, Paper, Typography } from "@mui/material";
import { Link } from "react-router-dom";
import StraightenIcon from "@mui/icons-material/Straighten";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import AssignmentReturnOutlinedIcon from "@mui/icons-material/AssignmentReturnOutlined";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import { useLanguage } from "../context/LanguageContext";

const topics = [
  { title: "Measurements & custom pricing", text: "Choose a product, enter width and height in centimeters, and the page estimates the price from the selected size. Fabric pleat options are included where applicable.", icon: <StraightenIcon /> },
  { title: "Orders & delivery", text: "Add your delivery address during checkout. Delivery timing and any applicable fees can vary; contact us to confirm the current details before ordering.", icon: <LocalShippingOutlinedIcon /> },
  { title: "Returns & warranty", text: "Curtains are prepared to the measurements you choose. Please contact us before ordering to confirm cancellation, return, and warranty terms for your specific product. The site currently advertises a 2-year product warranty.", icon: <AssignmentReturnOutlinedIcon /> },
  { title: "Privacy & account", text: "The store uses account, contact, order, and review information to provide its shopping features. For questions about your information or account, contact the store directly.", icon: <LockOutlinedIcon /> },
];

export default function Help() {
  const { t } = useLanguage();
  return (
    <Box sx={{ py: { xs: 5, md: 8 }, minHeight: "70vh", background: "linear-gradient(145deg, #F7F3EC, #FFFEFB 55%, #E9F0E9)" }}>
      <Container maxWidth="lg">
        <Typography variant="overline" sx={{ color: "#C97850", fontWeight: 800, letterSpacing: ".18em" }}>{t("CUSTOMER CARE")}</Typography>
        <Typography variant="h2" sx={{ color: "#245B4F", fontFamily: "'Playfair Display', serif", mb: 1 }}>{t("How can we help?")}</Typography>
        <Typography sx={{ color: "#68746B", mb: 4, maxWidth: 650 }}>{t("Find practical information about custom sizing, orders, returns, and your account.")}</Typography>
        <Grid container spacing={2.5}>
          {topics.map((topic, index) => (
            <Grid item xs={12} sm={6} key={topic.title}>
              <Paper elevation={0} sx={{ p: { xs: 2.5, md: 3 }, minHeight: 205, height: "100%", borderRadius: 4, bgcolor: "#FFFEFB", border: "1px solid #E8E1D7" }}>
                <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 1.5 }}>
                  <Box sx={{ display: "grid", placeItems: "center", width: 42, height: 42, borderRadius: 3, bgcolor: index % 2 ? "#F8E9DF" : "#E7F0EB", color: index % 2 ? "#A85D3A" : "#245B4F" }}>{topic.icon}</Box>
                  <Typography variant="h6" sx={{ fontWeight: 800, color: "#245B4F" }}>{t(topic.title)}</Typography>
                </Box>
                <Typography sx={{ color: "#68746B", lineHeight: 1.75 }}>{t(topic.text)}</Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
        <Paper elevation={0} sx={{ mt: 3, p: { xs: 2.5, md: 3 }, borderRadius: 4, bgcolor: "#245B4F", color: "#FFFEFB" }}>
          <Typography variant="h5" sx={{ fontWeight: 800, mb: 1 }}>{t("Need a hand?")}</Typography>
          <Typography sx={{ color: "#E4EEE8", mb: 2 }}>{t("Call us for current delivery, return, and warranty details.")}</Typography>
          <Button href="tel:+905434195739" variant="contained" sx={{ bgcolor: "#E9B48C", color: "#253A34", borderRadius: 99, "&:hover": { bgcolor: "#F2C7A4" } }}>+90 543 419 57 39</Button>
          <Typography sx={{ mt: 2, color: "#E4EEE8" }}>{t("Bağcılar / Istanbul")}</Typography>
        </Paper>
        <Box sx={{ mt: 3 }}><Button component={Link} to="/" sx={{ color: "#245B4F" }}>{t("Back to shopping")}</Button></Box>
      </Container>
    </Box>
  );
}
