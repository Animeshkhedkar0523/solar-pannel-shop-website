"use client";

import Image from "next/image";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { WhatsAppIcon } from "@/components/WhatsAppFloat";
import { PRODUCTS, buildWhatsAppUrl, type ProductItem } from "@/data/site";

function ProductCard({ product }: { product: ProductItem }) {
  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        {product.badge ? (
          <Badge variant="navy" className="absolute top-3 left-3 shadow-md">
            {product.badge}
          </Badge>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-orange">
          {product.brand}
        </p>
        <h3 className="mt-1 font-heading text-xl font-bold text-navy">
          {product.name}
        </h3>
        <p className="mt-2 text-sm text-slate-600 leading-relaxed">
          {product.shortDesc}
        </p>

        <dl className="mt-5 grid grid-cols-2 gap-2.5 text-xs border-t border-slate-100 pt-4 flex-1">
          {product.specs.map((spec) => (
            <div
              key={spec.label}
              className="rounded-xl bg-surface p-2.5 border border-slate-200/80"
            >
              <dt className="text-[10px] uppercase tracking-wider text-slate-500">
                {spec.label}
              </dt>
              <dd className="mt-0.5 font-semibold text-navy">{spec.value}</dd>
            </div>
          ))}
        </dl>

        <a
          href={buildWhatsAppUrl(product.whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-whatsapp px-4 py-3 text-sm font-semibold text-white transition-all hover:brightness-95 shadow-sm"
        >
          <WhatsAppIcon className="h-4 w-4" />
          Enquire on WhatsApp
        </a>
      </div>
    </div>
  );
}

export function ProductsCatalog() {
  const panels = PRODUCTS.filter((p) => p.category === "panels");
  const inverters = PRODUCTS.filter((p) => p.category === "inverters");
  const batteries = PRODUCTS.filter((p) => p.category === "batteries");

  return (
    <Tabs defaultValue="panels" className="w-full">
      <div className="flex justify-center">
        <TabsList>
          <TabsTrigger value="panels">Solar Panels</TabsTrigger>
          <TabsTrigger value="inverters">SolaX Inverters</TabsTrigger>
          <TabsTrigger value="batteries">Battery Storage</TabsTrigger>
        </TabsList>
      </div>

      <TabsContent value="panels">
        <div className="grid gap-6 md:grid-cols-2">
          {panels.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </TabsContent>

      <TabsContent value="inverters">
        <div className="grid gap-6 md:grid-cols-2">
          {inverters.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </TabsContent>

      <TabsContent value="batteries">
        <div className="grid gap-6 md:grid-cols-2">
          {batteries.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </TabsContent>
    </Tabs>
  );
}
