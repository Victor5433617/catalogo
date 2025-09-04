import { Product } from "@/types/product";

export const products: Product[] = [
  {
    id: "p1",
    nombre: "Sillón Verona",
    descripcion: "Sillón de 3 cuerpos, tapizado premium.",
    imagenes: [
      "https://picsum.photos/seed/sillon1/800/600",
      "https://picsum.photos/seed/sillon2/800/600",
      "https://picsum.photos/seed/sillon3/800/600",
    ],
    precioContado: 3000000,
    precioCuotas: { cuotas: 18, montoCuota: 197500 },
    categoria: "Muebles",
  },
  {
    id: "p2",
    nombre: "Celular Álamo X",
    descripcion: "128GB, cámara dual, 5000mAh.",
    imagenes: [
      "https://picsum.photos/seed/phone1/800/600",
      "https://picsum.photos/seed/phone2/800/600",
      "https://picsum.photos/seed/phone3/800/600",
    ],
    precioContado: 2500000,
    precioCuotas: { cuotas: 18, montoCuota: 165000 },
    categoria: "Tecnología",
  },
  {
    id: "p3",
    nombre: "Lavarropas Aqua 9kg",
    descripcion: "Carga frontal, 12 programas.",
    imagenes: [
      "https://picsum.photos/seed/wash1/800/600",
      "https://picsum.photos/seed/wash2/800/600",
      "https://picsum.photos/seed/wash3/800/600",
    ],
    precioContado: 4200000,
    precioCuotas: { cuotas: 18, montoCuota: 275000 },
    categoria: "Electrodomésticos",
  },
];
