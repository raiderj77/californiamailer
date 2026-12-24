import type { Metadata } from "next";
import QuoteForm from "./QuoteForm";
import { resolveQuoteInitial, type QuoteSearchParams } from "./quote-initial";

const EDDM_DESCRIPTION =
  "Request a written quote for a postcard featuring only your business, on selected carrier routes in California.";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<QuoteSearchParams>;
}): Promise<Metadata> {
  const params = await searchParams;
  const service = Array.isArray(params.service)
    ? params.service[0]
    : params.service;
  if (service !== "eddm") return {};
  return {
    description: EDDM_DESCRIPTION,
    openGraph: {
      title: "CaliforniaMailer",
      description: EDDM_DESCRIPTION,
      url: "https://californiamailer.com/quote?service=eddm",
      siteName: "CaliforniaMailer",
      images: [
        {
          url: "/og-eddm-quote.png",
          width: 1200,
          height: 630,
          alt: "CaliforniaMailer",
        },
      ],
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: "CaliforniaMailer",
      description: EDDM_DESCRIPTION,
      images: ["/og-eddm-quote.png"],
    },
  };
}

export default async function QuotePage({
  searchParams,
}: {
  searchParams: Promise<QuoteSearchParams>;
}) {
  const initial = resolveQuoteInitial(await searchParams);
  return <QuoteForm key={JSON.stringify([initial.serviceType, initial.city, initial.category])} initial={initial} />;
}
