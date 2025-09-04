export const nfPY = new Intl.NumberFormat("es-PY");
export const formatGs = (n: number) => `Gs. ${nfPY.format(n)}`;
