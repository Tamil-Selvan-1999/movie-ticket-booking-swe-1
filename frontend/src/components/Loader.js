import React from 'react';
import { Box, CircularProgress } from '@mui/material';

const Loader = () => (
  <Box display="flex" alignItems="center" justifyContent="center" py={4}>
    <CircularProgress />
  </Box>
);

export default Loader;
