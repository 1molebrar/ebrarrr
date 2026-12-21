import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#245B4F",
      dark: "#183F37",
      light: "#E7F0EB",
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#C97850",
      dark: "#A85D3A",
      light: "#F8E9DF",
      contrastText: "#ffffff",
    },
    background: {
      default: "#F7F3EC",
      paper: "#FFFEFB",
    },
    text: {
      primary: "#253A34",
      secondary: "#6D7770",
    },
    divider: "#E8E1D7",
  },
  typography: {
    fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    h1: { fontWeight: 750, letterSpacing: "-0.035em", color: "#253A34" },
    h2: { fontWeight: 750, letterSpacing: "-0.03em", color: "#253A34" },
    h3: { fontWeight: 700, letterSpacing: "-0.025em", color: "#253A34" },
    h4: { fontWeight: 700, letterSpacing: "-0.02em", color: "#253A34" },
    button: { textTransform: "none", fontWeight: 600, letterSpacing: "0.01em" },
  },
  shape: { 
    borderRadius: 10,
  },
  components: {
    MuiButton: {
      defaultProps: { 
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          padding: "8px 18px",
          transition: "all 0.2s ease-in-out",
          "&:hover": {
            transform: "translateY(-1px)",
          },
        },
        containedPrimary: {
          boxShadow: "0 2px 8px rgba(16, 185, 129, 0.25)",
          "&:hover": {
            boxShadow: "0 4px 14px rgba(16, 185, 129, 0.35)",
          },
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          border: "1px solid #E8E1D7",
          boxShadow: "0 12px 34px rgba(49, 57, 48, 0.07)",
          backgroundImage: "none",
        },
      },
    },
    MuiAppBar: {
      defaultProps: { 
        elevation: 0,
      },
      styleOverrides: {
        root: {
          borderBottom: "1px solid rgba(36, 91, 79, .12)",
          backgroundColor: "rgba(255, 254, 251, .94)",
          color: "#253A34",
          backdropFilter: "blur(14px)",
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            backgroundColor: "#ffffff",
            "& fieldset": {
              borderColor: "#DED7CD",
            },
            "&:hover fieldset": {
              borderColor: "#C97850",
            },
            "&.Mui-focused fieldset": {
              borderColor: "#245B4F",
              borderWidth: "1.5px",
            },
          },
        },
      },
    },
  },
});

export default theme;
