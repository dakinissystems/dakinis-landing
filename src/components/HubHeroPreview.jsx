import { getHubProductLogo } from "@dakinissystems/shared-brand/hub-product-logos";
import ProductBrandLogo from "./ProductBrandLogo.jsx";

const MOCK_APPS = [
  { id: "one", productId: "dakinis-one", label: "Dakinis One" },
  { id: "finanzas", productId: "lifeflow", label: "Finanzas" },
  { id: "sa", productId: "streamautomator", label: "StreamAutomator" },
  { id: "akoe", productId: "akoenet", label: "AkoeNet" },
];

function SummaryCard({ label, value, hint, tone = "ok" }) {
  const toneClass =
    tone === "critical" ? "border-amber-400/40 bg-amber-400/10 text-amber-100" : "border-white/10 bg-white/5 text-gray-100";
  return (
    <div className={`min-w-0 rounded-lg border px-2 py-2 ${toneClass}`}>
      <p className="text-[10px] font-medium uppercase tracking-wide text-gray-400 md:text-[11px]">{label}</p>
      <p className="mt-0.5 text-base font-bold leading-none md:text-lg">{value}</p>
      {hint ? <p className="mt-1 truncate text-[10px] text-gray-500">{hint}</p> : null}
    </div>
  );
}

function HubMock({ labels, caption }) {
  const apps = MOCK_APPS.map((app) => ({
    ...app,
    label: labels?.apps?.[app.id] || labels?.[app.id] || getHubProductLogo(app.productId)?.alt || app.label,
  }));
  const summary = labels?.summary || [];
  const attention = labels?.attention;
  const ops = labels?.ops || [];

  return (
    <div className="w-full max-w-xl lg:max-w-none">
      <figure className="overflow-hidden rounded-2xl border border-white/15 bg-[#14141c] shadow-2xl shadow-black/40 ring-1 ring-white/10">
        <div className="flex items-center gap-2 border-b border-white/10 bg-[#1a1a24] px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-400/80" aria-hidden />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" aria-hidden />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" aria-hidden />
          <span className="ml-2 truncate text-xs text-gray-500">{labels?.windowTitle || "Dakinis Hub"}</span>
        </div>
        <div className="bg-gradient-to-br from-[#12141c] via-[#0f1117] to-[#16182a] p-4 md:p-5">
          <p className="text-xs text-gray-400">{labels?.greeting || "Buenos días"}</p>
          <h2 className="mt-0.5 text-sm font-semibold text-gray-100 md:text-base">
            {labels?.dateLine || labels?.miDia || "Mi día"}
          </h2>
          {labels?.org ? <p className="mt-0.5 text-[11px] text-cyan-400/90">{labels.org}</p> : null}

          {summary.length > 0 ? (
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {summary.map((card) => (
                <SummaryCard
                  key={card.label}
                  label={card.label}
                  value={card.value}
                  hint={card.hint}
                  tone={card.tone}
                />
              ))}
            </div>
          ) : null}

          {attention ? (
            <div className="mt-3 rounded-lg border border-amber-400/30 bg-amber-400/5 px-3 py-2">
              <p className="text-[10px] font-semibold uppercase tracking-wider text-amber-200/90">
                {attention.eyebrow || "Atención"}
              </p>
              <p className="mt-0.5 text-xs font-medium text-gray-100">{attention.title}</p>
              {attention.detail ? <p className="mt-0.5 text-[11px] text-gray-400">{attention.detail}</p> : null}
              {attention.cta ? (
                <p className="mt-1 text-[11px] font-semibold text-cyan-300">{attention.cta} →</p>
              ) : null}
            </div>
          ) : null}

          {ops.length > 0 ? (
            <div className="mt-3 grid grid-cols-2 gap-2">
              {ops.map((card) => (
                <article
                  key={card.title}
                  className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2.5"
                >
                  <h3 className="text-[11px] font-medium text-gray-400">{card.title}</h3>
                  <p className="mt-1 text-lg font-bold text-gray-100">{card.value}</p>
                  {card.status ? <p className="mt-0.5 text-[10px] text-gray-500">{card.status}</p> : null}
                  {card.action ? (
                    <p className="mt-1 text-[11px] font-semibold text-cyan-300">{card.action} →</p>
                  ) : null}
                </article>
              ))}
            </div>
          ) : (
            <div className="mt-3 grid grid-cols-3 gap-2">
              {(labels?.widgets || ["3 citas hoy", "2 alertas", "1 factura"]).map((w) => (
                <div
                  key={w}
                  className="rounded-lg border border-white/10 bg-white/5 px-2 py-2 text-center text-[10px] text-gray-300 md:text-xs"
                >
                  {w}
                </div>
              ))}
            </div>
          )}

          <p className="mb-2 mt-4 text-xs font-medium text-gray-500">{labels?.appsTitle || "Tus productos"}</p>
          <div className="grid grid-cols-4 gap-2">
            {apps.map((app) => (
              <div
                key={app.id}
                className="flex flex-col items-center gap-2 rounded-xl border border-white/10 bg-white/[0.03] px-2 py-3"
              >
                <ProductBrandLogo productId={app.productId} size={48} />
                <span className="text-center text-[10px] font-semibold leading-tight text-gray-100 md:text-xs">
                  {app.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </figure>
      {caption ? <figcaption className="mt-2 text-center text-xs text-gray-500 lg:text-left">{caption}</figcaption> : null}
    </div>
  );
}

/** Hub Mi día preview aligned with live HubOpsCenter (not a stale full-page screenshot). */
export default function HubHeroPreview({ labels, caption }) {
  return <HubMock labels={labels} caption={caption} />;
}
