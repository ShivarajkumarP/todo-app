import React from "react";
import { render, fireEvent, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import TodoApp from "../TodoApp";

describe("TodoApp Component", () => {
    test("adds and deletes todo items", () => {
        const { container } = render(<TodoApp />);

        // Snapshot BEFORE interactions (initial UI)
        expect(container).toMatchSnapshot();

        const input = screen.getByRole("textbox");
        const addButton = screen.getByRole("button", { name: /add todo/i });

        // Add a todo
        fireEvent.change(input, { target: { value: "Test Task" } });
        fireEvent.click(addButton);

        // Ensure added
        expect(screen.getByText("Test Task")).toBeInTheDocument();

        // Snapshot AFTER adding a todo
        expect(container).toMatchSnapshot();

        // Delete todo
        const deleteButton = screen.getByRole("button", { name: /delete/i });
        fireEvent.click(deleteButton);

        // Ensure deleted
        expect(screen.queryByText("Test Task")).not.toBeInTheDocument();

        // Final Snapshot AFTER deleting
        expect(container).toMatchSnapshot();
    });
});
