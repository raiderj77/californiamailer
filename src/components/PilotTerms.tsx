import { NORTH_SALINAS_CARD as CARD } from "@/lib/northSalinasCard";

// The full advertiser terms for the North Salinas pilot, published on the
// sales surface itself. Every number comes from northSalinasCard.ts so the
// terms, the spot map, and the price panels cannot drift apart. These terms
// govern the North Salinas card only.
export default function PilotTerms() {
  return (
    <section className="cm-section" id="advertiser-terms">
      <p className="cm-eyebrow">ADVERTISER TERMS · NORTH SALINAS PILOT</p>
      <h2>The terms for this card, in full</h2>
      <p>
        Most shared postcard sellers never publish their terms. Ours are
        below, in plain language, before you pay anything. If a term here and
        a later written quote ever disagree, the written quote we both sign
        off on is what counts, and we will point out the difference before you
        pay.
      </p>

      <h3>1. The card and the price</h3>
      <p>
        ${CARD.pricePerAdvertiser} per advertiser buys one equal ad slot on
        the current {CARD.totalSpots}-slot {CARD.cardSize} shared postcard for
        North Salinas, planned to reach about {CARD.approxHomes} homes. One
        advertiser per business category per card. Basic ad design and offer
        help, one revision, and written proof approval are included in the
        price. There is no subscription and no renewal: each card is its own
        purchase.
      </p>

      <h3>2. Checking a category and the free {CARD.freeHoldHours}-hour hold</h3>
      <p>
        Checking whether your category is open is free and takes no payment.
        If it is open, you can ask us, through the quote form, by phone, or by
        email, to hold it for you. The hold starts when we confirm it in
        writing (an email from us), and it lasts {CARD.freeHoldHours} hours
        with no payment taken. If your deposit has not arrived when the hold
        ends, the category opens to the next business. A hold is not a
        booking, and checking the map never reserves anything by itself.
      </p>

      <h3>3. Deposit and balance</h3>
      <p>
        A ${CARD.deposit} deposit turns a hold into a booked spot. We send a
        secure payment link or an invoice; this website never takes card
        details. The remaining $
        {CARD.pricePerAdvertiser - CARD.deposit} is due within{" "}
        {CARD.balanceDueDaysAfterTrigger} days after we notify you in writing
        that the card has reached {CARD.mailTriggerPaidSpots} booked spots.
        If the balance is not paid in that window, we may release the spot;
        what happens to the deposit then follows the cancellation ladder in
        section 5.
      </p>

      <h3>4. When the card mails, and the drop-dead rule</h3>
      <p>
        The card is printed and handed to USPS once {CARD.mailTriggerPaidSpots}{" "}
        of its {CARD.totalSpots} spots are paid in full. We drop the card at
        the post office within {CARD.dropOffBusinessDaysAfterTrigger} business
        days after the {CARD.mailTriggerPaidSpots}th spot is paid in full.
        Drop-dead rule: if the {CARD.mailTriggerPaidSpots}th spot is not paid
        in full within {CARD.dropDeadDaysAfterFirstDeposit} days after the
        first deposit on this card was taken, the card does not mail in this
        cycle. In that case, and if we cancel the card for any reason, every
        advertiser who paid anything chooses a full refund, paid within{" "}
        {CARD.refundBusinessDays} business days, or a spot on the next North
        Salinas card at the same ${CARD.pricePerAdvertiser}. Delivery time
        after drop-off belongs to USPS; we do not promise an in-home date.
      </p>

      <h3>5. If you cancel</h3>
      <p>
        Before you approve your proof: a full refund of everything you paid.
        After you approve your proof and before the card goes to print: your
        balance is refunded and the ${CARD.deposit} deposit is kept. After the
        card goes to print: payments are not refundable. If we refuse an ad
        because it is unlawful or misleading, you get a full refund.
      </p>

      <h3>6. Proof approval, and our mistakes</h3>
      <p>
        Nothing prints for your spot without your written approval; an email
        reply saying the proof is approved counts. If we do not hear back
        within {CARD.proofReplyDays} days of sending your proof, we may print
        the most recent proof we sent you. If we change your approved ad and
        introduce an error, the choice is yours: a full refund of your $
        {CARD.pricePerAdvertiser}, or a free spot on the next North Salinas
        card.
      </p>

      <h3>7. After the drop</h3>
      <p>
        Within {CARD.evidenceBusinessDaysAfterDrop} business days after
        drop-off, we email every advertiser a photo of the actual mailed card
        and the USPS acceptance evidence for the mailing. Your ad can carry a
        QR code at no extra charge, pointing to a link you choose; scans of
        that code show up in your own site&apos;s analytics.
      </p>

      <h3>8. Founding terms for this first card</h3>
      <p>
        Businesses on this first North Salinas card keep the $
        {CARD.pricePerAdvertiser} price for the next {CARD.foundingLockCards}{" "}
        North Salinas cards, and they get the first claim on their category
        for those cards, ahead of new advertisers, when they claim it within
        the window we state in writing when the next card opens.
      </p>

      <h3>9. Honest limits</h3>
      <p>
        No honest mailer can promise a number of calls, scans, leads, or
        sales; results depend mostly on your offer. Our responsibility for a
        spot is limited to what you paid us for that spot. Questions about
        these terms: email{" "}
        <a href="mailto:hello@californiamailer.com">
          hello@californiamailer.com
        </a>{" "}
        or call <a href="tel:+18317896052">(831) 789-6052</a> before you pay.
      </p>
      <p className="cm-fine">
        These terms cover the North Salinas pilot only. Every other area is
        interest only today, and any future card gets its own published terms
        before it sells.
      </p>
    </section>
  );
}
