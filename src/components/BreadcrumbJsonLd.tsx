interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function BreadcrumbJsonLd({ items }: { items: BreadcrumbItem[] }) {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://razorblink-technology.vercel.app";

  const list = [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: baseUrl,
    },
    ...items.map((crumb, idx) => ({
      "@type": "ListItem",
      position: idx + 2,
      name: crumb.label,
      ...(crumb.href ? { item: `${baseUrl}${crumb.href}` } : {}),
    })),
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: list,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
