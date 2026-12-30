import React, { useEffect, useState } from 'react';
import { NavLink } from './NavLink.tsx';

type Item = { slug: string; title: string; subtitle?: string };

/** Home page list of the site's own newest articles. */
export const LatestGuides: React.FC<{ onOpenArticleBySlug: (slug: string) => void }> = ({ onOpenArticleBySlug }) => {
  const [items, setItems] = useState<Item[]>([]);

  useEffect(() => {
    let alive = true;
    fetch('/api/editorial/articles?limit=9')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (alive && d?.items) setItems(d.items);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  if (items.length === 0) return null;

  return (
    <section aria-labelledby="latest-guides-heading" className="space-y-4">
      <h2 id="latest-guides-heading" className="text-xl font-bold font-editorial text-slate-950 dark:text-white">
        Latest guides and fact checks
      </h2>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((a) => (
          <li key={a.slug}>
            <NavLink
              to={`/article/${a.slug}`}
              onNavigate={() => onOpenArticleBySlug(a.slug)}
              className="block h-full bg-white dark:bg-slate-900 border border-stone-200 dark:border-slate-800 rounded-xl p-4 hover:border-blue-400 transition-colors"
            >
              <h3 className="text-sm font-bold font-editorial text-slate-950 dark:text-white leading-snug mb-1">{a.title}</h3>
              {a.subtitle && <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-2">{a.subtitle}</p>}
            </NavLink>
          </li>
        ))}
      </ul>
    </section>
  );
};
