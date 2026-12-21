// src/pages/ProductDetail.js
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getProductById } from "../services/productService";
import { useCart } from "../context/CartContext";
import { resolveImageUrl } from "../config";
import { getErrorMessage } from "../utils/errors";

import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import CircularProgress from "@mui/material/CircularProgress";
import CardMedia from "@mui/material/CardMedia";
import Divider from "@mui/material/Divider";
import Rating from "@mui/material/Rating";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import Alert from "@mui/material/Alert";
import Paper from "@mui/material/Paper";

import { getReviewsForProduct, addReviewForProduct } from "../services/reviewService";
import { askProductQuestion, getProductQuestions } from "../services/productQuestionService";
import { useAuth } from "../context/AuthContext";
import { useLanguage } from "../context/LanguageContext";

export default function ProductDetail() {
  const { id } = useParams();
  const { add } = useCart();
  const { t } = useLanguage();
  const [width, setWidth] = useState(100);
  const [height, setHeight] = useState(200);
  const [pleat, setPleat] = useState(1);

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Reviews
  const { user } = useAuth();
  const [reviews, setReviews] = useState([]);
  const [reviewLoading, setReviewLoading] = useState(false);
  const [reviewError, setReviewError] = useState("");
  const [ratingValue, setRatingValue] = useState(5);
  const [comment, setComment] = useState("");
  const [questions, setQuestions] = useState([]);
  const [questionText, setQuestionText] = useState("");
  const [questionError, setQuestionError] = useState("");
  const [questionBusy, setQuestionBusy] = useState(false);

  useEffect(() => {
    let cancelled = false;

    setLoading(true);
    setError(null);

    getProductById(id)
      .then((data) => {
        if (!cancelled) {
          console.log("Loaded product", data);
          setProduct(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          console.error("Failed to load product", err);
          setError(getErrorMessage(err, "Error loading product"));
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [id]);

  useEffect(() => {
    let mounted = true;
    getProductQuestions(id)
      .then((data) => { if (mounted) setQuestions(data || []); })
      .catch((e) => { if (mounted) setQuestionError(getErrorMessage(e, "Failed to load product questions")); });
    return () => { mounted = false; };
  }, [id]);

  useEffect(() => {
    let mounted = true;
    setReviewLoading(true);
    setReviewError("");
    getReviewsForProduct(id)
      .then((data) => {
        if (mounted) setReviews(data || []);
      })
      .catch((e) => {
        if (mounted) setReviewError(getErrorMessage(e, "Failed to load reviews"));
      })
      .finally(() => {
        if (mounted) setReviewLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, [id]);

  if (loading) {
    return (
      <Container sx={{ py: 4, display: "flex", justifyContent: "center" }}>
        <CircularProgress />
      </Container>
    );
  }

  if (error || !product) {
    return (
      <Container sx={{ py: 4 }}>
        <Typography variant="h5" color="error" gutterBottom>
          {t("Could not load product.")}
        </Typography>
        {error && (
          <Typography variant="body2" color="text.secondary" paragraph>
            {String(error)}
          </Typography>
        )}
        <Button variant="contained" component={Link} to="/">
          {t("Back to Home")}
        </Button>
      </Container>
    );
  }

  const isMechanismCurtain = ["2", "4", "6", "7", "Roller", "Zebra", "Vertical", "Plisse"].includes(String(product.category));
  const area = (Math.max(1, Number(width) || 1) * Math.max(1, Number(height) || 1)) / 10000;
  const customPrice = area * Number(product.price || 0) * (isMechanismCurtain ? 1 : Number(pleat || 1));

  return (
    <Container sx={{ py: 4 }}>
      <Grid container spacing={4}>
        {/* Sol: büyük resim */}
        <Grid item xs={12} md={5}>
          <CardMedia
            component="img"
            image={resolveImageUrl(product.imageUrl)}
            alt={product.name}
            sx={{
              width: "100%",
              maxHeight: 400,
              objectFit: "contain",
              borderRadius: 2,
              boxShadow: 1,
            }}
          />
        </Grid>

        {/* Sağ: bilgiler */}
        <Grid item xs={12} md={7}>
          <Typography variant="h4" gutterBottom>
            {product.name}
          </Typography>

          <Typography variant="h6" color="primary" gutterBottom>
            ₺{Number(product.price).toFixed(2)} / m²
          </Typography>

          {product.description && (
            <Typography variant="body1" paragraph>
              {product.description}
            </Typography>
          )}

          {product.details && (
            <Typography variant="body2" color="text.secondary" paragraph>
              {product.details}
            </Typography>
          )}

          <Box sx={{ mt: 3, p: { xs: 2, sm: 3 }, borderRadius: 3, bgcolor: "#F7F3EC", border: "1px solid #E8E1D7" }}>
            <Typography variant="h6" sx={{ mb: 2, color: "#245B4F", fontWeight: 800 }}>{t("Customize your size")}</Typography>
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <TextField label={t("Width (cm)")} type="number" fullWidth value={width} onChange={(e) => setWidth(e.target.value)} inputProps={{ min: 1 }} />
              </Grid>
              <Grid item xs={6}>
                <TextField label={t("Height (cm)")} type="number" fullWidth value={height} onChange={(e) => setHeight(e.target.value)} inputProps={{ min: 1 }} />
              </Grid>
              {!isMechanismCurtain && (
                <Grid item xs={12}>
                  <TextField select label={t("Pleat frequency")} fullWidth value={pleat} onChange={(e) => setPleat(e.target.value)}>
                    <MenuItem value={1}>{t("1× — Flat")}</MenuItem>
                    <MenuItem value={2}>{t("2× — Standard")}</MenuItem>
                    <MenuItem value={3}>{t("3× — Full")}</MenuItem>
                  </TextField>
                </Grid>
              )}
            </Grid>
            <Box sx={{ mt: 2, p: 2, borderRadius: 2, bgcolor: "#E7F0EB", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 1 }}>
              <Typography variant="body2" color="text.secondary">{t("Estimated custom price")}</Typography>
              <Typography variant="h5" sx={{ fontWeight: 900, color: "#245B4F" }}>₺{customPrice.toFixed(2)}</Typography>
            </Box>
          </Box>

          <Box sx={{ mt: 3, display: "flex", gap: 2, flexWrap: "wrap" }}>
            <Button
              variant="contained"
              size="large"
              onClick={() => add({
                ...product,
                id: `${product.id}-${width}-${height}-${isMechanismCurtain ? 1 : pleat}`,
                productId: product.id,
                width: Number(width),
                height: Number(height),
                pleat: isMechanismCurtain ? 1 : Number(pleat),
                price: customPrice,
                imageUrl: resolveImageUrl(product.imageUrl),
                img: resolveImageUrl(product.imageUrl),
              })}
            >
              {t("Add to cart")}
            </Button>
            <Button
              variant="outlined"
              size="large"
              component={Link}
              to="/"
            >
              {t("Back to Home")}
            </Button>
          </Box>

          <Divider sx={{ my: 3 }} />

          <Typography variant="h5" gutterBottom>
            {t("Reviews")}
          </Typography>

          {reviewError && <Alert severity="error" sx={{ mb: 2 }}>{String(reviewError)}</Alert>}

          {user ? (
            <Box sx={{ mb: 3, display: "flex", flexDirection: "column", gap: 1 }}>
              <Typography variant="subtitle1">{t("Leave a review")}</Typography>
              <Rating
                value={ratingValue}
                onChange={(e, v) => setRatingValue(v || 1)}
              />
              <TextField
                label={t("Comment")}
                multiline
                minRows={2}
                value={comment}
                onChange={(e) => setComment(e.target.value)}
              />
              <Button
                variant="contained"
                disabled={reviewLoading}
                onClick={async () => {
                  setReviewError("");
                  try {
                    await addReviewForProduct(id, { rating: ratingValue, comment });
                    setComment("");
                    const data = await getReviewsForProduct(id);
                    setReviews(data || []);
                  } catch (e) {
                    setReviewError(getErrorMessage(e, "Failed to submit review"));
                  }
                }}
              >
                {t("Submit")}
              </Button>
            </Box>
          ) : (
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              {t("Please log in to write a review.")}
            </Typography>
          )}

          {reviewLoading ? (
            <CircularProgress size={24} />
          ) : reviews.length === 0 ? (
            <Typography variant="body2" color="text.secondary">
              {t("No reviews yet.")}
            </Typography>
          ) : (
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {reviews.map((r) => (
                <Box key={r.id} sx={{ p: 2, borderRadius: 2, boxShadow: 1 }}>
                  <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 1 }}>
                    <Typography variant="subtitle1">{r.userName || r.userEmail || "User"}</Typography>
                    <Rating value={r.rating} readOnly size="small" />
                  </Box>
                  {r.comment && (
                    <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                      {r.comment}
                    </Typography>
                  )}
                </Box>
              ))}
            </Box>
          )}

          <Divider sx={{ my: 3 }} />
          <Typography variant="h5" gutterBottom>Product questions</Typography>
          {questionError && <Alert severity="error" sx={{ mb: 2 }}>{String(questionError)}</Alert>}
          {user ? (
            <Box sx={{ mb: 3, display: "flex", flexDirection: "column", gap: 1 }}>
              <TextField label="Ask a question about this product" multiline minRows={2} inputProps={{ maxLength: 2000 }} value={questionText} onChange={(e) => setQuestionText(e.target.value)} />
              <Button variant="contained" disabled={questionBusy || !questionText.trim()} onClick={async () => {
                setQuestionBusy(true); setQuestionError("");
                try {
                  await askProductQuestion(id, questionText);
                  setQuestionText("");
                  setQuestions(await getProductQuestions(id));
                } catch (e) { setQuestionError(getErrorMessage(e, "Could not send your question")); }
                finally { setQuestionBusy(false); }
              }}>Send question</Button>
            </Box>
          ) : <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>Log in to ask a question about this product.</Typography>}
          {questions.length === 0 ? <Typography variant="body2" color="text.secondary">No questions yet.</Typography> : (
            <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
              {questions.map((q) => <Paper key={q.id} variant="outlined" sx={{ p: 2, borderRadius: 2 }}>
                <Typography variant="subtitle2">{q.userName || q.userEmail || "Customer"} · {new Date(q.createdAt).toLocaleDateString()}</Typography>
                <Typography sx={{ mt: 1 }}>{q.question}</Typography>
                {q.answer && <Box sx={{ mt: 1.5, pl: 1.5, borderLeft: "3px solid #245B4F" }}><Typography variant="caption" color="primary">Erol Curtain response</Typography><Typography>{q.answer}</Typography></Box>}
              </Paper>)}
            </Box>
          )}
        </Grid>
      </Grid>
    </Container>
  );
}
