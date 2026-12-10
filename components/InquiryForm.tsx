"use client";

import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import Select from "@/components/site/Select";

const STORITVE = [
  "Elektroinštalacije",
  "Hišne inštalacije",
  "Industrijske inštalacije",
  "Električne polnilnice",
  "Prenova elektroinštalacij",
  "Električne omarice",
  "Meritve elektroinštalacij",
  "Razsvetljava",
  "Pametne inštalacije",
  "Montaža vtičnic, stikal in varovalk",
  "Elektro vzdrževanje",
  "Drugo",
];

const LEADS_API_URL = "https://www.obrtio.si/api/forms/5c048e51-040c-4ffb-90d7-1981436f42bb/submissions";

export default function InquiryForm({
  intro,
  note,
  id = "povprasevanje",
  defaultService = "",
}: {
  intro: string;
  note: string;
  id?: string;
  defaultService?: string;
}) {
  const [f, setF] = useState({
    ime: "",
    tel: "",
    email: "",
    lokacija: "",
    storitev: STORITVE.includes(defaultService) ? defaultService : "",
    opis: "",
    privacyConsent: false,
    marketingConsent: false,
  });
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const formStartedAt = useRef<number | null>(null);

  const set =
    (k: "ime" | "tel" | "email" | "lokacija" | "opis") =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      formStartedAt.current ??= Date.now();
      setF((prev) => ({ ...prev, [k]: e.target.value }));
      setError(null);
    };

  const setCheckbox = (k: "privacyConsent" | "marketingConsent") => (e: ChangeEvent<HTMLInputElement>) => {
    formStartedAt.current ??= Date.now();
    setF((prev) => ({ ...prev, [k]: e.target.checked }));
    setError(null);
  };

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!f.ime.trim() || !f.tel.trim() || !f.email.trim() || !f.storitev || !f.opis.trim() || !f.privacyConsent) {
      setError("Prosimo, izpolnite vsa obvezna polja.");
      return;
    }
    setSubmitting(true);
    setError(null);
    try {
      const formData = new FormData();
      formData.set("name", f.ime);
      formData.set("phone", f.tel);
      formData.set("email", f.email);
      formData.set("location", f.lokacija);
      formData.set("service", f.storitev);
      formData.set("message", f.opis);
      formData.set("privacyConsent", "on");
      formData.set("website", "");
      formData.set("formStartedAt", String(formStartedAt.current ?? Date.now()));
      if (f.marketingConsent) formData.set("marketingConsent", "on");

      const res = await fetch(LEADS_API_URL, { method: "POST", body: formData });
      const data = await res.json().catch(() => null);
      if (res.ok) {
        setSent(true);
        return;
      }
      if (res.status === 429) {
        setError("Enako povpraševanje z iste številke je bilo že oddano v zadnjih 2 minutah.");
      } else if (res.status === 403) {
        setError("Prišlo je do napake pri pošiljanju. Prosimo, kontaktirajte nas neposredno.");
      } else {
        setError(data?.message ?? "Povpraševanja trenutno ni bilo mogoče poslati.");
      }
    } catch {
      setError("Prišlo je do napake pri pošiljanju. Prosimo, poskusite znova.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div id={id} className="form-card">
      {!sent ? (
        <>
          <h3 className="form-card__title">Pošljite povpraševanje</h3>
          <p className="form-card__intro">{intro}</p>
          <form className="form" onSubmit={submit} noValidate>
            <div className="form-grid">
              <label className="field">
                <span>Ime in priimek *</span>
                <input type="text" value={f.ime} onChange={set("ime")} placeholder="Janez Novak" required autoComplete="name" />
              </label>
              <label className="field">
                <span>Telefonska številka *</span>
                <input type="tel" value={f.tel} onChange={set("tel")} placeholder="040 000 000" required autoComplete="tel" />
              </label>
            </div>
            <div className="form-grid">
              <label className="field">
                <span>E-mail naslov *</span>
                <input type="email" value={f.email} onChange={set("email")} placeholder="ime@email.si" required autoComplete="email" />
              </label>
              <label className="field">
                <span>Lokacija izvedbe</span>
                <input
                  type="text"
                  value={f.lokacija}
                  onChange={set("lokacija")}
                  placeholder="npr. Maribor, Tezno"
                  autoComplete="address-level2"
                />
              </label>
            </div>
            <div className="field">
              <Select
                label="Vrsta storitve *"
                value={f.storitev}
                options={STORITVE}
                placeholder="Izberite storitev"
                required
                onChange={(v) => {
                  formStartedAt.current ??= Date.now();
                  setF((prev) => ({ ...prev, storitev: v }));
                  setError(null);
                }}
              />
            </div>
            <label className="field">
              <span>Kratek opis projekta *</span>
              <textarea
                value={f.opis}
                onChange={set("opis")}
                rows={3}
                placeholder="Na kratko opišite, kaj želite urediti …"
                required
              />
            </label>
            <label className="consent">
              <input type="checkbox" checked={f.privacyConsent} onChange={setCheckbox("privacyConsent")} required />
              <span>Strinjam se z obdelavo podatkov za namen obravnave povpraševanja. *</span>
            </label>
            <label className="consent">
              <input type="checkbox" checked={f.marketingConsent} onChange={setCheckbox("marketingConsent")} />
              <span>Želim prejemati obvestila o akcijah, novostih in posebnih ponudbah.</span>
            </label>
            {error && (
              <div className="form__error" role="alert" aria-live="polite">
                {error}
              </div>
            )}
            <button type="submit" className="btn btn--amber" disabled={submitting} style={{ opacity: submitting ? 0.7 : 1 }}>
              <span>{submitting ? "Pošiljanje …" : "Pošlji povpraševanje"}</span>
              <span className="btn__box" aria-hidden="true">
                <ArrowUpRight size={18} strokeWidth={2.2} />
              </span>
            </button>
            <p className="form__note">{note}</p>
          </form>
        </>
      ) : (
        <div className="form-done" role="status">
          <span className="card__icon" aria-hidden="true">
            <Check size={22} strokeWidth={2.6} />
          </span>
          <h2>Hvala za povpraševanje</h2>
          <p>Vaše sporočilo smo prejeli in vas bomo kontaktirali v najkrajšem možnem času.</p>
        </div>
      )}
    </div>
  );
}
