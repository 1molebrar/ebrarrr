import React, { createContext, useState, useContext } from 'react';
import { Drawer, Box, Typography, IconButton, Container, Grid, Paper } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import DesignServicesIcon from '@mui/icons-material/DesignServices';
import BuildIcon from '@mui/icons-material/Build';
import CleanHandsIcon from '@mui/icons-material/CleanHands';
import SquareFootIcon from '@mui/icons-material/SquareFoot';
import { useLanguage } from "./LanguageContext";

const ServiceContext = createContext();

export const useService = () => useContext(ServiceContext);

export const ServiceProvider = ({ children }) => {
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();

  const services = [
    {
      title: t("Roller & Zebra Installation"),
      desc: t("Master the art of light control. We provide precision installation for roller and zebra blinds, allowing you to manage natural light while transforming your interior ambiance with stylish shading solutions."),
      icon: <SquareFootIcon sx={{ color: '#1b4d3e' }} />
    },
    {
      title: t("Tailoring & Assembly"),
      desc: t("Excellence in every stitch. Our expert tailoring combines premium fabrics with precise assembly techniques to ensure your custom-made curtains hang perfectly and last for years."),
      icon: <DesignServicesIcon sx={{ color: '#1b4d3e' }} />
    },
    {
      title: t("Curtain Maintenance"),
      desc: t("Preserve the beauty of your fabrics. We offer professional cleaning and maintenance guidance to protect against dust and wear, ensuring your curtains remain vibrant and smooth without fading."),
      icon: <CleanHandsIcon sx={{ color: '#1b4d3e' }} />
    },
    {
      title: t("Expert Repair Services"),
      desc: t("Revive your damaged curtains. Our specialists carefully inspect and repair worn sections, restoring your curtains to their original glory and extending their lifespan."),
      icon: <BuildIcon sx={{ color: '#1b4d3e' }} />
    }
  ];

  return (
    <ServiceContext.Provider value={{ openServices: () => setOpen(true) }}>
      {children}
      <Drawer anchor="right" open={open} onClose={() => setOpen(false)} PaperProps={{ sx: { width: { xs: '100%', md: '600px' } } }}>
        <Box sx={{ p: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between', bgcolor: '#1b4d3e', color: '#fff' }}>
          <Typography variant="h6" sx={{ fontWeight: 800 }}>{t("OUR SERVICES")}</Typography>
          <IconButton onClick={() => setOpen(false)} sx={{ color: '#fff' }}><CloseIcon /></IconButton>
        </Box>

        <Container sx={{ py: 4 }}>
          <Typography variant="h4" sx={{ fontWeight: 800, color: '#1b4d3e', mb: 1, fontFamily: 'serif' }}>
            {t("Bring Your Dreams to Life")}
          </Typography>
          <Typography variant="body1" sx={{ color: '#666', mb: 4 }}>
            {t("With our professional services, we transform your vision into reality.")}
          </Typography>

          <Grid container spacing={3}>
            {services.map((s, i) => (
              <Grid item xs={12} key={i}>
                <Paper variant="outlined" sx={{ p: 3, borderRadius: '12px', borderColor: '#eee', transition: '0.3s', '&:hover': { boxShadow: 4, borderColor: '#1b4d3e' } }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                    {s.icon}
                    <Typography variant="h6" sx={{ ml: 1, fontWeight: 700, color: '#1b4d3e' }}>{s.title}</Typography>
                  </Box>
                  <Typography variant="body2" sx={{ color: '#555', lineHeight: 1.7 }}>{s.desc}</Typography>
                </Paper>
              </Grid>
            ))}
          </Grid>

          <Box sx={{ mt: 6, p: 4, bgcolor: '#f1f8f6', borderRadius: '15px', textAlign: 'center' }}>
            <Typography variant="h5" sx={{ fontWeight: 800, color: '#1b4d3e', mb: 2 }}>
              {t("Break the Ordinary!")}
            </Typography>
            <Typography variant="body2" sx={{ color: '#555', fontStyle: 'italic' }}>
              {t("Stand out with custom curtain designs that add a unique character to your space. Elevate your home or office with vibrant textures and colors tailored to your style.")}
            </Typography>
          </Box>
        </Container>
      </Drawer>
    </ServiceContext.Provider>
  );
};
