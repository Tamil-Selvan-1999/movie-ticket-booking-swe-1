import mongoose from 'mongoose';

const movieSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please provide a movie title'],
      trim: true,
    },
    description: {
      type: String,
      required: [true, 'Please provide a movie description'],
    },
    duration: {
      // in minutes
      type: Number,
      required: [true, 'Please provide movie duration'],
    },
    genre: {
      type: [String],
      required: [true, 'Please provide at least one genre'],
    },
    releaseDate: {
      type: Date,
      required: [true, 'Please provide release date'],
    },
    director: {
      type: String,
      required: [true, 'Please provide director name'],
    },
    cast: [
      {
        name: {
          type: String,
          required: true,
        },
        role: {
          type: String,
          required: true,
        },
      },
    ],
    poster: {
      type: String,
      required: [true, 'Please provide a poster URL'],
    },
    price: {
      type: Number,
      required: [true, 'Please provide ticket price'],
      min: [0, 'Price cannot be negative'],
    },
    showTimes: [
      {
        time: {
          type: String,
          required: true,
        },
        totalSeats: {
          type: Number,
          required: true,
          min: [1, 'Total seats must be at least 1'],
        },
        availableSeats: {
          type: Number,
          required: true,
          min: [0, 'Available seats cannot be negative'],
        },
      },
    ],
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

const Movie = mongoose.model('Movie', movieSchema);
export default Movie;
