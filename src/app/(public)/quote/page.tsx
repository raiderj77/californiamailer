import QuoteForm from "./QuoteForm";
import { resolveQuoteInitial, type QuoteSearchParams } from "./quote-initial";

export default async function QuotePage({
  searchParams,
}: {
  searchParams: Promise<QuoteSearchParams>;
}) {
  const initial = resolveQuoteInitial(await searchParams);
  return <QuoteForm key={JSON.stringify([initial.serviceType, initial.city])} initial={initial} />;
}
