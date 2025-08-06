export function esBisiesto(anio:number) {
  if (anio < 0) {
    return 'numero debe mayor a 0';
  }
    return (anio % 4 === 0 && anio % 100 !== 0) || (anio % 400 === 0);
  }