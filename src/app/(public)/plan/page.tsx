"use client";
import { useState } from "react";
import PublicSiteShell from "@/components/PublicSiteShell";
import Link from "next/link";

const empty = {
  name: "",
  business: "",
  email: "",
  phone: "",
  city: "",
  message: "",
};

export default function PlanPage() {
  const [form, setForm] = useState(empty);
  const area = form.city.trim();
  const isNorthSalinas = /north\s+salinas/i.test(area);
  const [sending, setSending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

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
          serviceType: "coop",
          quantity: "1",
          website: data.get("website"),
        }),
      });
      const result = await r.json();
      if (!r.ok || result.success !== true) throw Error();
      setSubmitted(true);
    } catch {
      setError(
        "Your interest brief was not accepted. Your details are still here. Please try again later.",
      );
    } finally {
      setSending(false);
    }
  }

  return (
    <PublicSiteShell>
      <section className="cm-hero cm-interior-hero">
        <div>
          <p className="cm-eyebrow">SHARED POSTCARD PLANNER</p>
          <h1>Plan a Monterey County shared postcard.</h1>
          <a className="cm-form-jump" href="#plan-form-heading">
            Go to the form
          </a>
          <p className="cm-lead">
            Register interest in a shared co-op mailing anywhere in Monterey
            County. The first card forming is the North Salinas card, $199 per
            advertiser. For every other city, ZIP, or neighborhood, this records
            interest only: no route, date, price, or reservation is promised
            until we confirm in writing. No payment or reserved slot.
          </p>
          <h2>The offers</h2>
          <p>
            <strong>North Salinas, current card:</strong> $199 per advertiser
            for one equal slot on the 16-slot 6 × 11 card, about 2,443 homes.
          </p>
          <p>
            <strong>Bigger 9 × 12 mailing, planned only:</strong> $499–$799 per
            advertiser as indicative planning prices for about 5,000 to 10,000
            homes. Not a price you can buy today.
          </p>
          <p>
            <strong>Every other Monterey County area:</strong> interest only.
            The $199 price belongs to the North Salinas card alone.
          </p>
          <h2>What you need to enter</h2>
          <p>
            Six short fields: your name, business name, email, an optional
            phone, the city, ZIP, or neighborhood you want to reach, and your
            offer in one line.
          </p>
          <h2>What happens next</h2>
          <p>
            We reply using the contact details you provide. Sending the brief
            does not reserve a slot, create a contract, or collect payment.
            Optional detail, like exact routes, artwork, and timing, can be
            added later. Nothing prints without your written proof approval.
          </p>
          <p>
            Want a postcard just for your business?{" "}
            <Link className="cm-text-link" href="/quote?service=eddm">
              Get a dedicated mail quote
            </Link>
            .
          </p>
          <p>
            Questions first? Call{" "}
            <a href="tel:+18317896052">(831) 789-6052</a> or email{" "}
            <a href="mailto:hello@californiamailer.com">
              hello@californiamailer.com
            </a>
            .
          </p>
        </div>
        <div>
          <h2 id="plan-form-heading" tabIndex={-1}>
            Send your interest brief.
          </h2>
          {submitted ? (
            <div role="status">
              <p>
                Your interest brief was accepted for review. This is not an
                order or delivery confirmation. We will use the contact
                details you provided to respond.
              </p>
              {area && !isNorthSalinas ? (
                <p>
                  You registered interest for {area}. That area has no card,
                  route, date, or price yet: interest only, and anything
                  further would be confirmed in writing before it counts as a
                  plan.
                </p>
              ) : null}
              <p>
                Want to add more detail now?{" "}
                <Link className="cm-text-link" href="/quote">
                  Open the full quote form (optional)
                </Link>
                .
              </p>
            </div>
          ) : (
            <div className="cm-panel"><form className="cm-form" onSubmit={submit}>
              <div>
                <label htmlFor="plan-name">Your name</label>
                <input
                  id="plan-name"
                  name="name"
                  autoComplete="name"
                  required
                  maxLength={100}
                  value={form.name}
                  onChange={(e) => field("name", e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="plan-business">Business name</label>
                <input
                  id="plan-business"
                  name="business"
                  autoComplete="organization"
                  required
                  maxLength={120}
                  value={form.business}
                  onChange={(e) => field("business", e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="plan-email">Email</label>
                <input
                  id="plan-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={254}
                  value={form.email}
                  onChange={(e) => field("email", e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="plan-phone">Phone (optional)</label>
                <input
                  id="plan-phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  maxLength={40}
                  value={form.phone}
                  onChange={(e) => field("phone", e.target.value)}
                />
              </div>
              <div>
                <label htmlFor="plan-city">City, ZIP, or neighborhood</label>
                <input
                  id="plan-city"
                  name="city"
                  required
                  maxLength={80}
                  placeholder="Example: Marina, 93933, or Prunedale"
                  value={form.city}
                  onChange={(e) => field("city", e.target.value)}
                />
                {area ? (
                  <p className="cm-fine" data-area-note>
                    {isNorthSalinas
                      ? "North Salinas is the current card forming: $199 per advertiser for one slot on the 6 × 11 card, about 2,443 homes. One advertiser per industry per card."
                      : `For ${area}, and every other area outside North Salinas, this records interest only. No route, date, price, or reservation is promised; anything further would be confirmed in writing.`}
                  </p>
                ) : null}
              </div>
              <div>
                <label htmlFor="plan-message">
                  Your offer, in one line
                </label>
                <input
                  id="plan-message"
                  name="message"
                  maxLength={300}
                  placeholder="Example: $20 off a first cleaning for homes in your area"
                  value={form.message}
                  onChange={(e) => field("message", e.target.value)}
                />
              </div>
              <div  aria-hidden="true" style={{ display: "none" }}>
                <label htmlFor="plan-website">Leave this field empty</label>
                <input
                  id="plan-website"
                  name="website"
                  tabIndex={-1}
                  autoComplete="off"
                />
              </div>
              {error ? <p role="alert">{error}</p> : null}
              <button className="cm-button" type="submit" disabled={sending}>
                {sending ? "Sending…" : "Send my interest brief"}
              </button>
              <p className="cm-fine">
                Nonbinding. No payment is collected on this page.
              </p>
            </form></div>
          )}
        </div>
      </section>

      <div className="cm-strip"><span>Interest only, no reservation</span><span>No payment collected here</span><span>Confirmed in writing before anything counts</span></div>

      <section className="cm-section cm-tinted">
        <div className="cm-grid cm-price-grid">
          <article className="cm-panel cm-featured">
            <p className="cm-eyebrow">SHARED · CURRENT CARD</p>
            <h3>North Salinas · about 2,443 homes</h3>
            <p className="cm-price">
              $199 <span>per advertiser</span>
            </p>
            <p>
              One equal ad slot on the current 16-slot 6 × 11 co-op postcard.
              One advertiser per industry per card, subject to review. Basic ad
              design and offer help, one revision, and written proof approval
              are included.
            </p>
            <p>
              The full advertiser terms for this card, including the free
              48-hour category hold, the deposit, the refund rules, and the
              mail trigger, are published on the{" "}
              <Link className="cm-text-link" href="/coop-board#advertiser-terms">
                North Salinas card page
              </Link>
              .
            </p>
          </article>
          <article className="cm-panel">
            <p className="cm-eyebrow">SHARED · BIGGER MAILINGS · PLANNED</p>
            <h3>9 × 12 card · about 5,000 to 10,000 homes</h3>
            <p className="cm-price">
              $499–$799 <span>per advertiser</span>
            </p>
            <p>
              Planned only. These are indicative planning prices for a later,
              bigger mailing, not prices you can buy today. Final routes,
              household counts, and total cost must be confirmed in writing
              before any purchase.
            </p>
          </article>
        </div>
        <p className="cm-fine">
          Somewhere else in Monterey County? Planning is open countywide.
          Enter your city, ZIP, or neighborhood in the brief below. Outside
          North Salinas, that records interest only: the $199 price belongs to
          the North Salinas card alone, and no route, date, price, or
          reservation is promised for any other area until we confirm in
          writing.
        </p>
      </section>

    </PublicSiteShell>
  );
}
