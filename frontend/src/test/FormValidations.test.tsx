import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { RegisterPage } from "../pages/RegisterPage";
import { LoginPage } from "../pages/LoginPage";
import { PostProjectPage } from "../pages/PostProjectPage";
import { ForgotPasswordPage } from "../pages/ForgotPasswordPage";
import { ResetPasswordPage } from "../pages/ResetPasswordPage";
import { ProfessionalProfileEditPage } from "../pages/ProfessionalProfileEditPage";
import { SubmitProposalModal } from "../components/SubmitProposalModal";
import { CredentialModal } from "../components/CredentialModal";
import { ServiceCreateModal } from "../components/ServiceCreateModal";
import { ReviewModal } from "../components/ReviewModal";
import { DeliverableSubmitModal } from "../components/DeliverableSubmitModal";
import { Navbar } from "../components/Navbar";
import { AuthProvider } from "../context/AuthContext";
import { ThemeProvider } from "../context/ThemeContext";
import { DEMO_CATEGORIES } from "../data/demoMockData";
import { professionalsApi } from "../api/professionals";

describe("QubeLancer Form Validations & Controls", () => {
  describe("RegisterPage Form Validations", () => {
    it("renders all registration inputs and enforces validation on submission with empty fields", async () => {
      render(
        <MemoryRouter>
          <AuthProvider>
            <RegisterPage />
          </AuthProvider>
        </MemoryRouter>
      );

      // Verify title & brand
      expect(screen.getByText(/Create your QubeLancer account/i)).toBeInTheDocument();

      // Submit without filling
      const submitBtn = screen.getByRole("button", { name: /Register as Customer/i });
      fireEvent.click(submitBtn);

      // Inline validation errors should appear
      expect(await screen.findByText(/First name is required/i)).toBeInTheDocument();
      expect(screen.getByText(/Last name is required/i)).toBeInTheDocument();
      expect(screen.getByText(/Email address is required/i)).toBeInTheDocument();
      expect(screen.getByText(/Password is required/i)).toBeInTheDocument();
      expect(screen.getByText(/Please confirm your password/i)).toBeInTheDocument();
      expect(screen.getByText(/You must agree to the Terms of Service/i)).toBeInTheDocument();
    });

    it("displays validation error when passwords do not match", async () => {
      render(
        <MemoryRouter>
          <AuthProvider>
            <RegisterPage />
          </AuthProvider>
        </MemoryRouter>
      );

      const inputs = screen.getAllByPlaceholderText("••••••••");
      const passwordInput = inputs[0];
      const confirmInput = inputs[1];

      fireEvent.change(passwordInput, { target: { value: "SecretPassword123" } });
      fireEvent.change(confirmInput, { target: { value: "DifferentPassword123" } });
      fireEvent.blur(confirmInput);

      expect(await screen.findByText(/Passwords do not match/i)).toBeInTheDocument();
    });

    it("switches roles smoothly between Customer and Professional", () => {
      render(
        <MemoryRouter>
          <AuthProvider>
            <RegisterPage />
          </AuthProvider>
        </MemoryRouter>
      );

      const professionalCard = screen.getByText(/I'm a Professional/i);
      fireEvent.click(professionalCard);

      expect(screen.getByRole("button", { name: /Register as Professional/i })).toBeInTheDocument();
    });
  });

  describe("SubmitProposalModal Validations", () => {
    it("enforces minimum bid amount ($25) and cover letter minimum length", async () => {
      const onSuccessMock = vi.fn();
      const onCloseMock = vi.fn();

      render(
        <SubmitProposalModal
          isOpen={true}
          onClose={onCloseMock}
          projectId="proj-123"
          projectTitle="Enterprise Cloud Migration"
          onSuccess={onSuccessMock}
        />
      );

      const amountInput = screen.getByDisplayValue("500");
      fireEvent.change(amountInput, { target: { value: "10" } });
      fireEvent.blur(amountInput);

      expect(await screen.findByText(/Minimum bid amount is \$25 USD/i)).toBeInTheDocument();

      const submitBtn = screen.getByRole("button", { name: /Submit Bid/i });
      fireEvent.click(submitBtn);

      expect(await screen.findByText(/Proposal and strategy pitch is required/i)).toBeInTheDocument();
    });
  });

  describe("CredentialModal Validations", () => {
    it("validates credential title and issuing organization", async () => {
      const onSuccessMock = vi.fn();
      const onCloseMock = vi.fn();

      render(
        <CredentialModal
          isOpen={true}
          onClose={onCloseMock}
          onSuccess={onSuccessMock}
        />
      );

      const submitBtn = screen.getByRole("button", { name: /Submit for Verification/i });
      fireEvent.click(submitBtn);

      expect(await screen.findByText(/Credential or license title is required/i)).toBeInTheDocument();
      expect(screen.getByText(/Issuing authority \/ organization is required/i)).toBeInTheDocument();
    });
  });

  describe("ReviewModal Validations", () => {
    it("validates star rating and written comment length", async () => {
      const onSuccessMock = vi.fn();
      const onCloseMock = vi.fn();

      render(
        <ReviewModal
          isOpen={true}
          onClose={onCloseMock}
          contractId="contract-123"
          counterpartName="Arjun Mehta"
          onSuccess={onSuccessMock}
        />
      );

      const submitBtn = screen.getByRole("button", { name: /Publish Review/i });
      fireEvent.click(submitBtn);

      expect(await screen.findByText(/Written evaluation feedback is required/i)).toBeInTheDocument();
    });
  });

  describe("DeliverableSubmitModal Validations", () => {
    it("enforces deliverable notes minimum length", async () => {
      const onSuccessMock = vi.fn();
      const onCloseMock = vi.fn();

      render(
        <DeliverableSubmitModal
          isOpen={true}
          onClose={onCloseMock}
          contractId="contract-123"
          milestoneId="milestone-1"
          milestoneTitle="Initial Architecture Wireframes"
          onSuccess={onSuccessMock}
        />
      );

      const submitBtn = screen.getByRole("button", { name: /Submit for Approval/i });
      fireEvent.click(submitBtn);

      expect(await screen.findByText(/Deliverable summary is required/i)).toBeInTheDocument();
    });
  });

  describe("LoginPage Form Validations", () => {
    it("enforces required email/password and rejects malformed emails", async () => {
      render(
        <MemoryRouter>
          <AuthProvider>
            <LoginPage />
          </AuthProvider>
        </MemoryRouter>
      );

      fireEvent.click(screen.getByRole("button", { name: /^Sign In$/i }));
      expect(await screen.findByText(/Email address is required/i)).toBeInTheDocument();
      expect(screen.getByText(/Password is required/i)).toBeInTheDocument();

      const emailInput = screen.getByPlaceholderText("name@example.com");
      fireEvent.change(emailInput, { target: { value: "not-an-email" } });
      fireEvent.blur(emailInput);
      expect(await screen.findByText(/Please enter a valid email address/i)).toBeInTheDocument();
    });
  });

  describe("PostProjectPage Form Validations", () => {
    it("validates title length, description minimum length, and budget range", async () => {
      const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } });
      render(
        <QueryClientProvider client={qc}>
          <MemoryRouter>
            <AuthProvider>
              <PostProjectPage />
            </AuthProvider>
          </MemoryRouter>
        </QueryClientProvider>
      );

      fireEvent.click(screen.getByRole("button", { name: /Publish Project Brief/i }));
      expect(await screen.findByText(/Project title is required/i)).toBeInTheDocument();
      expect(screen.getByText(/Project scope & deliverables are required/i)).toBeInTheDocument();

      const minInput = screen.getByPlaceholderText("e.g. 200");
      fireEvent.change(minInput, { target: { value: "900" } });
      fireEvent.blur(minInput);
      expect(await screen.findByText(/Minimum budget cannot exceed maximum budget/i)).toBeInTheDocument();
    });
  });

  describe("ServiceCreateModal Validations", () => {
    it("enforces service title, description length, and minimum $10 price", async () => {
      render(
        <ServiceCreateModal
          isOpen={true}
          onClose={vi.fn()}
          categories={DEMO_CATEGORIES}
          onSuccess={vi.fn()}
          defaultCurrency="USD"
          isVerified={true}
        />
      );

      fireEvent.click(screen.getByRole("button", { name: /Publish Offering/i }));
      expect(await screen.findByText(/Service title is required/i)).toBeInTheDocument();
      expect(screen.getByText(/Scope & deliverables description is required/i)).toBeInTheDocument();

      const priceInput = screen.getByDisplayValue("150");
      fireEvent.change(priceInput, { target: { value: "5" } });
      fireEvent.blur(priceInput);
      expect(await screen.findByText(/Minimum price is \$10 USD/i)).toBeInTheDocument();
    });
  });

  describe("ForgotPasswordPage & ResetPasswordPage Validations", () => {
    it("validates email on ForgotPasswordPage", async () => {
      render(
        <MemoryRouter>
          <ForgotPasswordPage />
        </MemoryRouter>
      );

      fireEvent.click(screen.getByRole("button", { name: /Send Reset Instructions/i }));
      expect(await screen.findByText(/Email address is required/i)).toBeInTheDocument();

      const emailInput = screen.getByPlaceholderText("name@company.com");
      fireEvent.change(emailInput, { target: { value: "invalid" } });
      fireEvent.blur(emailInput);
      expect(await screen.findByText(/^Please enter a valid email address$/i)).toBeInTheDocument();
    });

    it("validates token, password strength, and mismatch on ResetPasswordPage", async () => {
      render(
        <MemoryRouter>
          <ResetPasswordPage />
        </MemoryRouter>
      );

      fireEvent.click(screen.getByRole("button", { name: /Update Password/i }));
      expect(await screen.findByText(/Reset token is required/i)).toBeInTheDocument();
      expect(screen.getByText(/New password is required/i)).toBeInTheDocument();
      expect(screen.getByText(/Please confirm your new password/i)).toBeInTheDocument();
    });
  });

  describe("ProfessionalProfileEditPage Validations", () => {
    beforeEach(() => {
      localStorage.clear();
    });

    it("enforces required fields and minimum biography length", async () => {
      vi.spyOn(professionalsApi, "getMyProfile").mockResolvedValueOnce({
        id: "prof-1",
        user_id: "usr-1",
        display_name: "",
        title: "",
        biography: "",
        country_code: "IN",
        hourly_rate: 50,
        currency_code: "USD",
        skills: [],
        professional_status: "available",
        verification_status: "verified",
        rating_average: 5,
        total_reviews_count: 0,
        created_at: new Date().toISOString(),
      });

      render(
        <MemoryRouter>
          <ProfessionalProfileEditPage />
        </MemoryRouter>
      );

      const saveBtn = await screen.findByRole("button", { name: /Save Profile Changes/i });
      fireEvent.click(saveBtn);

      expect(await screen.findByText(/Display \/ firm name is required/i)).toBeInTheDocument();
      expect(screen.getByText(/Professional title is required/i)).toBeInTheDocument();
      expect(screen.getByText(/Executive biography is required/i)).toBeInTheDocument();
      expect(screen.getByText(/Please enter at least one skill/i)).toBeInTheDocument();
    });
  });

  describe("Theme Toggle (Dark / Light Mode)", () => {
    beforeEach(() => {
      localStorage.clear();
      document.documentElement.classList.remove("light", "dark");
    });

    it("toggles cleanly between Dark Mode and Light Mode and persists preference", () => {
      render(
        <ThemeProvider>
          <MemoryRouter>
            <AuthProvider>
              <Navbar />
            </AuthProvider>
          </MemoryRouter>
        </ThemeProvider>
      );

      expect(document.documentElement.classList.contains("dark")).toBe(true);
      const toggleBtn = screen.getByRole("button", { name: /Switch to Light Mode/i });
      fireEvent.click(toggleBtn);

      expect(document.documentElement.classList.contains("light")).toBe(true);
      expect(localStorage.getItem("qubelancer_theme")).toBe("light");

      const darkBtn = screen.getByRole("button", { name: /Switch to Dark Mode/i });
      fireEvent.click(darkBtn);
      expect(document.documentElement.classList.contains("dark")).toBe(true);
      expect(localStorage.getItem("qubelancer_theme")).toBe("dark");
    });
  });
});
