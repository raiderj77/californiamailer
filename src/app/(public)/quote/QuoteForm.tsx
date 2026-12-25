"use client";
import { useState } from "react";
import PublicSiteShell from "@/components/PublicSiteShell";
import Link from "next/link";
import type { QuoteInitial } from "./quote-initial";
const empty = {
  name: "",
  business: "",
  email: "",
  phone: "",
  serviceType: "coop",
  city: "",
  quantity: "1",
  category: "",
  message: "",
};
export default function QuoteForm({ initial }: { initial: QuoteInitial }) {
  const [form, setForm] = useState<typeof empty>({ ...empty, ...initial }),
    [sending, setSending] = useState(false),
    [submitted, setSubmitted] = useState(false),
    [error, setError] = useState("");
  const dedicated = form.serviceType === "eddm";
  function field(key: keyof typeof empty, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
  }
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending) return;
    const data = new FormData(e.currentTarget);
    setSending(true);
    setError("");
    try {
      const r = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "quote",
          ...form,
          website: data.get("website"),
        }),
      });
      const result = await r.json();
      if (!r.ok || result.success !== true) throw Error();
      setSubmitted(true);
    } catch {
      setError(
        "Your request was not accepted. Your details are still here. Please try again later.",
      );
    } finally {
      setSending(false);
    }
  }
  return (
    <PublicSiteShell>
      <section className="cm-hero cm-interior-hero cm-quote">
        <div>
          <p className="cm-eyebrow">LET’S PLAN YOUR MAILING</p>
          <h1>
            {submitted
              ? "Request submitted."
              : dedicated
                ? "Get a quote for a postcard that’s only yours."
                : "Start with your neighborhood."}
          </h1>
          {submitted ? (
            <div role="status">
              <p>
                Your request was accepted by our email service for review. This
                is not an order or delivery confirmation. We will use the
                contact details you provided to respond.
              </p>
              <Link className="cm-button" href="/">
                Back to home
              </Link>
            </div>
          ) : (
            <>
              <a className="cm-form-jump" href="#quote-form">
                Go to the form
              </a>
              {dedicated ? (
                <>
                  <p>
                    Your business is the only advertiser on the card. Tell us
                    which areas in California you want to reach, and we’ll
                    confirm available carrier routes in your written quote.
                  </p>
                  <p>
                    Looking for the $199 North Salinas shared card?{" "}
                    <a className="cm-text-link" href="/plan">
                      Plan a shared postcard instead
                    </a>
                    .
                  </p>
                </>
              ) : (
                <p>
                  Tell us where you want to reach and what you need. No payment,
                  mailing list, or account required.
                </p>
              )}
              <h2>The offers</h2>
              <p>
                A dedicated postcard features only your business and is quoted
                on its own, using actual household count, printing, postage,
                design, preparation, and fees. The shared card is separate:
                $199 per advertiser for the current North Salinas 6 × 11 card
                only, and every other shared area is interest only.
              </p>
              <h2>What you need to enter</h2>
              <p>
                Your name, business, and email, an optional phone, what you
                need, your business category, the city, ZIP codes, or
                neighborhoods you want to reach, how many spots or pieces, and
                an optional note about your goal, artwork, and timing.
              </p>
              <h2>What happens next</h2>
              <p>
                We review your request, send a written quote, and require your
                written proof approval before any production. The full steps
                are below the form. No charge, order, or mailing reservation
                is created by this form.
              </p>
            </>
          )}
        </div>
        <div>
          {!submitted ? (
              <div className="cm-panel"><form className="cm-form" id="quote-form" tabIndex={-1} onSubmit={submit}>
                <div className="cm-form-grid">
                  {[
                    ["name", "Your name", "text"],
                    ["business", "Business name", "text"],
                    ["email", "Email address", "email"],
                    ["phone", "Phone (optional)", "tel"],
                  ].map(([key, label, type]) => (
                    <div key={key}>
                      <label htmlFor={"quote-" + key}>{label}</label>
                      <input
                        id={"quote-" + key}
                        name={key}
                        type={type}
                        required={key !== "phone"}
                        maxLength={key === "email" ? 254 : 120}
                        autoComplete={
                          key === "name"
                            ? "name"
                            : key === "email"
                              ? "email"
                              : key === "phone"
                                ? "tel"
                                : "organization"
                        }
                        value={form[key as keyof typeof empty]}
                        onChange={(e) =>
                          field(key as keyof typeof empty, e.target.value)
                        }
                      />
                    </div>
                  ))}
                </div>
                <div>
                  <label htmlFor="quote-service">What do you need?</label>
                  <select
                    id="quote-service"
                    value={form.serviceType}
                    onChange={(e) =>
                      setForm((f) => ({
                        ...f,
                        serviceType: e.target.value,
                        quantity: e.target.value === "coop" ? "1" : "2500",
                      }))
                    }
                  >
                    <option value="eddm">EDDM campaign planning</option>
                    <option value="design">Design & print support</option>
                    <option value="solo">Custom direct mail</option>
                    <option value="coop">Ask about a co-op mailing</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="quote-category">
                    Business category (shared cards take one business per
                    category)
                  </label>
                  <input
                    id="quote-category"
                    name="category"
                    maxLength={60}
                    autoComplete="off"
                    placeholder="For example: Plumbing"
                    value={form.category}
                    onChange={(e) => field("category", e.target.value)}
                  />
                </div>
                <div>
                  <label htmlFor="quote-area">
                    Target city, ZIP codes, or neighborhoods
                  </label>
                  <input
                    id="quote-area"
                    required
                    maxLength={80}
                    placeholder="For example: Salinas, 93901"
                    value={form.city}
                    onChange={(e) => field("city", e.target.value)}
                  />
                </div>
                <div>
                  <label htmlFor="quote-quantity">
                    {form.serviceType === "coop"
                      ? "Requested spots"
                      : "Approximate number of pieces"}
                  </label>
                  <select
                    id="quote-quantity"
                    value={form.quantity}
                    onChange={(e) => field("quantity", e.target.value)}
                  >
                    {(form.serviceType === "coop"
                      ? [
                          ["1", "1 spot"],
                          ["2", "2 spots"],
                          ["3", "3 or more spots"],
                        ]
                      : [
                          ["500", "About 500"],
                          ["1000", "About 1,000"],
                          ["2500", "About 2,500"],
                          ["5000", "About 5,000"],
                          ["10000", "10,000 or more"],
                          ["unsure", "Help me choose"],
                        ]
                    ).map(([v, label]) => (
                      <option value={v} key={v}>
                        {label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="quote-message">
                    Your goal, artwork needs, and preferred timing (optional)
                  </label>
                  <textarea
                    id="quote-message"
                    maxLength={2000}
                    value={form.message}
                    onChange={(e) => field("message", e.target.value)}
                    placeholder="Tell us about the offer, audience, and whether you have artwork ready."
                  />
                </div>
                <div hidden aria-hidden="true">
                  <label htmlFor="quote-website">Website</label>
                  <input
                    id="quote-website"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>
                {error && (
                  <p role="alert" className="cm-error">
                    {error}
                  </p>
                )}
                <button className="cm-button" disabled={sending}>
                  {sending ? "Submitting…" : "Request a written quote ↗"}
                </button>
                <p className="cm-fine" style={{ marginTop: 18 }}>
                  By submitting, you ask us to respond about this request. Do
                  not include customer lists, payment details, or sensitive
                  information. Read our{" "}
                  <Link href="/privacy">privacy policy</Link>.
                </p>
              </form></div>
          ) : null}
        </div>
      </section>
      <section className="cm-section cm-tinted">
        <aside className="cm-panel">
          <h2>What happens next?</h2>
          <h3>1. Request review</h3>
          <p>
            Your area, quantity, and service needs are reviewed for
            availability.
          </p>
          <h3>2. Written quote</h3>
          <p>
            Review the scope, design and printing costs, postage assumptions,
            and schedule before agreeing to work.
          </p>
          <h3>3. Proof and approval</h3>
          <p>
            Final artwork and mailing details require written approval before
            production.
          </p>
          <p className="cm-fine">
            Checkout remains disabled. No charge, order, or mailing reservation
            is created by this form.
          </p>
          <a
            className="cm-text-link"
            href="https://eddm.usps.com/eddm/select-routes.htm"
            target="_blank"
            rel="noopener noreferrer"
          >
            Explore USPS routes (new tab) ↗
          </a>
        </aside>
      </section>
    </PublicSiteShell>
  );
}
