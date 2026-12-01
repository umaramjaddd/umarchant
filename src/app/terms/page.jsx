// src/app/terms/page.jsx
import { appName } from "@/constants/appName.";

export default function TermsSection() {
  return (
    <section className="py-20 bg-[var(--sf-bg)] text-[var(--sf-text)]">
      <div className="max-w-4xl mx-auto px-6 flex flex-col gap-10">
        <div>
          <span className="text-[var(--sf-text-subtle)] text-[10px] uppercase tracking-[0.35em] font-semibold">
            Legal Agreement
          </span>
          <h1 className="text-4xl md:text-6xl font-editorial font-semibold text-[var(--sf-text)] mt-4 mb-2 leading-tight">
            Terms &amp;{" "}
            <span className="italic font-normal text-[var(--sf-text-muted)]">Conditions</span>
          </h1>
          <p className="text-[var(--sf-text-subtle)] text-sm italic font-light">
            Last updated: December 2026
          </p>
        </div>

        <hr className="border-[var(--sf-border)]" />

        <div className="space-y-8 text-[color:var(--sf-text-muted)] leading-relaxed font-normal text-base">
          <p>
            Welcome to {appName}. These Terms &amp; Conditions govern your use of our
            website and the purchase of our custom apparel products. By accessing our site
            or purchasing our products, you agree to be bound by these terms.
          </p>

          <div className="space-y-3">
            <h2 className="text-2xl font-editorial font-semibold text-[var(--sf-text)]">
              1. Custom Apparel &amp; Variations
            </h2>
            <p>
              Because our products are manufactured to custom brand specifications, minor
              variations in fabric texture, color shades, and stitching details are
              natural to bespoke batch production.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-2xl font-editorial font-semibold text-[var(--sf-text)]">
              2. Sizing &amp; Fitment Responsibility
            </h2>
            <p>
              Clients ordering custom-sized garments are responsible for providing accurate
              dimensions. {appName} is not liable for fitment issues arising from
              incorrect size specifications provided by the buyer.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-2xl font-editorial font-semibold text-[var(--sf-text)]">
              3. Intellectual Property
            </h2>
            <p>
              All content on this site, including designs, images, text, and logos, is the
              exclusive property of {appName}.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-2xl font-editorial font-semibold text-[var(--sf-text)]">
              4. Limitation of Liability
            </h2>
            <p>
              Our products are intended for consumer apparel, sportswear, or workwear
              usage. {appName} assumes no liability for injury, loss, or damage resulting
              from misuse or post-delivery alterations.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-2xl font-editorial font-semibold text-[var(--sf-text)]">
              5. Changes to Terms
            </h2>
            <p>
              We reserve the right to update or modify these Terms &amp; Conditions at any
              time without prior notice.
            </p>
          </div>
        </div>

        <div className="mt-6 border-t border-[var(--sf-border)] pt-8">
          <p className="text-sm text-[var(--sf-text-subtle)] font-light">
            If you have any questions regarding these terms, please contact us directly.
          </p>
          <div className="mt-4 font-editorial italic font-semibold text-3xl text-[var(--sf-text)]">
            {appName}
          </div>
        </div>
      </div>
    </section>
  );
}
