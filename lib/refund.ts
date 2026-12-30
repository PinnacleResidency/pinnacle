import type { LegalSection } from "@/lib/legal"

export const refundUpdatedOn = "Updated on 16th December, 2026"

export const refundIntro =
  "Strategy sessions can be rescheduled or refunded within the windows below. Once work on a petition has started, fees reflect time and expertise already delivered and are handled as described in Section 3. Refunds never depend on the outcome of an immigration decision."

export const refundSections: readonly LegalSection[] = [
  {
    n: 1,
    title: "Strategy Sessions",
    blocks: [
      {
        type: "labeled-list",
        intro: "The strategy session is a one time, 60 minute paid consultation.",
        items: [
          {
            label: "Cancellation with a full refund.",
            body: "If you cancel at least 24 hours before your scheduled session, you will receive a full refund, or you may choose to reschedule at no charge.",
          },
          {
            label: "Late cancellation.",
            body: "If you cancel less than 24 hours before your session, the fee is nonrefundable, though we may allow one reschedule at our discretion.",
          },
          {
            label: "Missed session.",
            body: "If you do not attend your session without notice, the fee is nonrefundable.",
          },
          {
            label: "Rescheduling.",
            body: "You may reschedule once at no charge with at least 24 hours notice. Additional reschedules may require a new booking.",
          },
          {
            label: "If we cancel.",
            body: "If we need to cancel or cannot hold your session, we will offer a new time or a full refund, whichever you prefer.",
          },
        ],
      },
    ],
  },
  {
    n: 2,
    title: "Technical Problems",
    blocks: [
      {
        type: "p",
        text: "If a technical issue on our side prevents the session from taking place or being completed, we will reschedule at no charge or refund the fee. Issues on your side, such as connectivity or equipment, are not grounds for a refund, though we will make reasonable efforts to reschedule.",
      },
    ],
  },
  {
    n: 3,
    title: "Petition Support and Other Services",
    blocks: [
      {
        type: "labeled-list",
        intro:
          "Fees for evidence strategy, drafting, and petition preparation are set out in your service agreement, and the refund terms there apply to that service. Unless your agreement says otherwise:",
        items: [
          {
            label: "Before work begins.",
            body: "If you cancel before we begin substantive work, you may receive a refund of the fees paid, less any amounts already earned for time spent and any third party costs already incurred.",
          },
          {
            label: "After work begins.",
            body: "Once drafting or strategy work has started, fees are earned in proportion to the work completed. Completed milestones are nonrefundable. Fees for milestones not yet started may be refunded.",
          },
          {
            label: "Delivered materials.",
            body: "Fees for documents already delivered to you are nonrefundable.",
          },
        ],
      },
    ],
  },
  {
    n: 4,
    title: "Digital Products and Guides",
    blocks: [
      {
        type: "p",
        text: "Digital products such as guides and templates are delivered immediately and cannot be returned. They are nonrefundable once access has been provided, except where a refund is required by law or where the product is materially different from its description or fails to be delivered.",
      },
    ],
  },
  {
    n: 5,
    title: "No Refunds Based on Outcomes",
    blocks: [
      {
        type: "p",
        text: "Immigration decisions are made by government authorities and are outside our control. Refunds are not available because a petition is denied, delayed, or receives a request for evidence, or because your plans or circumstances change after services have been delivered. Government filing and premium processing fees are paid to the government, are not paid to Pinnacle, and are not refundable by us.",
      },
    ],
  },
  {
    n: 6,
    title: "How to Request a Refund",
    blocks: [
      {
        type: "p",
        text: "Email info@pinnacleresidency.com with your name, the email used at booking, the service purchased, and the reason for your request. We aim to respond within 3 business days. Approved refunds are returned to your original payment method within 7 to 10 business days, depending on your bank or card provider. Currency conversion differences and payment processor fees may affect the final amount received.",
      },
    ],
  },
  {
    n: 7,
    title: "Chargebacks",
    blocks: [
      {
        type: "p",
        text: "Please contact us before disputing a charge with your bank or card provider so we can resolve it directly. Where a chargeback is filed for a service that was delivered, we may provide records of the service to the payment provider.",
      },
    ],
  },
  {
    n: 8,
    title: "Changes to This Policy",
    blocks: [
      {
        type: "p",
        text: "We may update this policy from time to time. The version in effect when you purchased applies to that purchase.",
      },
    ],
  },
]
