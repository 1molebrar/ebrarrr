import React, { createContext, useState, useContext } from 'react';
import { Drawer, Box, Typography, IconButton, Divider, Container } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { useLanguage } from "./LanguageContext";

const AboutContext = createContext();

export const AboutProvider = ({ children }) => {
  const [aboutOpen, setAboutOpen] = useState(false);
  const { t } = useLanguage();
  const publicPath = process.env.PUBLIC_URL;

  return (
    <AboutContext.Provider value={{ openAbout: () => setAboutOpen(true) }}>
      {children}
      <Drawer 
        anchor="right" 
        open={aboutOpen} 
        onClose={() => setAboutOpen(false)} 
        PaperProps={{ sx: { width: { xs: '100%', md: '550px' } } }}
      >
        <Box sx={{ p: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between', bgcolor: '#1b4d3e', color: '#fff' }}>
          <Typography variant="h6" sx={{ fontWeight: 800 }}>{t("ABOUT EROL CURTAIN")}</Typography>
          <IconButton onClick={() => setAboutOpen(false)} sx={{ color: '#fff' }}><CloseIcon /></IconButton>
        </Box>
        <Box sx={{ height: '280px', backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${publicPath}/aaa.jpg)`, backgroundSize: 'cover', backgroundPosition: 'center' }} />
        <Container sx={{ py: 6 }}>
          <Typography variant="h4" sx={{ fontWeight: 800, color: '#1b4d3e', mb: 3, fontFamily: "'Playfair Display', serif" }}>{t("Architectural Excellence")}</Typography>
          <Typography variant="body1" sx={{ color: '#555', lineHeight: 2, fontSize: '1.1rem' }}>
            {t("Designing curtains in harmony with architecture ensures they reflect the building's aesthetic soul. We balance light and privacy to bring elegance to your home.")}
          </Typography>
          <Divider sx={{ my: 4 }} />
          <Typography variant="h4" sx={{ fontWeight: 800, color: '#1b4d3e', mb: 3, fontFamily: "'Playfair Display', serif" }}>{t("Realize Your Dreams")}</Typography>
          <Typography variant="body1" sx={{ color: '#555', lineHeight: 2, fontSize: '1.1rem' }}>
            {t("From high-ceiling drapes to warm-toned fabrics, we tailor every stitch to realize your vision and enhance your daily happiness.")}
          </Typography>
          <Box component="img" src={`${publicPath}/bbb.jpg`} sx={{ width: '100%', borderRadius: '15px', mt: 4, boxShadow: 5 }} />
        </Container>
      </Drawer>
    </AboutContext.Provider>
  );
};

export const useAbout = () => useContext(AboutContext);
