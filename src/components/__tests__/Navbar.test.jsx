import { render, screen } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import { describe, test, expect } from "vitest";
import Navbar from "../Navbar";

const renderNavbar = () =>
  render(
    <BrowserRouter>
      <Navbar />
    </BrowserRouter>
  );

describe("Navbar", () => {
  test("renders the brand initials", () => {
    renderNavbar();
    expect(screen.getByText("JW")).toBeInTheDocument();
  });

  test("renders a link to every page", () => {
    renderNavbar();
    const expectedLinks = ["Home", "About", "Projects", "Education", "Services", "Contact"];
    expectedLinks.forEach((label) => {
      expect(screen.getByRole("link", { name: label })).toBeInTheDocument();
    });
  });

  test("Home link points to the root path", () => {
    renderNavbar();
    expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute("href", "/");
  });

  test("Contact link points to /contact", () => {
    renderNavbar();
    expect(screen.getByRole("link", { name: "Contact" })).toHaveAttribute("href", "/contact");
  });
});
