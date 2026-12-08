import { defaultLocale, hasLocale } from "./[lang]/content";

// Sends visitors of "/" to the language their browser prefers.
export function GET(request: Request) {
  const header = request.headers.get("accept-language") ?? "";
  const preferred = header
    .split(",")
    .map((part) => part.split(";")[0].trim().slice(0, 2).toLowerCase())
    .find(hasLocale);

  return new Response(null, {
    status: 307,
    headers: {
      Location: `/${preferred ?? defaultLocale}`,
      Vary: "Accept-Language",
      "Cache-Control": "private, no-store",
    },
  });
}
