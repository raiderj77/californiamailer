"use client";

import { useState } from "react";
import Link from "next/link";
import {
  NORTH_SALINAS_CARD as CARD,
  TAKEN_CATEGORIES,
  COMMON_CATEGORIES,
  PILOT_SAMPLE_ADS,
  categoryStatus,
} from "@/lib/northSalinasCard";

function quoteHref(category: string): string {
  const params = new URLSearchParams({
    service: "coop",
    area: CARD.name,
  });
  if (category.trim()) params.set("category", category.trim());
  return `/quote?${params.toString()}`;
}

export default function SpotMap() {
  const [category, setCategory] = useState("");
  const taken = TAKEN_CATEGORIES.length;
  const open = CARD.totalSpots - taken;
  const status = category.trim() ? categoryStatus(category) : null;

  return (
    <div>
      <div className="cm-spot-stats" role="list">
        <span role="listitem">
          <strong>{CARD.totalSpots}</strong> spots on the card
        </span>
        <span role="listitem">
          <strong>{open}</strong> open now
        </span>
        <span role="listitem">
          <strong>{taken}</strong> claimed
        </span>
        <span role="listitem">
          <strong>${CARD.pricePerAdvertiser}</strong> per spot, everything
          included below
        </span>
        <span role="listitem">
          <strong>about {CARD.approxHomes}</strong> North Salinas homes
        </span>
      </div>

      <div className="cm-panel cm-spot-check">
        <h3>Check your category</h3>
        <p>
          One advertiser per category on this card. Type your category to see
          right away whether it is open. Checking is free, takes no payment,
          and does not reserve anything; the free {CARD.freeHoldHours}-hour
          hold in the terms below is what holds a category.
        </p>
        <div>
          <label htmlFor="spot-category">Your business category</label>
          <input
            id="spot-category"
            name="category"
            list="spot-category-list"
            maxLength={60}
            autoComplete="off"
            placeholder="For example: Plumbing"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />
          <datalist id="spot-category-list">
            {COMMON_CATEGORIES.map((c) => (
              <option value={c} key={c} />
            ))}
          </datalist>
        </div>
        <div role="status" aria-live="polite">
          {status === "open" ? (
            <p>
              <strong>{category.trim()} is open</strong> on the North Salinas
              card.{" "}
              <Link className="cm-text-link" href={quoteHref(category)}>
                Start a quote for this category
              </Link>{" "}
              and we will confirm the free {CARD.freeHoldHours}-hour hold in
              writing.
            </p>
          ) : status === "taken" ? (
            <p>
              <strong>{category.trim()} is already claimed</strong> on this
              card. Categories open again on the next card; you can still{" "}
              <Link className="cm-text-link" href={quoteHref(category)}>
                ask about this category
              </Link>{" "}
              and we will tell you where you stand.
            </p>
          ) : (
            <p className="cm-fine">
              Start typing and the answer appears here, no form to send.
            </p>
          )}
        </div>
      </div>

      {[0, 1].map((side) => (
        <div className="cm-sample-side" key={side}>
          <p className="cm-side-label">
            {side === 0 ? "FRONT" : "BACK"} · {CARD.spotsPerSide} SPOTS · ALL OPEN
            SPOTS ARE ${CARD.pricePerAdvertiser}
          </p>
          <div className="cm-ad-grid">
            {Array.from({ length: CARD.spotsPerSide }, (_, i) => {
              const spot = side * CARD.spotsPerSide + i + 1;
              return (
                <div className="cm-spot cm-spot-open" key={spot}>
                  <span>
                    SPOT {String(spot).padStart(2, "0")} · OPEN
                  </span>
                  <strong>${CARD.pricePerAdvertiser} · one category</strong>
                  <Link
                    href={quoteHref(category)}
                    aria-label={`Spot ${spot}, open, ${CARD.pricePerAdvertiser} dollars, start a quote`}
                  >
                    Claim it
                  </Link>
                </div>
              );
            })}
          </div>
          <div className="cm-postal-band">
            {side === 0
              ? "CaliforniaMailer · North Salinas shared card, 6 × 11"
              : "Reserved postal area · Address and postage placement to be verified"}
          </div>
        </div>
      ))}
      <p className="cm-fine">
        This map is the real state of the card. It changes only when a spot is
        paid in full or a written hold is confirmed, and claimed categories are
        named here as soon as that happens. No business is shown as an
        advertiser before it has actually booked.
      </p>

      <figure
        className="cm-card-study cm-spot-sample"
        aria-label="Sample 6 by 11 inch North Salinas shared postcard with fictional example ads"
      >
        <div className="cm-sample-heading">
          <strong>WHAT A FULL CARD LOOKS LIKE</strong>
          <span>6 × 11 CO-OP CARD · SAMPLE ONLY</span>
        </div>
        {[0, 1].map((side) => (
          <div className="cm-sample-side" key={side}>
            <p className="cm-side-label">
              {side === 0 ? "FRONT" : "BACK"} · 8 EXAMPLE ADS
            </p>
            <div className="cm-ad-grid">
              {PILOT_SAMPLE_ADS.slice(side * 8, side * 8 + 8).map(
                ([label, headline], index) => (
                  <div
                    className="cm-sample-ad"
                    data-pilot-sample-slot={side * 8 + index + 1}
                    key={label}
                  >
                    <span>{label}</span>
                    <strong>{headline}</strong>
                    <small>Your offer here</small>
                  </div>
                ),
              )}
            </div>
            <div className="cm-postal-band">
              {side === 0
                ? "CaliforniaMailer · Discover businesses close to home"
                : "Reserved postal area · Address and postage placement to be verified"}
            </div>
          </div>
        ))}
        <figcaption>
          Sample only: every business, headline, and offer in this sample is
          fictional. It shows the layout of the North Salinas card, not booked
          businesses and not live availability; the live map above is the real
          state of the card. Final slot dimensions and postal clear areas
          require printer approval.
        </figcaption>
      </figure>
    </div>
  );
}
