import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import {
  Container,
  Typography,
  TextField,
  Button,
  Box,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Paper,
  Grid,
} from '@mui/material';
import { createMovie } from '../../redux/actions/movieActions';

const MovieCreatePage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    duration: 120,
    genre: 'Action',
    language: 'English',
    releaseDate: '',
    poster: '',
    director: '',
    cast: '',
    rating: 0,
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Convert cast string to array
    const movieData = {
      ...formData,
      cast: formData.cast.split(',').map((item) => item.trim()),
    };
    dispatch(createMovie(movieData, navigate));
  };

  return (
    <Container maxWidth='md'>
      <Paper elevation={3} sx={{ p: 4, mt: 4 }}>
        <Typography variant='h4' component='h1' gutterBottom>
          Add New Movie
        </Typography>
        <Box component='form' onSubmit={handleSubmit} sx={{ mt: 3 }}>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <TextField
                required
                fullWidth
                label='Title'
                name='title'
                value={formData.title}
                onChange={handleChange}
                margin='normal'
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                required
                fullWidth
                label='Director'
                name='director'
                value={formData.director}
                onChange={handleChange}
                margin='normal'
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                required
                fullWidth
                multiline
                rows={4}
                label='Description'
                name='description'
                value={formData.description}
                onChange={handleChange}
                margin='normal'
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                required
                fullWidth
                type='number'
                label='Duration (minutes)'
                name='duration'
                value={formData.duration}
                onChange={handleChange}
                margin='normal'
                inputProps={{ min: 1 }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth margin='normal'>
                <InputLabel>Genre</InputLabel>
                <Select
                  name='genre'
                  value={formData.genre}
                  onChange={handleChange}
                  required
                >
                  {['Action', 'Comedy', 'Drama', 'Horror', 'Sci-Fi', 'Thriller'].map((genre) => (
                    <MenuItem key={genre} value={genre}>
                      {genre}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <FormControl fullWidth margin='normal'>
                <InputLabel>Language</InputLabel>
                <Select
                  name='language'
                  value={formData.language}
                  onChange={handleChange}
                  required
                >
                  {['English', 'Hindi', 'Tamil', 'Telugu', 'Malayalam', 'Kannada'].map((lang) => (
                    <MenuItem key={lang} value={lang}>
                      {lang}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                required
                fullWidth
                type='date'
                label='Release Date'
                name='releaseDate'
                value={formData.releaseDate}
                onChange={handleChange}
                margin='normal'
                InputLabelProps={{
                  shrink: true,
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label='Cast (comma separated)'
                name='cast'
                value={formData.cast}
                onChange={handleChange}
                margin='normal'
                helperText='Separate multiple names with commas'
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                type='number'
                label='Rating (0-10)'
                name='rating'
                value={formData.rating}
                onChange={handleChange}
                margin='normal'
                inputProps={{ min: 0, max: 10, step: 0.1 }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label='Poster URL'
                name='poster'
                value={formData.poster}
                onChange={handleChange}
                margin='normal'
                helperText='Enter URL of the movie poster'
              />
            </Grid>
            <Grid item xs={12}>
              <Box sx={{ display: 'flex', justifyContent: 'flex-end', gap: 2, mt: 3 }}>
                <Button
                  variant='outlined'
                  color='primary'
                  onClick={() => navigate('/admin/movies')}
                >
                  Cancel
                </Button>
                <Button type='submit' variant='contained' color='primary'>
                  Create Movie
                </Button>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Paper>
    </Container>
  );
};

export default MovieCreatePage;
