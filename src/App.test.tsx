import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';
import { describe, it, expect } from 'vitest';

describe('App Component', () => {
  it('renders the initial UI', () => {
    render(<App />);
    expect(screen.getByText(/Get started/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /count is 0/i })).toBeInTheDocument();
  });

  it('increments count when the button is clicked', () => {
    render(<App />);
    const button = screen.getByRole('button', { name: /count is 0/i });
    
    fireEvent.click(button);
    expect(screen.getByRole('button', { name: /count is 1/i })).toBeInTheDocument();
    
    fireEvent.click(button);
    expect(screen.getByRole('button', { name: /count is 2/i })).toBeInTheDocument();
  });
});
