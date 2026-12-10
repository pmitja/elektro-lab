import { EMAIL, NAME, OBMOCJA, SITE_URL, TELEFON } from "@/lib/site";
import { SERVICES, serviceHref, type ServicePage } from "@/lib/services";

// Full text of every service page as one Markdown document for AI assistants.
export const dynamic = "force-static";

const join = (t: { before: string; accent: string; after: string }) =>
  `${t.before}${t.accent}${t.after}`;

function service(s: ServicePage) {
  return [
    `## ${s.name}`,
    "",
    `URL: ${SITE_URL}${serviceHref(s.slug)}`,
    "",
    s.heroText,
    "",
    s.statement,
    "",
    `### ${join(s.when.title)}`,
    "",
    s.when.lead,
    "",
    ...s.when.items.map((i) => `- **${i.naslov}**: ${i.tekst}`),
    "",
    `### ${join(s.includes.title)}`,
    "",
    s.includes.lead,
    "",
    ...s.includes.items.map((i) => `- ${i}`),
    "",
    "### Kako poteka",
    "",
    ...s.steps.map((st, i) => `${i + 1}. **${st.naslov}**: ${st.tekst}`),
    "",
    `### ${s.prep.title}`,
    "",
    ...s.prep.items.map((i) => `- ${i}`),
    "",
    "### Pogosta vprašanja",
    "",
    ...s.faq.flatMap((f) => [`**${f.q}**`, "", f.a, ""]),
  ].join("\n");
}

export function GET() {
  const body = [
    `# ${NAME}: električar Maribor in okolica`,
    "",
    `${NAME} je električar iz Maribora. Delamo za domove in podjetja na območju: ${OBMOCJA.join(", ")}.`,
    "",
    `Telefon: ${TELEFON} · E-pošta: ${EMAIL} · Povpraševanje: ${SITE_URL}/kontakt`,
    "",
    ...SERVICES.map(service),
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
