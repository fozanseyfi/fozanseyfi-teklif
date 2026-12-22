/**
 * Miktar biçimi (BoQ, P-BoQ, keşif çıktıları):
 * - 1'den küçük (ör. MW birimli konstrüksiyon 0,02125): en fazla 5 ondalık, sondaki sıfırlar atılır —
 *   aksi hâlde "0,02 × birim fiyat" tutarı tutmaz görünür
 * - 100'den küçük: 2 ondalık
 * - diğerleri: tam sayı
 */
export function fmtQty(n: number): string {
  if (!Number.isFinite(n)) return "0";
  const abs = Math.abs(n);
  if (abs > 0 && abs < 1) {
    return n.toLocaleString("tr-TR", { minimumFractionDigits: 2, maximumFractionDigits: 5 });
  }
  const d = abs < 100 ? 2 : 0;
  return n.toLocaleString("tr-TR", { minimumFractionDigits: d, maximumFractionDigits: d });
}
