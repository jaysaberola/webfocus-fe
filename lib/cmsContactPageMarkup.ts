import { buildCmsContactFormMarkup } from "@/lib/cmsContactFormMarkup";
import { WEBFOCUS_OFFICE, buildWebfocusMapEmbedHtml } from "@/lib/webfocusOffice";

const iconWrap =
  "width:40px;height:40px;border-radius:12px;background:rgba(37,99,235,.1);color:#2563eb;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;font-size:16px;";

function officeInfoRow(iconClass: string, label: string, bodyHtml: string) {
  return `
    <div style="display:flex;gap:14px;align-items:flex-start;margin-bottom:18px;">
      <span style="${iconWrap}" aria-hidden="true"><i class="${iconClass}"></i></span>
      <div style="min-width:0;">
        <span style="display:block;font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase;color:#64748b;margin-bottom:4px;">${label}</span>
        <div style="margin:0;font-size:15px;line-height:1.65;color:#0f172a;">${bodyHtml}</div>
      </div>
    </div>`;
}

export function buildCmsOfficeInfoCard(options?: { compact?: boolean }) {
  const compact = options?.compact === true;
  const addressHtml = WEBFOCUS_OFFICE.addressLines.map((line) => `${line}<br/>`).join("");

  return `
    <section style="padding:${compact ? "22px" : "26px"};border-radius:18px;background:#fff;border:1px solid rgba(148,163,184,.35);box-shadow:0 1px 2px rgba(15,23,42,.04);">
      <h2 style="margin:0 0 18px;font-size:1.05rem;font-weight:700;color:#0f172a;">Our Office</h2>
      ${officeInfoRow("fa-solid fa-location-dot", "Address", addressHtml)}
      ${officeInfoRow(
        "fa-solid fa-phone",
        "Phone",
        `<a href="${WEBFOCUS_OFFICE.phoneHref}" style="color:#2563eb;text-decoration:none;font-weight:600;">${WEBFOCUS_OFFICE.phone}</a>`
      )}
      ${officeInfoRow(
        "fa-solid fa-envelope",
        "Email",
        `<a href="mailto:${WEBFOCUS_OFFICE.email}" style="color:#2563eb;text-decoration:none;font-weight:600;">${WEBFOCUS_OFFICE.email}</a>`
      )}
    </section>`;
}

export function buildCmsOfficeHoursCard() {
  return `
    <section style="padding:18px 20px;border-radius:18px;background:linear-gradient(180deg,#eff6ff,#fff);border:1px solid rgba(37,99,235,.15);">
      <strong style="display:block;margin-bottom:6px;font-size:14px;color:#1e3a8a;">Business Hours</strong>
      <p style="margin:0;font-size:14px;line-height:1.65;color:#475569;">${WEBFOCUS_OFFICE.hours}</p>
    </section>`;
}

export function buildCmsMapCard(options?: { minHeight?: number }) {
  const minH = options?.minHeight ?? 300;
  return `
    <section aria-label="Office map" style="overflow:hidden;border-radius:18px;background:#fff;border:1px solid rgba(148,163,184,.35);box-shadow:0 1px 2px rgba(15,23,42,.04);min-height:${minH}px;">
      ${buildWebfocusMapEmbedHtml({ height: minH, borderRadius: "0" })}
    </section>`;
}

/** Recommended Contact Us CMS page — hero, office column, map + live inquiry form. */
export function buildDefaultContactUsCmsPageHtml(): string {
  const formCard = `<div style="padding:28px;border-radius:18px;background:#fff;border:1px solid rgba(148,163,184,.35);box-shadow:0 12px 32px rgba(15,23,42,.06);">${buildCmsContactFormMarkup()}</div>`;

  return `
<div
  class="public-contact cms-contact-page"
  data-cms-contact-page="1"
  data-cms-contact-template="official-map"
  style="font-family:Inter,Segoe UI,sans-serif;color:#0f172a;background:radial-gradient(circle at 12% -8%,rgba(37,99,235,.07) 0%,transparent 42%),radial-gradient(circle at 88% 0%,rgba(234,88,12,.05) 0%,transparent 38%),#f4f7fb;padding:28px 20px 48px;"
>
  <div style="max-width:1180px;margin:0 auto;">
    <header style="position:relative;margin-bottom:28px;border-radius:20px;background:linear-gradient(180deg,#fff 0%,#f8fbff 100%);border:1px solid rgba(148,163,184,.35);box-shadow:0 16px 40px rgba(15,23,42,.07);overflow:hidden;">
      <div style="height:5px;background:linear-gradient(90deg,#021845 0%,#2563eb 42%,#ea580c 100%);" aria-hidden="true"></div>
      <div style="padding:28px 28px 26px;">
        <span style="display:inline-flex;margin-bottom:10px;padding:5px 12px;border-radius:999px;background:rgba(234,88,12,.1);border:1px solid rgba(234,88,12,.22);color:#c2410c;font-size:11px;font-weight:800;letter-spacing:.14em;text-transform:uppercase;">${WEBFOCUS_OFFICE.company}</span>
        <h1 style="margin:0 0 10px;font-size:clamp(28px,4vw,36px);font-weight:700;letter-spacing:-.03em;line-height:1.1;color:#0f172a;">Contact Us</h1>
        <p style="margin:0;max-width:42rem;font-size:15px;line-height:1.65;color:#64748b;">Reach our Pasig office for sales inquiries, customer support, partnerships, or general questions. Our team will respond as soon as possible.</p>
      </div>
    </header>

    <div style="display:flex;flex-wrap:wrap;gap:24px;align-items:flex-start;">
      <aside style="flex:1 1 300px;max-width:360px;display:grid;gap:16px;min-width:280px;">
        ${buildCmsOfficeInfoCard()}
        ${buildCmsOfficeHoursCard()}
        <a href="${WEBFOCUS_OFFICE.mapDirectionsUrl}" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:12px 18px;border-radius:999px;background:#0f172a;color:#fff;font-weight:700;font-size:14px;text-decoration:none;">
          <i class="fa-solid fa-diamond-turn-right" aria-hidden="true"></i>
          Get directions
        </a>
      </aside>

      <div style="flex:1 1 420px;min-width:min(100%,320px);display:grid;gap:20px;">
        ${buildCmsMapCard({ minHeight: 320 })}
        ${formCard}
      </div>
    </div>
  </div>
</div>`.trim();
}