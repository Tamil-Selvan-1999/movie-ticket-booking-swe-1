import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: [true, 'Booking must belong to a user'],
    },
    movie: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Movie',
      required: [true, 'Booking must be for a movie'],
    },
    showTime: {
      type: String,
      required: [true, 'Please select a show time'],
    },
    seats: {
      type: Number,
      required: [true, 'Please specify number of seats'],
      min: [1, 'At least one seat must be booked'],
    },
    totalPrice: {
      type: Number,
      required: [true, 'Total price must be calculated'],
    },
    bookingDate: {
      type: Date,
      default: Date.now,
    },
    status: {
      type: String,
      enum: ['confirmed', 'cancelled', 'completed'],
      default: 'confirmed',
    },
    paymentStatus: {
      type: String,
      enum: ['pending', 'completed', 'failed', 'refunded'],
      default: 'pending',
    },
  },
  { timestamps: true }
);

// Add index for better query performance
bookingSchema.index({ user: 1 });
bookingSchema.index({ movie: 1 });
bookingSchema.index({ status: 1 });

const Booking = mongoose.model('Booking', bookingSchema);
export default Booking;
