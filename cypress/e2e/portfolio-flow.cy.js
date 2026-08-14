/**
 * Cypress E2E test for the portfolio site — navigation across every page
 * plus the Contact form submission flow.
 * Run with: npx cypress open  (requires `npm run dev` running on :5173)
 */
describe("Portfolio site navigation and contact flow", () => {
  beforeEach(() => {
    cy.visit("/");
  });

  it("loads the Home page with the hero content", () => {
    cy.contains("h1", "Welcome to My Portfolio").should("be.visible");
    cy.contains("Software Engineering Student").should("be.visible");
  });

  it("navigates to every page via the navbar", () => {
    const pages = [
      { link: "About", heading: "About Me" },
      { link: "Projects", heading: "My Projects" },
      { link: "Education", heading: "Education" },
      { link: "Services", heading: "Services" },
      { link: "Contact", heading: "Contact Me" },
    ];

    pages.forEach(({ link, heading }) => {
      cy.get(".navbar").contains(link).click();
      cy.contains("h1", heading).should("be.visible");
    });
  });

  it("follows the Learn More button from Home to About", () => {
    cy.contains("Learn More").click();
    cy.url().should("include", "/about");
    cy.contains("h1", "About Me").should("be.visible");
  });

  it("shows all three project cards on the Projects page", () => {
    cy.visit("/projects");
    cy.contains("Student Management System").should("be.visible");
    cy.contains("Portfolio Website").should("be.visible");
    cy.contains("TaskFlow Backend").should("be.visible");
  });

  it("fills out and submits the contact form", () => {
    cy.visit("/contact");

    cy.on("window:alert", (text) => {
      expect(text).to.equal("Message Submitted!");
    });

    cy.get('input[name="firstName"]').type("Lianghan");
    cy.get('input[name="lastName"]').type("Jiang");
    cy.get('input[name="phone"]').type("6471234567");
    cy.get('input[name="email"]').type("test@example.com");
    cy.get('textarea[name="message"]').type("This is a test message from Cypress.");
    cy.contains("button", "Send Message").click();

    // handleSubmit navigates back to "/"
    cy.contains("h1", "Welcome to My Portfolio").should("be.visible");
  });
});
