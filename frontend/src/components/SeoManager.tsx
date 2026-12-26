import React, { useEffect } from "react";
import { useLocation } from "react-router-dom";

interface RouteSeoMeta {
  title: string;
  description: string;
  noindex?: boolean;
}

const SITE_URL = "https://qubelancer.com";

const ROUTE_SEO: Record<string, RouteSeoMeta> = {
  "/": {
    title: "QubeLancer — Global Professional Services & Autonomous Freelance Marketplace",
    description:
      "Hire verified independent consultants, AI engineers, software developers, legal counsel, and financial specialists with milestone escrow protection on QubeLancer.",
  },
  "/categories": {
    title: "Browse 15 Professional Service Categories | QubeLancer",
    description:
      "Explore 15 regulated and technical freelance categories on QubeLancer including AI & Automation, Web3, Legal Services, Accounting, and Full-Stack Development.",
  },
  "/professionals": {
    title: "Find Verified Freelancers & Specialist Consultants | QubeLancer",
    description:
      "Connect with credential-verified engineers, attorneys, chartered accountants, and AI architects ready for milestone-backed contracts.",
  },
  "/projects": {
    title: "Browse Open Freelance Projects & Client Briefs | QubeLancer",
    description:
      "Discover live client project briefs, budgets, and timelines across software engineering, AI automation, legal compliance, and advisory.",
  },
  "/how-it-works": {
    title: "How QubeLancer Works — AI Brief Intake, Proposals & Milestone Escrow",
    description:
      "Learn how clients post AI-assisted briefs and hire verified talent, and how professionals bid and deliver safely under milestone escrow.",
  },
  "/about": {
    title: "About QubeLancer — High-Trust Global Services Platform",
    description:
      "Learn about QubeLancer's credential verification, regulated services governance, and transparent fiat milestone settlement.",
  },
  "/trust-security": {
    title: "Trust & Security — Razorpay Escrow & Verified Credentials | QubeLancer",
    description:
      "Explore QubeLancer credential verification, Argon2id/MFA security, double-entry ledger auditing, and Razorpay milestone escrow.",
  },
  "/terms": {
    title: "Terms of Service | QubeLancer",
    description:
      "Read QubeLancer terms of service governing client briefs, regulated services compliance, milestone escrow, and platform fees.",
  },
  "/privacy": {
    title: "Privacy Policy | QubeLancer",
    description:
      "Read how QubeLancer protects user account data, credential documents, and payment privacy.",
  },
  "/login": {
    title: "Sign In | QubeLancer",
    description: "Sign in to your QubeLancer client or professional account.",
  },
  "/register": {
    title: "Create Account — Hire Talent or Work as a Verified Consultant | QubeLancer",
    description: "Join QubeLancer as a client to post projects or register as an independent professional.",
  },
};

function upsertMeta(attr: "name" | "property", key: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function upsertCanonical(href: string): void {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}

export const SeoManager: React.FC = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const isPrivate =
      pathname.startsWith("/dashboard") ||
      pathname.startsWith("/contracts") ||
      pathname.startsWith("/admin") ||
      pathname.startsWith("/reset-password") ||
      pathname.startsWith("/forgot-password") ||
      pathname === "/projects/new";

    let meta = ROUTE_SEO[pathname];
    if (!meta) {
      if (pathname.startsWith("/professionals/")) {
        meta = {
          title: "Verified Professional Profile | QubeLancer",
          description: "View verified credentials, services, and reviews on QubeLancer.",
        };
      } else if (pathname.startsWith("/projects/")) {
        meta = {
          title: "Project Details & Proposals | QubeLancer",
          description: "Review project scope, budget, timeline, and submit a proposal on QubeLancer.",
        };
      } else {
        meta = ROUTE_SEO["/"];
      }
    }

    const canonicalUrl = `${SITE_URL}${pathname === "/" ? "/" : pathname}`;
    document.title = meta.title;
    upsertCanonical(canonicalUrl);
    upsertMeta("name", "description", meta.description);
    upsertMeta(
      "name",
      "robots",
      isPrivate || meta.noindex
        ? "noindex, nofollow"
        : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1"
    );
    upsertMeta("property", "og:title", meta.title);
    upsertMeta("property", "og:description", meta.description);
    upsertMeta("property", "og:url", canonicalUrl);
    upsertMeta("name", "twitter:title", meta.title);
    upsertMeta("name", "twitter:description", meta.description);
  }, [pathname]);

  return null;
};
