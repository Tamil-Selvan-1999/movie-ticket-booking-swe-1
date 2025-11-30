import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import Message from './Message';

describe('Message Component', () => {
  it('renders with default severity (info)', () => {
    const testMessage = 'Test message';
    render(<Message>{testMessage}</Message>);
    
    const messageElement = screen.getByText(testMessage);
    expect(messageElement).toBeInTheDocument();
    expect(messageElement.closest('.MuiAlert-root')).toHaveClass('MuiAlert-standardInfo');
  });

  it('renders with error severity when specified', () => {
    const testMessage = 'Error message';
    render(<Message severity="error">{testMessage}</Message>);
    
    const messageElement = screen.getByText(testMessage);
    expect(messageElement).toBeInTheDocument();
    expect(messageElement.closest('.MuiAlert-root')).toHaveClass('MuiAlert-standardError');
  });

  it('renders with warning severity when specified', () => {
    const testMessage = 'Warning message';
    render(<Message severity="warning">{testMessage}</Message>);
    
    const messageElement = screen.getByText(testMessage);
    expect(messageElement).toBeInTheDocument();
    expect(messageElement.closest('.MuiAlert-root')).toHaveClass('MuiAlert-standardWarning');
  });

  it('renders with success severity when specified', () => {
    const testMessage = 'Success message';
    render(<Message severity="success">{testMessage}</Message>);
    
    const messageElement = screen.getByText(testMessage);
    expect(messageElement).toBeInTheDocument();
    expect(messageElement.closest('.MuiAlert-root')).toHaveClass('MuiAlert-standardSuccess');
  });
});
