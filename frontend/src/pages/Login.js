import React, { useState } from "react";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import Alert from "@mui/material/Alert";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { getErrorMessage } from "../utils/errors";
import { useLanguage } from "../context/LanguageContext";

export default function Login() {
  const { loginWithEmail, registerWithEmail, loginWithGoogle } = useAuth();
  const { t } = useLanguage();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [isRegistering, setIsRegistering] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const doLogin = async () => {
    setError("");
    try {
      await loginWithEmail(email, password);
      navigate("/", { replace: true });
    } catch (e) {
      setError(getErrorMessage(e, "Login failed"));
    }
  };

  const doRegister = async () => {
    setError("");
    if (!firstName.trim() || !lastName.trim()) {
      setError(t("Name and surname are required."));
      return;
    }
    try {
      await registerWithEmail(email.trim(), password, `${firstName.trim()} ${lastName.trim()}`);
      navigate("/", { replace: true });
    } catch (e) {
      setError(getErrorMessage(e, "Registration failed"));
    }
  };

  const doGoogle = async () => {
    setError("");
    try {
      await loginWithGoogle();
      // Keep the customer landing flow consistent across all sign-in methods.
      navigate("/", { replace: true });
    } catch (e) {
      setError(getErrorMessage(e, "Google login failed"));
    }
  };

  return (
    <Container sx={{ py: 4, maxWidth: 520 }}>
      <Typography variant="h4" gutterBottom>
        {t("Login")}
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {String(error)}
        </Alert>
      )}

      <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {isRegistering && (
          <Box sx={{ display: "flex", gap: 2, flexDirection: { xs: "column", sm: "row" } }}>
            <TextField
              label={t("First name")}
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              autoComplete="given-name"
              required
              fullWidth
            />
            <TextField
              label={t("Last name")}
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              autoComplete="family-name"
              required
              fullWidth
            />
          </Box>
        )}
        <TextField
          label={t("Email")}
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
        />
        <TextField
          label={t("Password")}
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
        />

        <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
          <Button variant="contained" onClick={isRegistering ? doRegister : doLogin}>
            {isRegistering ? t("Register") : t("Login")}
          </Button>
          <Button variant="outlined" onClick={() => { setIsRegistering((current) => !current); setError(""); }}>
            {isRegistering ? t("Back to login") : t("Register")}
          </Button>
        </Box>

        <Divider />

        <Button variant="contained" onClick={doGoogle}>
          {t("Continue with Google")}
        </Button>
      </Box>
    </Container>
  );
}
