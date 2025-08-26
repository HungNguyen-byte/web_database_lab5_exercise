// App.test.js
import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import App from "./App";

// Suppress React Router future warnings
beforeAll(() => {
    jest.spyOn(console, 'warn').mockImplementation((msg) => {
        if (!msg.includes('React Router Future Flag Warning')) {
            console.warn(msg);
        }
    });
});

test("renders all navigation links", () => {
    render(<App />); // No need for MemoryRouter

    expect(
        screen.getByText(/Exercise 13: Render Props for Data Fetching/i)
    ).toBeInTheDocument();
    expect(
        screen.getByText(/Exercise 14: Complex State Management with useReducer/i)
    ).toBeInTheDocument();
    expect(
        screen.getByText(/Exercise 15: Optimizing a List with React.memo and useCallback/i)
    ).toBeInTheDocument();
    expect(
        screen.getByText(/Exercise 16: Implementing an Error Boundary/i)
    ).toBeInTheDocument();
    expect(
        screen.getByText(/Exercise 17: Modal with Portals/i)
    ).toBeInTheDocument();
    expect(
        screen.getByText(/Exercise 18: Advanced State Management/i)
    ).toBeInTheDocument();
});

test("renders Exercise18 page when navigating by clicking link", () => {
    render(<App />); // render all App

    // Click link Exercise 18
    const ex18Link = screen.getByText(/Exercise 18: Advanced State Management/i);
    fireEvent.click(ex18Link);

    // Test title (h1)
    expect(
        screen.getByRole("heading", { level: 1, name: /Exercise 18: Advanced State Management/i })
    ).toBeInTheDocument();

    // Test Counter component appears
    expect(screen.getByText(/Counter: 0/i)).toBeInTheDocument();

    // Test Increment
    const incButton = screen.getByRole("button", { name: /Increment/i });
    fireEvent.click(incButton);
    expect(screen.getByText(/Counter: 1/i)).toBeInTheDocument();

    // Test Decrement
    const decButton = screen.getByRole("button", { name: /Decrement/i });
    fireEvent.click(decButton);
    expect(screen.getByText(/Counter: 0/i)).toBeInTheDocument();

    // Test Reset
    fireEvent.click(incButton); // increase 1
    const resetButton = screen.getByRole("button", { name: /Reset/i });
    fireEvent.click(resetButton);
    expect(screen.getByText(/Counter: 0/i)).toBeInTheDocument();
});
