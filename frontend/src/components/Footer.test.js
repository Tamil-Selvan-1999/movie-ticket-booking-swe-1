import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Footer from './Footer';

describe('Footer Component', () => {
  it('renders the footer with current year', () => {
    const currentYear = new Date().getFullYear();
    
    render(<Footer />);
    
    // Check if footer is rendered with correct year
    const footerText = screen.getByText(`© ${currentYear} MovieTix`);
    expect(footerText).toBeInTheDocument();
    
    // Check if it has the correct styling
    const footer = screen.getByRole('contentinfo');
    expect(footer).toHaveStyle('background-color: #f7f7f7');
    expect(footer).toHaveStyle('padding: 32px 0');
    expect(footer).toHaveStyle('margin-top: 48px');
  });
  
  it('has centered text', () => {
    render(<Footer />);
    
    const typography = screen.getByText(/© \d{4} MovieTix/).closest('p');
    expect(typography).toHaveStyle('text-align: center');
  });
});
