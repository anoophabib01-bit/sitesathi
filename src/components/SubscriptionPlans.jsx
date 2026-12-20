import { useState } from "react";

const plans = [
  {
    id: "free",
    name: "Building Mode",
    tagline: "For projects under ₹10L",
    price: 0,
    period: "forever",
    yearlyPrice: null,
    description: "Start tracking your construction project for free.",
    features: [
      "Unlimited workers — no per-seat charge",
      "Attendance tracking",
      "Material tracking (up to 20 materials)",
      "Basic reports",
      "WhatsApp updates",
      "1 project",
      "1 GB storage",
    ],
    limitations: [
      "No BOQ import",
      "No trade dashboard",
      "No cost tracker",
      "No weekly automated reports",
      "No quality checklists",
      "No payment tracker",
    ],
    cta: "Get Started Free",
    highlighted: false,
  },
  {
    id: "pro",
    name: "Construction Mode",
    tagline: "For projects ₹10L – ₹50L",
    price: 999,
    period: "month",
    yearlyPrice: 9999,
    description: "Full construction management for serious home builders.",
    features: [
      "Everything in Building Mode",
      "BOQ import (architect's plan)",
      "Unlimited materials",
      "Trade dashboard",
      "Cost tracker (week / month / year)",
      "Weekly automated reports",
      "Quality checklists",
      "Payment tracker",
      "Data audit trail",
      "Material calculator",
      "Progress tracker (Gantt view)",
      "3 projects",
      "10 GB storage",
      "Priority WhatsApp support",
    ],
    limitations: [],
    cta: "Start 14-Day Free Trial",
    highlighted: true,
  },
  {
    id: "builder",
    name: "Developer Mode",
    tagline: "Multiple projects, ₹50L+",
    price: 2499,
    period: "month",
    yearlyPrice: 24999,
    description: "Run multiple sites from one dashboard.",
    features: [
      "Everything in Construction Mode",
      "Unlimited projects",
      "Multi-site dashboard",
      "Contractor accounts (up to 5)",
      "Drawing version control",
      "AI daily check-in",
      "Geo-tagged photos",
      "Offline mode",
      "Client portal (owner view)",
      "50 GB storage",
      "Dedicated account manager",
      "WhatsApp Business API",
    ],
    limitations: [],
    cta: "Start 14-Day Free Trial",
    highlighted: false,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    tagline: "10+ projects, large developers",
    price: null,
    period: "custom",
    yearlyPrice: null,
    description: "Tailored solutions for large construction firms.",
    features: [
      "Everything in Developer Mode",
      "Unlimited contractors",
      "White-label option",
      "API access",
      "Custom integrations (Tally, SAP)",
      "On-premise deployment option",
      "SLA guarantee",
      "500 GB storage",
      "Phone + WhatsApp support",
    ],
    limitations: [],
    cta: "Contact Sales",
    highlighted: false,
  },
];

const trustSignals = [
  { icon: "🏗️", text: "2,400+ builders trust SiteSathi" },
  { icon: "⭐", text: "4.8 ★ rating" },
  { icon: "📱", text: "Data stays on your phone" },
  { icon: "📴", text: "Works offline" },
  { icon: "✕", text: "Cancel anytime" },
];

const testimonials = [
  {
    name: "Ramesh K.",
    location: "Bangalore",
    text: "Building my 30x40 house was stressful until I found SiteSathi. Now I know exactly where every rupee goes — from my desk in Dubai.",
    role: "NRI Homeowner",
  },
  {
    name: "Priya S.",
    location: "Hyderabad",
    text: "My contractor logs attendance on WhatsApp. I see the photo updates every evening. It's like being on site without the travel.",
    role: "Homeowner, G+1 Build",
  },
  {
    name: "Vikram M.",
    location: "Chennai",
    text: "The BOQ import saved me weeks. My architect uploaded the plan and I could track every material against it immediately.",
    role: "Developer, 3 Sites",
  },
];

const faqs = [
  {
    q: "What counts as a project?",
    a: "Each site or address counts as one project. If you're building two houses on two different plots, that's two projects. Renovating an existing house on the same plot counts as one.",
  },
  {
    q: "Do workers need to install the app?",
    a: "No. Workers, labourers, and supervisors interact entirely through WhatsApp. They respond to attendance prompts and send site photos without ever downloading SiteSathi.",
  },
  {
    q: "Can I upgrade or downgrade anytime?",
    a: "Yes. Changes are prorated, so you only pay for what you use. Upgrade takes effect immediately; downgrade applies at the next billing cycle.",
  },
  {
    q: "Is there a free trial?",
    a: "Yes — 14 days of Pro (Construction Mode) completely free. No credit card required. After the trial, you can downgrade to Building Mode (free) or stay on Pro.",
  },
  {
    q: "What payment methods do you accept?",
    a: "UPI, debit/credit card, net banking, Google Pay, and PhonePe. NRI users can also pay via international cards.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Yes, no questions asked. Cancel from your account settings and you'll retain access until the end of your billing period.",
  },
  {
    q: "Do prices include GST?",
    a: "Yes. All prices shown are inclusive of GST. What you see is what you pay — no surprises at checkout.",
  },
];

const comparisonFeatures = [
  { name: "Projects", free: "1", pro: "3", builder: "Unlimited", enterprise: "Unlimited" },
  { name: "Workers (no per-seat charge)", free: true, pro: true, builder: true, enterprise: true },
  { name: "Attendance tracking", free: true, pro: true, builder: true, enterprise: true },
  { name: "Material tracking", free: "20 materials", pro: "Unlimited", builder: "Unlimited", enterprise: "Unlimited" },
  { name: "Basic reports", free: true, pro: true, builder: true, enterprise: true },
  { name: "WhatsApp updates", free: true, pro: true, builder: true, enterprise: true },
  { name: "Storage", free: "1 GB", pro: "10 GB", builder: "50 GB", enterprise: "500 GB" },
  { name: "BOQ import", free: false, pro: true, builder: true, enterprise: true },
  { name: "Trade dashboard", free: false, pro: true, builder: true, enterprise: true },
  { name: "Cost tracker", free: false, pro: true, builder: true, enterprise: true },
  { name: "Weekly automated reports", free: false, pro: true, builder: true, enterprise: true },
  { name: "Quality checklists", free: false, pro: true, builder: true, enterprise: true },
  { name: "Payment tracker", free: false, pro: true, builder: true, enterprise: true },
  { name: "Data audit trail", free: false, pro: true, builder: true, enterprise: true },
  { name: "Material calculator", free: false, pro: true, builder: true, enterprise: true },
  { name: "Progress tracker (Gantt)", free: false, pro: true, builder: true, enterprise: true },
  { name: "Multi-site dashboard", free: false, pro: false, builder: true, enterprise: true },
  { name: "Contractor accounts", free: false, pro: false, builder: "5", enterprise: "Unlimited" },
  { name: "Drawing version control", free: false, pro: false, builder: true, enterprise: true },
  { name: "AI daily check-in", free: false, pro: false, builder: true, enterprise: true },
  { name: "Geo-tagged photos", free: false, pro: false, builder: true, enterprise: true },
  { name: "Offline mode", free: false, pro: false, builder: true, enterprise: true },
  { name: "Client portal (owner view)", free: false, pro: false, builder: true, enterprise: true },
  { name: "White-label", free: false, pro: false, builder: false, enterprise: true },
  { name: "API access", free: false, pro: false, builder: false, enterprise: true },
  { name: "Custom integrations", free: false, pro: false, builder: false, enterprise: true },
  { name: "On-premise deployment", free: false, pro: false, builder: false, enterprise: true },
  { name: "SLA guarantee", free: false, pro: false, builder: false, enterprise: true },
  { name: "Support", free: "WhatsApp", pro: "Priority WhatsApp", builder: "Account manager + WhatsApp", enterprise: "Phone + WhatsApp" },
];

export default function SubscriptionPlans() {
  const [billingCycle, setBillingCycle] = useState("monthly");
  const [openFaq, setOpenFaq] = useState(null);

  const formatPrice = (plan) => {
    if (plan.id === "enterprise") return "Custom";
    if (plan.price === 0) return "Free";
    if (billingCycle === "yearly" && plan.yearlyPrice) {
      const monthly = Math.round(plan.yearlyPrice / 12);
      return { main: `₹${plan.yearlyPrice.toLocaleString("en-IN")}`, sub: `/ ₹${monthly}/mo`, save: "Save 17%" };
    }
    return { main: `₹${plan.price.toLocaleString("en-IN")}`, sub: `/${plan.period}`, save: null };
  };

  return (
    <div className="min-h-screen bg-cream">
      {/* Hero */}
      <section className="bg-paper border-b border-stone-200">
        <div className="max-w-6xl mx-auto px-4 py-12 text-center">
          <p className="text-sm font-semibold text-terracotta uppercase tracking-wider mb-2">
            Simple, transparent pricing
          </p>
          <h1 className="text-3xl md:text-4xl font-bold text-ink mb-3">
            One price per project. Zero per-seat charges.
          </h1>
          <p className="text-muted text-lg max-w-2xl mx-auto">
            Workers, labourers, and supervisors log in free and unlimited.
            You only pay for the features you need — starting at ₹0.
          </p>

          {/* Billing toggle */}
          <div className="flex items-center justify-center gap-3 mt-8">
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                billingCycle === "monthly"
                  ? "bg-terracotta text-white"
                  : "bg-white text-ink border border-stone-300 hover:border-terracotta"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle("yearly")}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                billingCycle === "yearly"
                  ? "bg-terracotta text-white"
                  : "bg-white text-ink border border-stone-300 hover:border-terracotta"
              }`}
            >
              Yearly{" "}
              <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full ml-1">
                Save up to ₹5,000
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Trust signals */}
      <section className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex flex-wrap justify-center gap-4">
          {trustSignals.map((signal, i) => (
            <div
              key={i}
              className="flex items-center gap-2 bg-white rounded-full px-4 py-2 shadow-sm text-sm text-ink"
            >
              <span>{signal.icon}</span>
              <span>{signal.text}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing cards */}
      <section className="max-w-7xl mx-auto px-4 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
          {plans.map((plan) => {
            const price = formatPrice(plan);
            const isRecommended = plan.highlighted;

            return (
              <div
                key={plan.id}
                className={`relative bg-white rounded-2xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-300 flex flex-col ${
                  isRecommended ? "ring-2 ring-terracotta lg:-mt-4 lg:mb-4" : ""
                }`}
              >
                {isRecommended && (
                  <div className="bg-terracotta text-white text-xs font-semibold text-center py-1.5 rounded-t-2xl">
                    ⭐ Most Popular
                  </div>
                )}

                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-lg font-bold text-ink">{plan.name}</h3>
                  <p className="text-sm text-muted mt-1">{plan.tagline}</p>
                  <p className="text-sm text-muted mt-2">{plan.description}</p>

                  <div className="mt-5 mb-6">
                    {plan.id === "enterprise" ? (
                      <p className="text-2xl font-bold text-ink">Custom Pricing</p>
                    ) : (
                      <>
                        <span className="text-4xl font-bold text-ink">
                          {typeof price === "string" ? price : price.main}
                        </span>
                        {typeof price === "object" && price.sub && (
                          <span className="text-muted text-lg">{price.sub}</span>
                        )}
                        {typeof price === "object" && price.save && (
                          <span className="block text-sm text-green-600 font-medium mt-1">
                            {price.save} with yearly
                          </span>
                        )}
                      </>
                    )}
                  </div>

                  <button
                    className={`w-full py-3 rounded-xl font-semibold text-sm transition-colors mb-6 ${
                      plan.id === "free"
                        ? "bg-stone-100 text-ink hover:bg-stone-200"
                        : isRecommended
                        ? "bg-terracotta text-white hover:bg-terracotta/90"
                        : "bg-ink text-white hover:bg-ink/90"
                    }`}
                  >
                    {plan.cta}
                  </button>

                  {/* Features */}
                  <ul className="space-y-2.5 flex-1">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <svg
                          className="w-5 h-5 text-green-500 shrink-0 mt-0.5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2.5}
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-ink">{feature}</span>
                      </li>
                    ))}
                    {plan.limitations.map((limit, i) => (
                      <li key={`lim-${i}`} className="flex items-start gap-2 text-sm opacity-50">
                        <svg
                          className="w-5 h-5 text-stone-400 shrink-0 mt-0.5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          strokeWidth={2}
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                        <span className="text-muted">{limit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Comparison table */}
      <section className="bg-paper py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-ink text-center mb-2">
            Compare plans
          </h2>
          <p className="text-muted text-center mb-10">
            Find the right plan for your project.
          </p>

          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-stone-200">
                    <th className="text-left p-4 font-semibold text-ink">Feature</th>
                    <th className="text-center p-4 font-semibold text-ink">Building Mode</th>
                    <th className="text-center p-4 font-semibold text-terracotta relative">
                      Construction Mode
                      <span className="block text-xs font-normal text-terracotta mt-0.5">
                        Most Popular
                      </span>
                    </th>
                    <th className="text-center p-4 font-semibold text-ink">Developer Mode</th>
                    <th className="text-center p-4 font-semibold text-ink">Enterprise</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonFeatures.map((row, i) => (
                    <tr
                      key={i}
                      className={`border-b border-stone-100 ${
                        i % 2 === 0 ? "bg-cream/50" : "bg-white"
                      }`}
                    >
                      <td className="p-4 text-ink font-medium">{row.name}</td>
                      <td className="text-center p-4">
                        {typeof row.free === "boolean" ? (
                          row.free ? (
                            <svg
                              className="w-5 h-5 text-green-500 mx-auto"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              strokeWidth={2.5}
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                          ) : (
                            <span className="text-stone-300">—</span>
                          )
                        ) : (
                          <span className="text-ink">{row.free}</span>
                        )}
                      </td>
                      <td className="text-center p-4 bg-terracotta/5">
                        {typeof row.pro === "boolean" ? (
                          row.pro ? (
                            <svg
                              className="w-5 h-5 text-green-500 mx-auto"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              strokeWidth={2.5}
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                          ) : (
                            <span className="text-stone-300">—</span>
                          )
                        ) : (
                          <span className="text-ink font-medium">{row.pro}</span>
                        )}
                      </td>
                      <td className="text-center p-4">
                        {typeof row.builder === "boolean" ? (
                          row.builder ? (
                            <svg
                              className="w-5 h-5 text-green-500 mx-auto"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              strokeWidth={2.5}
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                          ) : (
                            <span className="text-stone-300">—</span>
                          )
                        ) : (
                          <span className="text-ink">{row.builder}</span>
                        )}
                      </td>
                      <td className="text-center p-4">
                        {typeof row.enterprise === "boolean" ? (
                          row.enterprise ? (
                            <svg
                              className="w-5 h-5 text-green-500 mx-auto"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                              strokeWidth={2.5}
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                          ) : (
                            <span className="text-stone-300">—</span>
                          )
                        ) : (
                          <span className="text-ink">{row.enterprise}</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-3xl mx-auto px-4 py-16">
        <h2 className="text-2xl md:text-3xl font-bold text-ink text-center mb-10">
          Questions, answered
        </h2>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl shadow-sm overflow-hidden"
            >
              <button
                onClick={() => setOpenFaq(openFaq === i ? null : i)}
                className="w-full flex items-center justify-between p-5 text-left"
              >
                <span className="font-semibold text-ink pr-4">{faq.q}</span>
                <svg
                  className={`w-5 h-5 text-muted shrink-0 transition-transform duration-200 ${
                    openFaq === i ? "rotate-180" : ""
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {openFaq === i && (
                <div className="px-5 pb-5 text-muted text-sm leading-relaxed">{faq.a}</div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-paper py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-ink text-center mb-10">
            Trusted by builders across India
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl shadow-sm p-6 hover:shadow-md transition-shadow"
              >
                <div className="flex items-center gap-1 mb-3">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <svg
                      key={star}
                      className="w-4 h-4 text-yellow-400"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <p className="text-ink text-sm leading-relaxed mb-4">"{t.text}"</p>
                <div>
                  <p className="font-semibold text-ink text-sm">{t.name}</p>
                  <p className="text-muted text-xs">{t.role} · {t.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="max-w-4xl mx-auto px-4 py-16 text-center">
        <div className="bg-white rounded-2xl shadow-sm p-8 md:p-12">
          <h2 className="text-2xl md:text-3xl font-bold text-ink mb-3">
            Ready to build with confidence?
          </h2>
          <p className="text-muted mb-8 max-w-xl mx-auto">
            Start free with Building Mode. Upgrade when you're ready —
            no credit card required to begin.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <button className="bg-terracotta text-white px-8 py-3 rounded-xl font-semibold hover:bg-terracotta/90 transition-colors">
              Get Started Free
            </button>
            <button className="bg-white text-ink border border-stone-300 px-8 py-3 rounded-xl font-semibold hover:border-terracotta transition-colors">
              Talk to Sales
            </button>
          </div>
          <p className="text-xs text-muted mt-6">
            Free forever for projects under ₹10L · No credit card · Cancel anytime
          </p>
        </div>
      </section>
    </div>
  );
}
