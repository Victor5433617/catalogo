"use client";

import Image from "next/image";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatGs } from "@/lib/format";
import { Product } from "@/types/product";

export default function ProductCard({ product }: { product: Product }) {
  const [active, setActive] = useState(0);
  const { nombre, descripcion, imagenes, precioContado, precioCuotas, categoria } = product;

  return (
    <Card className="rounded-2xl shadow-md hover:shadow-xl transition-all">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between gap-2">
          <CardTitle className="text-lg">{nombre}</CardTitle>
          {categoria && <Badge variant="secondary">{categoria}</Badge>}
        </div>
        {descripcion && <p className="text-sm text-muted-foreground mt-1">{descripcion}</p>}
      </CardHeader>

      <CardContent className="space-y-3">
        {/* Imagen principal */}
        <div className="relative w-full aspect-[4/3] overflow-hidden rounded-xl">
          <Image
            src={imagenes[active]}
            alt={nombre}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 33vw"
            priority={false}
          />
        </div>

        {/* Miniaturas (3) */}
        <div className="grid grid-cols-3 gap-2">
          {imagenes.slice(0, 3).map((src, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`relative aspect-video rounded-lg overflow-hidden border
              ${active === i ? "border-primary" : "border-transparent"}`}
              aria-label={`Ver imagen ${i + 1}`}
            >
              <Image src={src} alt={`${nombre} ${i + 1}`} fill className="object-cover" />
            </button>
          ))}
        </div>

        {/* Precios */}
        <div className="mt-1">
          <p className="text-base font-medium">
            Al contado: <span className="font-semibold">{formatGs(precioContado)}</span>
          </p>
          {precioCuotas && (
            <p className="text-sm text-muted-foreground">
              En cuotas: {precioCuotas.cuotas} de{" "}
              <span className="font-semibold">{formatGs(precioCuotas.montoCuota)}</span>
            </p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
