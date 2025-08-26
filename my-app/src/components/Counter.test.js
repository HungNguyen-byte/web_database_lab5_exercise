import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import Counter from "./Counter";

test("renders initial counter value", () => {
    render(<Counter />);
    expect(screen.getByText(/Counter: 0/i)).toBeInTheDocument();
});

test("increments counter when Increment button is clicked", () => {
    render(<Counter />);
    const incButton = screen.getByRole("button", { name: /Increment/i });
    fireEvent.click(incButton);
    expect(screen.getByText(/Counter: 1/i)).toBeInTheDocument();
});

test("decrements counter when Decrement button is clicked", () => {
    render(<Counter />);
    const decButton = screen.getByRole("button", { name: /Decrement/i });
    fireEvent.click(decButton);
    expect(screen.getByText(/Counter: -1/i)).toBeInTheDocument();
});

test("resets counter when Reset button is clicked", () => {
    render(<Counter />);
    const incButton = screen.getByRole("button", { name: /Increment/i });
    fireEvent.click(incButton); // increase 1
    expect(screen.getByText(/Counter: 1/i)).toBeInTheDocument();

    const resetButton = screen.getByRole("button", { name: /Reset/i });
    fireEvent.click(resetButton);
    expect(screen.getByText(/Counter: 0/i)).toBeInTheDocument();
});
