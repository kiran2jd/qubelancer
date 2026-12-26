import React, { useEffect, useState } from "react";
import { paymentsApi } from "../api/payments";
import { useAuth } from "../context/AuthContext";
import { Payment, PaymentOrder } from "../types";
import {
  X,
  ShieldCheck,
  IndianRupee,
  Loader2,
  AlertCircle,
  CheckCircle2,
  Lock,
} from "lucide-react";

declare global {
  interface Window {
    Razorpay?: new (options: Record<string, unknown>) => {
      open: () => void;
      on: (event: string, cb: (resp: unknown) => void) => void;
    };
  }
}

function loadRazorpayCheckoutScript(): Promise<boolean> {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      resolve(true);
      return;
    }
    const existing = document.querySelector<HTMLScriptElement>(
      'script[src="https://checkout.razorpay.com/v1/checkout.js"]'
    );
    if (existing) {
      existing.addEventListener("load", () => resolve(true), { once: true });
      existing.addEventListener("error", () => resolve(false), { once: true });
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

interface RazorpayCheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  milestoneId: string;
  milestoneTitle: string;
  amount: number;
  currencyCode?: string;
  onSuccess: (payment: Payment) => void;
}

export const RazorpayCheckoutModal: React.FC<RazorpayCheckoutModalProps> = ({
  isOpen,
  onClose,
  milestoneId,
  milestoneTitle,
  amount,
  currencyCode = "INR",
  onSuccess,
}) => {
  const { user } = useAuth();
  const [order, setOrder] = useState<PaymentOrder | null>(null);
  const [isLoadingOrder, setIsLoadingOrder] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen || !milestoneId) return;

    const initOrder = async () => {
      setIsLoadingOrder(true);
      setError(null);
      try {
        const orderData = await paymentsApi.createOrder(milestoneId);
        setOrder(orderData);
      } catch (err: unknown) {
        setError(err instanceof Error ? err.message : "Failed to initiate payment order");
      } finally {
        setIsLoadingOrder(false);
      }
    };

    initOrder();
  }, [isOpen, milestoneId]);

  if (!isOpen) return null;

  const isLiveKeyConfigured =
    !!order?.key_id &&
    order.key_id.startsWith("rzp_") &&
    !order.key_id.includes("placeholder");

  const handleCheckout = async () => {
    if (!order) return;
    setIsProcessing(true);
    setError(null);

    try {
      if (isLiveKeyConfigured) {
        const sdkLoaded = await loadRazorpayCheckoutScript();
        if (!sdkLoaded || !window.Razorpay) {
          throw new Error("Could not load Razorpay Checkout SDK. Please check your connection and try again.");
        }

        const rzp = new window.Razorpay({
          key: order.key_id,
          amount: Math.round(Number(order.amount) * 100),
          currency: (order.currency || "INR").toUpperCase(),
          name: "QubeLancer Escrow",
          description: `Milestone: ${milestoneTitle}`,
          order_id: order.order_id,
          prefill: {
            name: user ? `${user.first_name} ${user.last_name}`.trim() : "",
            email: user?.email || "",
          },
          theme: {
            color: "#4f46e5",
          },
          modal: {
            ondismiss: () => {
              setIsProcessing(false);
            },
          },
          handler: async (rzpResponse: {
            razorpay_payment_id: string;
            razorpay_order_id: string;
            razorpay_signature: string;
          }) => {
            try {
              const verified = await paymentsApi.verifyPayment({
                payment_id: order.payment_id,
                razorpay_order_id: rzpResponse.razorpay_order_id,
                razorpay_payment_id: rzpResponse.razorpay_payment_id,
                razorpay_signature: rzpResponse.razorpay_signature,
              });
              onSuccess(verified);
              onClose();
            } catch (verifyErr: unknown) {
              setError(verifyErr instanceof Error ? verifyErr.message : "Payment signature verification failed");
            } finally {
              setIsProcessing(false);
            }
          },
        });

        rzp.on("payment.failed", (failedResp: unknown) => {
          const desc =
            typeof failedResp === "object" &&
            failedResp !== null &&
            "error" in failedResp &&
            typeof (failedResp as { error?: { description?: string } }).error?.description === "string"
              ? (failedResp as { error: { description: string } }).error.description
              : "Payment could not be completed. Please try another method.";
          setError(desc);
          setIsProcessing(false);
        });

        rzp.open();
        return;
      }

      // Sandbox fallback when placeholder keys are active
      const simulatedPaymentId = `pay_${order.payment_id.slice(0, 10)}`;
      const verified = await paymentsApi.verifyPayment({
        payment_id: order.payment_id,
        razorpay_order_id: order.order_id,
        razorpay_payment_id: simulatedPaymentId,
        razorpay_signature: "test_sig_authorized",
      });

      onSuccess(verified);
      onClose();
      setIsProcessing(false);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Payment verification failed");
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-md w-full p-6 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-slate-900 border border-indigo-500/30 flex items-center justify-center shadow-md p-1.5">
            <img src="/qubelancer-cube-logo.png" alt="QubeLancer Logo" className="w-full h-full object-contain" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Authorize Milestone Funding</h3>
            <p className="text-xs text-slate-400">Razorpay Sovereign Escrow • Multi-Currency Gateway</p>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {isLoadingOrder ? (
          <div className="py-12 flex flex-col items-center justify-center gap-2 text-slate-400">
            <Loader2 className="w-6 h-6 text-indigo-500 animate-spin" />
            <p className="text-xs">Preparing Razorpay order session...</p>
          </div>
        ) : (
          <div className="space-y-5">
            {/* Payment Summary Box */}
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Milestone Scope</span>
                <span className="font-semibold text-slate-200 line-clamp-1 max-w-[200px]">
                  {milestoneTitle}
                </span>
              </div>

              {order?.original_amount && order?.original_currency === "USD" ? (
                <>
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>Contract Scope Amount</span>
                    <span className="font-bold text-emerald-400 text-sm">
                      ${Number(order.original_amount).toLocaleString("en-US")} USD
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>Exchange Rate</span>
                    <span className="font-mono text-slate-300">
                      1 USD = ₹{Number(order.exchange_rate || 84).toFixed(2)} INR
                    </span>
                  </div>

                  <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between">
                    <div>
                      <span className="text-xs font-semibold text-slate-300 block">Charged in INR (₹)</span>
                      <span className="text-[10px] text-slate-500">Razorpay Gateway Settlement</span>
                    </div>
                    <span className="text-xl font-extrabold text-white flex items-center">
                      <IndianRupee className="w-4 h-4 text-indigo-400 mr-0.5" />
                      {Number(order.amount).toLocaleString("en-IN")}
                    </span>
                  </div>
                </>
              ) : (
                <>
                  {currencyCode.toUpperCase() === "USD" ? (
                    <>
                      <div className="flex items-center justify-between text-xs text-slate-400">
                        <span>Contract Amount</span>
                        <span className="font-bold text-emerald-400 text-sm">
                          ${Number(amount).toLocaleString("en-US")} USD
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-xs text-slate-400">
                        <span>Exchange Rate</span>
                        <span className="font-mono text-slate-300">1 USD = ₹84.00 INR</span>
                      </div>
                      <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between">
                        <div>
                          <span className="text-xs font-semibold text-slate-300 block">Charged in INR (₹)</span>
                          <span className="text-[10px] text-slate-500">Razorpay Gateway Settlement</span>
                        </div>
                        <span className="text-xl font-extrabold text-white flex items-center">
                          <IndianRupee className="w-4 h-4 text-indigo-400 mr-0.5" />
                          {Number(order?.amount || amount * 84).toLocaleString("en-IN")}
                        </span>
                      </div>
                    </>
                  ) : (
                    <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between">
                      <span className="text-xs font-semibold text-slate-300">Total Due ({currencyCode})</span>
                      <span className="text-xl font-extrabold text-white flex items-center">
                        <IndianRupee className="w-4 h-4 text-indigo-400 mr-0.5" />
                        {Number(order?.amount || amount).toLocaleString("en-IN")}
                      </span>
                    </div>
                  )}
                </>
              )}

              {order && (
                <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
                  <span>Order Reference</span>
                  <span className="font-mono text-slate-400">{order.order_id}</span>
                </div>
              )}
            </div>

            {/* Escrow Protection Notice */}
            <div className="p-3 rounded-xl bg-indigo-950/40 border border-indigo-500/20 flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
              <p className="text-[11px] text-slate-300 leading-relaxed">
                Funds are held in secure escrow. Payouts to the consultant are only released once you review and approve the submitted deliverables.
              </p>
            </div>

            {/* Mode & Security Indicator */}
            <div className="flex flex-col items-center justify-center gap-1 text-[11px] text-slate-500">
              <div className="flex items-center gap-1.5">
                <Lock className="w-3 h-3 text-emerald-400" />
                <span>
                  {isLiveKeyConfigured
                    ? "Razorpay Secure Checkout • UPI, Cards & Netbanking"
                    : "Sandbox Test Mode · Add Razorpay keys on server for live popup"}
                </span>
              </div>
            </div>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-400 hover:text-white transition-colors"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleCheckout}
                disabled={isProcessing || !order}
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs shadow-lg shadow-indigo-600/30 transition-all disabled:opacity-50 cursor-pointer"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    {isLiveKeyConfigured ? "Opening Razorpay..." : "Verifying Payment..."}
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Pay ₹{Number(order?.amount || (currencyCode === "USD" ? amount * 84 : amount)).toLocaleString("en-IN")} INR
                  </>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
