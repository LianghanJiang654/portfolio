import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { describe, test, expect, vi, beforeEach } from "vitest";
import Contact from "../Contact";

const renderContact = () =>
  render(
    <MemoryRouter initialEntries={["/contact"]}>
      <Routes>
        <Route path="/contact" element={<Contact />} />
        <Route path="/" element={<div>Home Page</div>} />
      </Routes>
    </MemoryRouter>
  );

describe("Contact page", () => {
  beforeEach(() => {
    vi.spyOn(window, "alert").mockImplementation(() => {});
  });

  test("renders all form fields", () => {
    renderContact();
    expect(screen.getByPlaceholderText("First Name")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Last Name")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Phone Number")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Email Address")).toBeInTheDocument();
    expect(screen.getByPlaceholderText("Message")).toBeInTheDocument();
  });

  test("lets the user type into the form fields", async () => {
    renderContact();
    const user = userEvent.setup();
    const firstName = screen.getByPlaceholderText("First Name");
    await user.type(firstName, "Lianghan");
    expect(firstName).toHaveValue("Lianghan");
  });

  test("submitting the form shows an alert and navigates home", async () => {
    renderContact();
    const user = userEvent.setup();
    await user.type(screen.getByPlaceholderText("First Name"), "Lianghan");
    await user.type(screen.getByPlaceholderText("Email Address"), "test@example.com");
    await user.click(screen.getByRole("button", { name: /Send Message/i }));

    expect(window.alert).toHaveBeenCalledWith("Message Submitted!");
    expect(await screen.findByText("Home Page")).toBeInTheDocument();
  });
});
