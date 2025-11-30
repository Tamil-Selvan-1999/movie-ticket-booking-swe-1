import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Loader from './Loader';

describe('Loader Component', () => {
  it('renders a circular progress indicator', () => {
    render(<Loader />);
    
    // Check if CircularProgress is rendered
    const progress = screen.getByRole('progressbar');
    expect(progress).toBeInTheDocument();
    
    // Check if it's centered in a Box
    const box = screen.getByRole('progressbar').closest('div');
    expect(box).toHaveStyle('display: flex');
    expect(box).toHaveStyle('alignItems: center');
    expect(box).toHaveStyle('justifyContent: center');
  });
});
