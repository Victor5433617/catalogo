export type InstallmentPlan = {
  cuotas: number;      // p.ej. 18
  montoCuota: number;  // p.ej. 197500
};

export type Product = {
  id: string;
  nombre: string;
  descripcion?: string;
  imagenes: string[];         // min. 3 URLs
  precioContado: number;      // p.ej. 3000000
  precioCuotas?: InstallmentPlan;
  categoria?: string;
};
