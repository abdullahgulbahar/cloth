/**
 * Print-only document header: shop name, report title, filter meta and a
 * generated-at stamp. Hidden on screen (`print:block`), so the printed /
 * "Save as PDF" output looks like a document instead of a web page.
 */
export function PrintHeader({
  shopName,
  title,
  meta = [],
  footer,
}: {
  shopName: string;
  title: string;
  meta?: Array<[string, string]>;
  footer?: string;
}) {
  return (
    <div className="hidden print:block">
      <div className="flex items-start justify-between gap-4 border-b border-zinc-400 pb-2">
        <div>
          <p className="text-xs uppercase tracking-wide text-zinc-600">{shopName}</p>
          <h2 className="text-lg font-semibold">{title}</h2>
        </div>
        {footer ? <p className="text-xs text-zinc-600">{footer}</p> : null}
      </div>
      {meta.length > 0 ? (
        <dl className="mt-2 flex flex-wrap gap-x-6 gap-y-1 text-xs">
          {meta.map(([key, value]) => (
            <div key={key} className="flex gap-1">
              <dt className="text-zinc-600">{key}:</dt>
              <dd className="font-medium">{value}</dd>
            </div>
          ))}
        </dl>
      ) : null}
    </div>
  );
}
