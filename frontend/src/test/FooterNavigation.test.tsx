import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { Footer } from "../components/Footer";

describe("Footer Navigation Links", () => {
  it("renders all 12 category links and 5 platform/legal links as clickable routes to their respective pages", () => {
    render(
      <MemoryRouter>
        <Footer />
      </MemoryRouter>
    );

    const expectedRoutes: Array<[RegExp, string]> = [
      [/^Legal Services$/i, "/categories?category=legal-services"],
      [/^Business Advisory$/i, "/categories?category=business-advisory"],
      [/^Financial Advisory$/i, "/categories?category=financial-advisory"],
      [/^Web3 & Blockchain Developers$/i, "/categories?category=web3-blockchain-developers"],
      [/^IT Consultancy$/i, "/categories?category=it-consultancy"],
      [/^Web & Mobile Development$/i, "/categories?category=web-mobile-development"],
      [/^AI & Automation$/i, "/categories?category=ai-automation"],
      [/^Digital Marketing$/i, "/categories?category=digital-marketing"],
      [/^Design & Creative Services$/i, "/categories?category=design-creative-services"],
      [/^Accounting & Taxation$/i, "/categories?category=accounting-taxation"],
      [/^HR & Recruitment$/i, "/categories?category=hr-recruitment"],
      [/^Real Estate & Business Projects$/i, "/categories?category=real-estate-business-projects"],
      [/^How It Works$/i, "/how-it-works"],
      [/^About QubeLancer$/i, "/about"],
      [/^Trust & Security$/i, "/trust-security"],
      [/^Terms of Service$/i, "/terms"],
      [/^Privacy Policy$/i, "/privacy"],
    ];

    for (const [labelRegex, expectedHref] of expectedRoutes) {
      const link = screen.getByRole("link", { name: labelRegex });
      expect(link).toHaveAttribute("href", expectedHref);
    }
  });
});
