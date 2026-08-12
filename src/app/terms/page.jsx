// src/app/terms/page.jsx
import { appName } from "@/constants/appName."

export default function TermsSection() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-4xl mx-auto px-6 flex flex-col gap-10">
        
        {/* Header */}
        <div>
          <span className="text-primary-accent text-xs uppercase tracking-[0.4em] font-bold">Legal Agreement</span>
          <h1 className="text-4xl md:text-5xl font-heading font-black text-foreground mt-4 mb-2 leading-tight">
            Terms & Conditions
          </h1>
          <p className="text-text-secondary text-sm italic font-light">Last updated: June 2026</p>
        </div>

        <hr className="border-muted-border" />

        {/* Terms Content */}
        <div className="space-y-8 text-text-secondary leading-relaxed font-light text-base">
          <p>
            Welcome to {appName}. These Terms & Conditions govern your use of our website and the purchase of our custom apparel products. By accessing our site or purchasing our products, you agree to be bound by these terms.
          </p>

          <div className="space-y-3">
            <h2 className="text-xl font-heading font-black text-foreground">1. Custom Apparel & Variations</h2>
            <p>
              Because our products are manufactured to custom brand specifications, minor variations in fabric texture, color shades, and stitching details are natural. These distinct traits are not considered defects but are unique to batch production.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-heading font-black text-foreground">2. Sizing & Fitment Responsibility</h2>
            <p>
              Clients ordering custom-sized garments are responsible for providing accurate dimensions. {appName} is not liable for fitment issues arising from incorrect size specs provided by the buyer.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-heading font-black text-foreground">3. Intellectual Property</h2>
            <p>
              All content on this site, including designs, images, text, and logos, is the exclusive property of {appName}. Unauthorized reproduction, modification, or distribution of our proprietary designs is strictly prohibited.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-heading font-black text-foreground">4. Limitation of Liability</h2>
            <p>
              Our products are intended for consumer apparel, sportswear, or workwear usage. {appName} assumes no liability for injury, loss, or damage resulting from the misuse or custom alteration of our products after delivery.
            </p>
          </div>

          <div className="space-y-3">
            <h2 className="text-xl font-heading font-black text-foreground">5. Changes to Terms</h2>
            <p>
              We reserve the right to update or modify these Terms & Conditions at any time without prior notice. Your continued use of the website following any changes constitutes your acceptance of the revised terms.
            </p>
          </div>
        </div>

        {/* Footer/Signature Note */}
        <div className="mt-6 border-t border-muted-border pt-8">
          <p className="text-sm text-text-secondary font-light">
            If you have any questions regarding these terms, please contact us directly.
          </p>
          <div className="mt-4 font-heading font-black text-2xl text-primary-accent">{appName}</div>
        </div>

      </div>
    </section>
  )
}