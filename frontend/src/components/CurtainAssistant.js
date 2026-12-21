import React, { useEffect, useRef, useState } from "react";
import {
  Avatar,
  Box,
  Drawer,
  IconButton,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import SendRoundedIcon from "@mui/icons-material/SendRounded";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome";
import { useLanguage } from "../context/LanguageContext";
import { askCurtainAssistant } from "../services/chatService";

export default function CurtainAssistant() {
  const { language } = useLanguage();
  const tr = language === "tr";
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [messages, setMessages] = useState([{ role: "assistant", text: tr ? "Merhaba! Odanız ve pencereniz için perde seçmenize yardımcı olabilirim. Nasıl bir alan için perde arıyorsunuz?" : "Hello! I can help you choose curtains for your room and windows. What kind of space are you shopping for?" }]);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading, open]);

  const send = async (event) => {
    event.preventDefault();
    const text = input.trim();
    if (!text || loading) return;
    const updated = [...messages, { role: "user", text }];
    setMessages(updated);
    setInput("");
    setError("");
    setLoading(true);
    try {
      // The greeting is only UI chrome; Gemini conversations should begin with a user turn.
      const context = updated.filter((message, index) => !(index === 0 && message.role === "assistant")).slice(-10);
      const reply = await askCurtainAssistant(context);
      setMessages((current) => [...current, { role: "assistant", text: reply }]);
    } catch (err) {
      const message = err.response?.data?.message || err.response?.data?.error || err.message;
      setError(message || (tr ? "Şu anda yanıt veremiyorum. Lütfen tekrar deneyin." : "I can't respond right now. Please try again."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Box
        component="button"
        aria-label={tr ? "Perde danışmanını aç" : "Open curtain assistant"}
        onClick={() => setOpen(true)}
        sx={{ position: "fixed", right: { xs: 10, sm: 22 }, bottom: { xs: 6, sm: 14 }, zIndex: 1200, width: { xs: 78, sm: 106 }, p: 0, border: 0, bgcolor: "transparent", lineHeight: 0, cursor: "pointer", WebkitTapHighlightColor: "transparent", transition: "transform .2s ease, filter .2s ease", filter: "drop-shadow(0 6px 8px rgba(55, 43, 29, .16))", "&:hover": { transform: "translateY(-3px)", filter: "drop-shadow(0 9px 10px rgba(55, 43, 29, .2))" }, "&:focus-visible": { outline: "3px solid #C97850", outlineOffset: 3, borderRadius: 2 } }}
      >
        <Box component="img" src={`${process.env.PUBLIC_URL}/curtain-helper.png`} alt="" aria-hidden="true" sx={{ display: "block", width: "100%", height: "auto", objectFit: "contain" }} />
      </Box>
      <Drawer anchor="right" open={open} onClose={() => setOpen(false)} PaperProps={{ sx: { width: { xs: "100%", sm: 390 }, display: "flex", bgcolor: "#f8f7f2" } }}>
        <Box sx={{ p: 2.25, bgcolor: "#205b4f", color: "white", display: "flex", alignItems: "center", gap: 1.5 }}>
          <Avatar sx={{ bgcolor: "rgba(255,255,255,.16)" }}><AutoAwesomeIcon /></Avatar>
          <Box sx={{ flex: 1 }}>
            <Typography fontWeight={700}>{tr ? "Perde danışmanı" : "Curtain advisor"}</Typography>
            <Typography variant="caption" sx={{ opacity: .82 }}>{tr ? "Odanıza uygun modeli birlikte bulalım" : "Let's find the right style for your room"}</Typography>
          </Box>
          <IconButton aria-label={tr ? "Kapat" : "Close"} onClick={() => setOpen(false)} sx={{ color: "white" }}><CloseIcon /></IconButton>
        </Box>
        <Box sx={{ flex: 1, overflowY: "auto", p: 2, display: "flex", flexDirection: "column", gap: 1.25 }}>
          {messages.map((message, index) => (
            <Paper key={`${index}-${message.role}`} elevation={0} sx={{ alignSelf: message.role === "user" ? "flex-end" : "flex-start", maxWidth: "88%", p: 1.4, borderRadius: 3, bgcolor: message.role === "user" ? "#205b4f" : "white", color: message.role === "user" ? "white" : "#253b36", whiteSpace: "pre-wrap" }}>
              <Typography variant="body2">{message.text}</Typography>
            </Paper>
          ))}
          {loading && <Typography variant="caption" color="text.secondary">{tr ? "Düşünüyorum…" : "Thinking…"}</Typography>}
          {error && <Typography role="alert" variant="caption" color="error">{error}</Typography>}
          <div ref={bottomRef} />
        </Box>
        <Box component="form" onSubmit={send} sx={{ p: 1.5, bgcolor: "white", borderTop: "1px solid #e6e4dc", display: "flex", gap: 1, alignItems: "center" }}>
          <TextField
            fullWidth size="small" value={input} onChange={(event) => setInput(event.target.value)}
            placeholder={tr ? "Perdeyle ilgili sorunuzu yazın…" : "Ask about curtains…"}
            inputProps={{ maxLength: 1200 }} disabled={loading}
          />
          <IconButton type="submit" color="primary" disabled={!input.trim() || loading} aria-label={tr ? "Gönder" : "Send"}><SendRoundedIcon /></IconButton>
        </Box>
      </Drawer>
    </>
  );
}
