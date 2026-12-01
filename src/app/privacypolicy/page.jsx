// src/app/privacypolicy/page.jsx
import { appName } from "@/constants/appName.";

export default function PrivacyPolicySection() {
  return (
    <section className="py-20 bg-[var(--sf-bg)] text-[var(--sf-text)]">
      <div className="max-w-4xl mx-auto px-6 flex flex-col gap-10">
        <div>
          <span className="text-[var(--sf-text-subtle)] text-[10px] uppercase tracking-[0.35em] font-semibold">
            Data Protection
          </span>
          <h1 className="text-4xl md:text-6xl font-editorial font-semibold text-[var(--sf-text)] mt-4 mb-2 leading-tight">
            Privacy{" "}
            <span className="italic font-normal text-[var(--sf-text-muted)]">Policy</span>
          </h1>
          <p className="text-[var(--sf-text-subtle)] text-sm italic font-light">
            Last updated: December 2026
          </p>
        </div>

        <hr className="border-[var(--sf-border)]" />

        <div className="space-y-8 text-[color:var(--sf-text-muted)] leading-relaxed font-normal text-base">
          <p>
            At {appName}, we value your trust and are committed to protecting your
            personal information. This Privacy Policy outlines how we collect, use, and
            safeguard your data when you visit our site or purchase our custom apparel
            products.
          </p>

          <div className="space-y-3">
            <h2 className="text-2xl font-editorial font-semibold text-[var(--sf-text)]">
              1. Information We Collect
            </h2>
            <p>
              When you make an inquiry or commission a custom order, we collect the
              necessary details you provide to fulfill it. This includes your name, billing
              and shipping addresses, email address, phone number, and any sizing
              dimensions required for custom production runs.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-2xl font-editorial font-semibold text-[var(--sf-text)]">
              2. How We Use Your Information
            </h2>
            <p>
              We use your data solely to process your orders, communicate updates
              regarding your commissions, and provide reliable customer support.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-2xl font-editorial font-semibold text-[var(--sf-text)]">
              3. Information Sharing &amp; Third Parties
            </h2>
            <p>
              We do not sell, rent, or trade your personal details with third parties. Your
              information is only shared with trusted service providers strictly necessary
              to run our business—such as payment processors and shipping couriers.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-2xl font-editorial font-semibold text-[var(--sf-text)]">
              4. Data Security
            </h2>
            <p>
              We implement industry-standard security measures to safeguard your private
              information, measurements, order histories, and personal details.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-2xl font-editorial font-semibold text-[var(--sf-text)]">
              5. Your Rights
            </h2>
            <p>
              You have the right to access, update, or request deletion of the personal
              information we hold about you at any time.
            </p>
          </div>
        </div>

        <div className="mt-6 border-t border-[var(--sf-border)] pt-8">
          <p className="text-sm text-[var(--sf-text-subtle)] font-light">
            For any privacy-related inquiries or data requests, please reach out to us.
          </p>
          <div className="mt-4 font-editorial italic font-semibold text-3xl text-[var(--sf-text)]">
            {appName}
          </div>
        </div>
      </div>
    </section>
  );
}
