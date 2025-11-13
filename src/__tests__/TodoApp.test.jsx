import React from "react";
import { render, screen, fireEvent } from "@testing-library/react";
import TodoApp from "../TodoApp";

describe("TodoApp Component", () => {
    test("adds and deletes todo items", () => {
        render(<TodoApp />);

        const input = screen.getByRole("textbox");
        const addButton = screen.getByText("Add Todo");

        fireEvent.change(input, { target: { value: "Test Task" } });
        fireEvent.click(addButton);

        expect(screen.getByText("Test Task")).toBeInTheDocument();

        const deleteButton = screen.getByText("Delete");
        fireEvent.click(deleteButton);

        expect(screen.queryByText("Test Task")).not.toBeInTheDocument();
    });
});
