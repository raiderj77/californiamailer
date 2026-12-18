export type QuoteSearchParams = Record<string, string | string[] | undefined>;

type QuoteService = "coop" | "eddm" | "design" | "solo";

export type QuoteInitial = {
  serviceType: QuoteService;
  city: string;
  quantity: string;
};

function first(value: QuoteSearchParams[string]) {
  return Array.isArray(value) ? value[0] : value;
}

export function resolveQuoteInitial(params: QuoteSearchParams): QuoteInitial {
  const value = first(params.service);
  const serviceType: QuoteService =
    value === "eddm" || value === "design" || value === "solo" ? value : "coop";

  return {
    serviceType,
    city: first(params.area)?.slice(0, 80) ?? "",
    quantity: serviceType === "coop" ? "1" : "2500",
  };
}
