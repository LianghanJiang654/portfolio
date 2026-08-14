import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { describe, test, expect } from "vitest";
import Home from "../Home";

describe("Home page", () => {
  test("renders the welcome heading", () => {
    render(
      <BrowserRouter>
        <Home />
      </BrowserRouter>
    );
    expect(screen.getByRole("heading", { name: /Welcome to My Portfolio/i })).toBeInTheDocument();
  });

  test("renders a Learn More button linking to /about", () => {
    render(
      <BrowserRouter>
        <Home />
      </BrowserRouter>
    );
    const link = screen.getByRole("link", { name: /Learn More/i });
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "/about");
  });
});
