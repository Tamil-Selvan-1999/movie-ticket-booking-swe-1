import React from 'react';
import { Box, Container, Typography } from '@mui/material';

const Footer = () => (
  <Box component="footer" py={4} mt={6} bgcolor="#f7f7f7">
    <Container>
      <Typography variant="body2" color="textSecondary" align="center">
        © {new Date().getFullYear()} MovieTix
      </Typography>
    </Container>
  </Box>
);

export default Footer;
