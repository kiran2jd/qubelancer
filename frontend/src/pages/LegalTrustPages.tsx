import React from "react";
import { Link } from "react-router-dom";
import { ShieldCheck, Lock, FileText, Scale, ArrowLeft, CheckCircle2 } from "lucide-react";

export const TrustSecurityPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10">
      <Link
        to="/about"
        className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Back to About QubeLancer
      </Link>

      <div className="space-y-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
          <ShieldCheck className="w-3.5 h-3.5" />
          Platform Governance &amp; Escrow Protection
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Trust &amp; Security</h1>
        <p className="text-sm text-slate-400 leading-relaxed">
          QubeLancer combines identity/license verification, immutable double-entry ledger auditing, and Razorpay sovereign fiat escrow so both clients and independent specialists work safely.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
          <div className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
            <ShieldCheck className="w-5 h-5" />
            <span>Verified Credentials</span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Specialists in regulated categories (Legal Services, Financial Advisory, Accounting &amp; Taxation) must submit valid statutory license credentials for manual verification before bidding.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
          <div className="flex items-center gap-2 text-indigo-400 font-bold text-sm">
            <Lock className="w-5 h-5" />
            <span>Razorpay Escrow &amp; Ledger</span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Milestone payments are authorized via Razorpay (UPI, cards, netbanking) with HMAC-SHA256 signature and webhook verification, and held until deliverable review and client sign-off.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
          <div className="flex items-center gap-2 text-amber-400 font-bold text-sm">
            <CheckCircle2 className="w-5 h-5" />
            <span>Account &amp; Data Protection</span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Passwords are protected using Argon2id hashing, optional 6-digit TOTP Multi-Factor Authentication (MFA), TLS 1.3 transport encryption, and strict HTTP security headers.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-3">
          <div className="flex items-center gap-2 text-cyan-400 font-bold text-sm">
            <Scale className="w-5 h-5" />
            <span>Dispute Adjudication</span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Contracts provide clear milestone scopes, timestamped deliverable records, and structured administrative review whenever a disagreement requires mediation.
          </p>
        </div>
      </div>
    </div>
  );
};

export const TermsOfServicePage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Home
      </Link>

      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold">
          <FileText className="w-3.5 h-3.5" />
          Legal Agreement
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Terms of Service</h1>
        <p className="text-xs text-slate-500">Effective Date: {new Date().getFullYear()} · QubeLancer Global Professional Marketplace</p>
      </div>

      <div className="space-y-6 text-sm text-slate-300 leading-relaxed bg-slate-900/70 border border-slate-800 p-8 rounded-3xl">
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-white">1. Platform Role</h2>
          <p className="text-xs text-slate-400 leading-relaxed">
            QubeLancer provides project discovery, proposal management, milestone contract tracking, and compliant fiat payment orchestration connecting Clients with independent Professionals and Consulting Firms.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-white">2. Regulated Services Compliance</h2>
          <p className="text-xs text-slate-400 leading-relaxed">
            Services involving statutory legal representation, chartered accountancy, tax filing, or regulated financial advice may only be offered by professionals holding active, verified licenses in the applicable jurisdiction.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-white">3. Milestone Escrow &amp; Settlement</h2>
          <p className="text-xs text-slate-400 leading-relaxed">
            Marketplace listings display indicative values in USD while settlement is processed in sovereign fiat currency (INR via Razorpay at the configured platform conversion rate). Funds funded into a milestone remain locked until deliverables are submitted and approved or resolved through dispute administration.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-white">4. Fees &amp; Taxes</h2>
          <p className="text-xs text-slate-400 leading-relaxed">
            A standard 10% platform service fee applies upon milestone approval and settlement. Automated tax invoices and ledger receipts are issued per completed milestone payment.
          </p>
        </section>
      </div>
    </div>
  );
};

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Home
      </Link>

      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-semibold">
          <Lock className="w-3.5 h-3.5" />
          Data Governance &amp; Privacy
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white">Privacy Policy</h1>
        <p className="text-xs text-slate-500">QubeLancer Privacy &amp; Data Protection Notice</p>
      </div>

      <div className="space-y-6 text-sm text-slate-300 leading-relaxed bg-slate-900/70 border border-slate-800 p-8 rounded-3xl">
        <section className="space-y-2">
          <h2 className="text-lg font-bold text-white">1. Information We Collect</h2>
          <p className="text-xs text-slate-400 leading-relaxed">
            We collect account registration details (name, email, country, preferred currency), professional credential identifiers submitted for verification, project briefs, milestone deliverables, and payment reference identifiers required for invoicing and compliance.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-white">2. Payment Data Security</h2>
          <p className="text-xs text-slate-400 leading-relaxed">
            QubeLancer does not store raw card numbers, CVVs, or UPI PINs. Payment authorization is handled directly by PCI-DSS compliant Razorpay checkout endpoints and verified cryptographically via HMAC-SHA256 signatures.
          </p>
        </section>

        <section className="space-y-2">
          <h2 className="text-lg font-bold text-white">3. Retention &amp; Your Controls</h2>
          <p className="text-xs text-slate-400 leading-relaxed">
            You can update your profile, manage MFA security, and inspect active contracts and invoices directly from your workspace dashboard at any time.
          </p>
        </section>
      </div>
    </div>
  );
};
