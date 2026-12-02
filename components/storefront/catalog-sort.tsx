"use client";

export function CatalogSort({ order, fields }: { order: string; fields: [string, string][] }) {
  return (
    <form action="/catalogo" className="flex flex-wrap items-center gap-2">
      {fields.map(([key, value], index) => <input key={index} type="hidden" name={key} value={value} />)}
      <label className="flex items-center gap-2 text-sm font-semibold text-muted">
        Ordenar por
        <select name="orden" defaultValue={order} className="ui-field w-auto text-sm text-brand"
          onChange={(event) => event.currentTarget.form?.requestSubmit()}>
          <option value="relevancia">Nombre (A–Z)</option>
          <option value="precio-asc">Menor precio</option>
          <option value="precio-desc">Mayor precio</option>
        </select>
      </label>
      <noscript><button type="submit" className="ui-action" data-tone="secondary">Ordenar</button></noscript>
    </form>
  );
}
