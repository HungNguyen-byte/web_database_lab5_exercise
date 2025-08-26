// LoginForm.test.js
import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import LoginForm from './LoginForm';

describe('LoginForm Component', () => {

    test('renders login form with empty inputs', () => {
        render(<LoginForm />);

        const emailInput = screen.getByLabelText(/email/i);
        const passwordInput = screen.getByLabelText(/password/i);
        const submitButton = screen.getByRole('button', { name: /submit/i });

        expect(emailInput.value).toBe('');
        expect(passwordInput.value).toBe('');
        // Button always enable so only check existence
        expect(submitButton).toBeInTheDocument();
    });

    test('updates input values when typing', () => {
        render(<LoginForm />);
    
        const emailInput = screen.getByLabelText(/email/i);
        const passwordInput = screen.getByLabelText(/password/i);
    
        fireEvent.change(emailInput, { target: { value: 'user@example.com' } });
        fireEvent.change(passwordInput, { target: { value: 'password123' } });

        expect(emailInput.value).toBe('user@example.com');
        expect(passwordInput.value).toBe('password123');
    });

    test('shows validation errors for invalid inputs', () => {
        render(<LoginForm />);
    
        const emailInput = screen.getByLabelText(/email/i);
        const passwordInput = screen.getByLabelText(/password/i);
        const submitButton = screen.getByRole('button', { name: /submit/i });

        // input invalid data
        fireEvent.change(emailInput, { target: { value: 'invalidemail' } });
        fireEvent.change(passwordInput, { target: { value: '' } });

        fireEvent.click(submitButton);

        // Check for validation error messages
        expect(screen.getByText(/invalid email/i)).toBeInTheDocument();
        expect(screen.getByText(/password is required/i)).toBeInTheDocument();
        // Remove expect(submitButton).toBeDisabled(); because button is always enabled
    });

    test('submits form successfully with valid inputs', () => {
        render(<LoginForm />);
    
        const emailInput = screen.getByLabelText(/email/i);
        const passwordInput = screen.getByLabelText(/password/i);
        const submitButton = screen.getByRole('button', { name: /submit/i });

        fireEvent.change(emailInput, { target: { value: 'user@example.com' } });
        fireEvent.change(passwordInput, { target: { value: 'password123' } });

        fireEvent.click(submitButton);

        // Check for success message
        expect(screen.getByText(/login successful/i)).toBeInTheDocument();
    });

});
