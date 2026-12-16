import { categories, componentsRoot } from "./catalog";
import { docsHref } from "./blocks";

export function ComponentIndex() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {categories.map((category) => (
        <div key={category.name} className="rounded-md border border-border p-4">
          <p className="text-sm text-muted-foreground">{category.items.length} components</p>
          <h3 className="mt-1 text-lg font-bold">{category.name}</h3>
          <p className="mt-1">{category.job}</p>
          <ul className="mt-4 flex flex-wrap gap-2">
            {category.items.map((item) => (
              <li key={item}>
                <a
                  href={docsHref(`${componentsRoot}/${category.name}/${item}`)}
                  target="_top"
                  className="inline-flex h-8 items-center rounded-pill border border-border-strong px-3 text-sm text-link outline-none transition-colors hover:bg-primary-subtle focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
