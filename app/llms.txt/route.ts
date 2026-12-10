import { EMAIL, NAME, OBMOCJA, SITE_URL, TELEFON } from "@/lib/site";
import { SERVICES, serviceHref } from "@/lib/services";

// Plain-text summary of the site for AI assistants (https://llmstxt.org).
// Built from the same data as the pages, so it cannot drift from them.
export const dynamic = "force-static";

export function GET() {
  const body = [
    `# ${NAME}`,
    "",
    `> ${NAME} je električar iz Maribora. Izvajamo elektroinštalacije, prenove, električne omarice, razsvetljavo, pametne inštalacije in elektro vzdrževanje za domove in podjetja v Mariboru in okolici.`,
    "",
    `- Območje: ${OBMOCJA.join(", ")}`,
    `- Telefon: ${TELEFON}`,
    `- E-pošta: ${EMAIL}`,
    `- Povpraševanje: ${SITE_URL}/kontakt`,
    "",
    "## Storitve",
    "",
    ...SERVICES.map(
      (s) => `- [${s.name}](${SITE_URL}${serviceHref(s.slug)}): ${s.description}`,
    ),
    "",
    "## Podjetje",
    "",
    `- [O nas](${SITE_URL}/o-nas): kdo smo in kako delamo`,
    `- [Kontakt](${SITE_URL}/kontakt): telefon, e-pošta in obrazec za povpraševanje`,
    "",
    "## Optional",
    "",
    `- [Celotna vsebina storitev](${SITE_URL}/llms-full.txt): vse strani storitev z vprašanji in odgovori v enem dokumentu`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
