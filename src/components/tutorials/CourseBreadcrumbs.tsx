import Link from "next/link";
import JsonLd from "@/components/JsonLd";
import { SITE_URL } from "@/app/site-config";

type Breadcrumb = { label: string; path: string };

export default function CourseBreadcrumbs({ items }: { items: Breadcrumb[] }) {
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.label,
          item: new URL(item.path, SITE_URL).toString(),
        })),
      }} />
      <nav className="course-breadcrumbs" aria-label="Breadcrumb">
        <ol>
          {items.map((item, index) => (
            <li key={item.path}>
              {index > 0 && <span aria-hidden="true"> / </span>}
              {index === items.length - 1
                ? <span aria-current="page">{item.label}</span>
                : <Link href={item.path}>{item.label}</Link>}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
