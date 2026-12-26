import React from "react";
import { Link } from "react-router-dom";
import { ShieldCheck, CreditCard, Lock } from "lucide-react";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 text-slate-400 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-slate-900 border border-indigo-500/30 flex items-center justify-center shadow-md p-1.5">
                <img src="/qubelancer-cube-logo.png" alt="QubeLancer Logo" className="w-full h-full object-contain" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                Qube<span className="text-indigo-400 font-semibold">Lancer</span>
              </span>
            </Link>
            <p className="text-slate-400 text-xs leading-relaxed max-w-sm">
              Connecting enterprises, high-growth startups, and entrepreneurs with verified independent professionals, specialized consultants, and autonomous service pipelines worldwide.
            </p>
            <div className="flex items-center gap-4 text-xs text-slate-500 pt-2 flex-wrap">
              <Link to="/professionals" className="flex items-center gap-1.5 hover:text-indigo-400 transition">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Verified Talent</span>
              </Link>
              <Link to="/trust-security" className="flex items-center gap-1.5 hover:text-indigo-400 transition">
                <CreditCard className="w-4 h-4 text-indigo-400" />
                <span>Compliant Fiat Rails</span>
              </Link>
              <Link to="/how-it-works" className="flex items-center gap-1.5 hover:text-indigo-400 transition">
                <Lock className="w-4 h-4 text-amber-400" />
                <span>Double-Entry Ledger</span>
              </Link>
            </div>
          </div>

          {/* Categories Column 1 */}
          <div>
            <h4 className="text-xs uppercase font-semibold tracking-wider text-slate-200 mb-4">
              Top Categories
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li><Link to="/categories?category=legal-services" className="hover:text-white hover:underline transition">Legal Services</Link></li>
              <li><Link to="/categories?category=business-advisory" className="hover:text-white hover:underline transition">Business Advisory</Link></li>
              <li><Link to="/categories?category=financial-advisory" className="hover:text-white hover:underline transition">Financial Advisory</Link></li>
              <li><Link to="/categories?category=web3-blockchain-developers" className="hover:text-white hover:underline transition">Web3 &amp; Blockchain Developers</Link></li>
              <li><Link to="/categories?category=it-consultancy" className="hover:text-white hover:underline transition">IT Consultancy</Link></li>
              <li><Link to="/categories?category=web-mobile-development" className="hover:text-white hover:underline transition">Web &amp; Mobile Development</Link></li>
            </ul>
          </div>

          {/* Categories Column 2 */}
          <div>
            <h4 className="text-xs uppercase font-semibold tracking-wider text-slate-200 mb-4">
              Specialist Consulting
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li><Link to="/categories?category=ai-automation" className="hover:text-white hover:underline transition">AI &amp; Automation</Link></li>
              <li><Link to="/categories?category=digital-marketing" className="hover:text-white hover:underline transition">Digital Marketing</Link></li>
              <li><Link to="/categories?category=design-creative-services" className="hover:text-white hover:underline transition">Design &amp; Creative Services</Link></li>
              <li><Link to="/categories?category=accounting-taxation" className="hover:text-white hover:underline transition">Accounting &amp; Taxation</Link></li>
              <li><Link to="/categories?category=hr-recruitment" className="hover:text-white hover:underline transition">HR &amp; Recruitment</Link></li>
              <li><Link to="/categories?category=real-estate-business-projects" className="hover:text-white hover:underline transition">Real Estate &amp; Business Projects</Link></li>
            </ul>
          </div>

          {/* Legal & Governance */}
          <div>
            <h4 className="text-xs uppercase font-semibold tracking-wider text-slate-200 mb-4">
              Platform &amp; Legal
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li><Link to="/how-it-works" className="hover:text-white hover:underline transition">How It Works</Link></li>
              <li><Link to="/about" className="hover:text-white hover:underline transition">About QubeLancer</Link></li>
              <li><Link to="/trust-security" className="hover:text-white hover:underline transition">Trust &amp; Security</Link></li>
              <li><Link to="/terms" className="hover:text-white hover:underline transition">Terms of Service</Link></li>
              <li><Link to="/privacy" className="hover:text-white hover:underline transition">Privacy Policy</Link></li>
            </ul>
          </div>
        </div>

        {/* Legal Disclaimers & Copyright */}
        <div className="mt-12 pt-8 border-t border-slate-900 space-y-4">
          <p className="text-[11px] text-slate-500 leading-relaxed">
            <strong className="text-slate-400">Regulated Services Notice:</strong> Legal, financial, tax, and investment advisory services must be provided strictly by qualified and authorized professionals in their respective jurisdictions. QubeLancer operates as an enabling discovery and transaction management platform.
          </p>
          <p className="text-[11px] text-slate-500 leading-relaxed">
            <strong className="text-slate-400">Fiat Currency &amp; Ecosystem Notice:</strong> All initial transactions, milestone funding, and payouts are conducted in sovereign fiat currencies (defaulting to INR in India via Razorpay).
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600 pt-4">
            <p>© {new Date().getFullYear()} QubeLancer. All rights reserved.</p>
            <p>Engineered for high-trust global engagements.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
