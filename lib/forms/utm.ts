import type { UTMFields } from "../../types/forms";

export function emptyUtmFields(): UTMFields {
  return {
    utm_source: "",
    utm_medium: "",
    utm_campaign: "",
    utm_term: "",
    utm_content: "",
  };
}

export function parseUtmParams(input: string): UTMFields {
  const url = new URL(input);

  return {
    utm_source: url.searchParams.get("utm_source") ?? "",
    utm_medium: url.searchParams.get("utm_medium") ?? "",
    utm_campaign: url.searchParams.get("utm_campaign") ?? "",
    utm_term: url.searchParams.get("utm_term") ?? "",
    utm_content: url.searchParams.get("utm_content") ?? "",
  };
}
