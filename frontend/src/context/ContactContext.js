import React, { createContext, useState, useContext } from 'react';
import { Drawer, Box, Typography, IconButton, Divider, Container, Stack } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import PhoneIcon from '@mui/icons-material/Phone';
import { useLanguage } from "./LanguageContext";

const ContactContext = createContext();

export const ContactProvider = ({ children }) => {
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();

  return (
    <ContactContext.Provider value={{ openContact: () => setOpen(true) }}>
      {children}
      <Drawer anchor="right" open={open} onClose={() => setOpen(false)} PaperProps={{ sx: { width: { xs: '100%', md: '450px' } } }}>
        <Box sx={{ p: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between', bgcolor: '#1b4d3e', color: '#fff' }}>
          <Typography variant="h6" sx={{ fontWeight: 800 }}>{t("CONTACT US")}</Typography>
          <IconButton onClick={() => setOpen(false)} sx={{ color: '#fff' }}><CloseIcon /></IconButton>
        </Box>

        <Container sx={{ py: 6 }}>
          <Stack spacing={5}>
            {/* LOCATION */}
            <Box>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                <LocationOnIcon sx={{ color: '#1b4d3e', fontSize: '2rem' }} />
                <Typography variant="h5" sx={{ fontWeight: 800, color: '#1b4d3e' }}>{t("LOCATION")}</Typography>
              </Stack>
              <Typography variant="body1" sx={{ color: '#555', lineHeight: 1.8, fontSize: '1.1rem', pl: 6 }}>
                Hürriyet Mahallesi, Güneşli,<br />
                Menderes Caddesi, No: 98 A, Bağcılar / İstanbul
              </Typography>
              <Typography variant="body1" sx={{ color: '#555', lineHeight: 1.8, fontSize: '1.1rem', pl: 6, mt: 2 }}>
                Basak, Yesil Vadi, 1 Metronom AVM, Z17,<br />
                Basaksehir / ISTANBUL
              </Typography>
            </Box>

            <Divider />

            {/* PHONE */}
            <Box>
              <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                <PhoneIcon sx={{ color: '#1b4d3e', fontSize: '2rem' }} />
                <Typography variant="h5" sx={{ fontWeight: 800, color: '#1b4d3e' }}>{t("PHONE")}</Typography>
              </Stack>
              <Typography variant="h5" sx={{ color: '#555', fontWeight: 600, pl: 6 }}>
                +90 543 419 57 39
              </Typography>
            </Box>
          </Stack>

          <Box sx={{ mt: 8, p: 3, bgcolor: '#f1f8f6', borderRadius: '12px', textAlign: 'center' }}>
            <Typography variant="body2" sx={{ color: '#1b4d3e', fontWeight: 600 }}>
              {t("We are open Monday to Saturday: 09:00 - 20:00")}
            </Typography>
          </Box>
        </Container>
      </Drawer>
    </ContactContext.Provider>
  );
};

export const useContact = () => useContext(ContactContext);
