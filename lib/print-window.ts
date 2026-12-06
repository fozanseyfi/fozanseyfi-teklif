/**
 * PDF / yazdırma çıktıları için yeni sekme açar.
 *
 * Sorun: Telefonda (özellikle ana ekrana eklenmiş uygulamada) window.open ile açılan sekmenin
 * adres çubuğu ve geri tuşu yoktur; baskı önizlemesi kapatılınca kullanıcı o sayfada kalır.
 * Çözüm: açılan sayfanın üstüne, yazdırmada görünmeyen ince bir çubuk eklenir:
 *   "← Geri dön"   → sekmeyi kapatır; kapanamıyorsa platformdaki sayfaya geri döner
 *   "Yazdır / PDF" → baskı penceresini yeniden açar
 */

const BAR_ID = "__print-bar";

/** Açılmış bir yazdırma penceresine geri dön / yazdır çubuğunu ekler. */
export function addPrintBar(w: Window, returnUrl: string = window.location.href) {
  const d = w.document;
  if (!d.body || d.getElementById(BAR_ID)) return;

  const style = d.createElement("style");
  style.textContent = `
#${BAR_ID}{position:sticky;top:0;z-index:2147483647;display:flex;align-items:center;gap:8px;
  padding:8px 12px;background:#0f172a;color:#e2e8f0;font:600 14px/1.2 system-ui,-apple-system,"Segoe UI",Arial,sans-serif;
  box-shadow:0 1px 0 rgba(0,0,0,.2)}
#${BAR_ID} button{appearance:none;border:1px solid #334155;background:#1e293b;color:#f8fafc;border-radius:6px;
  padding:9px 14px;font:inherit;cursor:pointer;min-height:40px}
#${BAR_ID} button.p{margin-left:auto;background:#059669;border-color:#059669}
#${BAR_ID} span{font-weight:500;color:#94a3b8;font-size:12.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
@media print{#${BAR_ID}{display:none!important}}`;
  d.head?.appendChild(style);

  const bar = d.createElement("div");
  bar.id = BAR_ID;

  const back = d.createElement("button");
  back.type = "button";
  back.textContent = "← Geri dön";
  back.onclick = () => {
    w.close();
    // Kapanmadıysa (bazı mobil tarayıcılar izin vermez) platformdaki sayfaya dön
    w.setTimeout(() => {
      if (!w.closed) w.location.href = returnUrl;
    }, 250);
  };

  const hint = d.createElement("span");
  hint.textContent = "Baskı önizlemesi";

  const print = d.createElement("button");
  print.type = "button";
  print.className = "p";
  print.textContent = "Yazdır / PDF";
  print.onclick = () => w.print();

  bar.append(back, hint, print);
  d.body.insertBefore(bar, d.body.firstChild);
}

/**
 * HTML'i yeni sekmede açar, üstüne geri dön çubuğunu ekler; `print` verilirse `delay` ms sonra
 * baskı penceresini açar (HTML kendi içinde otomatik yazdırıyorsa `print` verilmez).
 * Açılır pencere engellenirse null döner.
 */
export function openPrintWindow(html: string, opts: { print?: boolean; delay?: number } = {}): Window | null {
  const returnUrl = window.location.href;
  const w = window.open("", "_blank");
  if (!w) return null;
  w.document.open();
  w.document.write(html);
  w.document.close();
  addPrintBar(w, returnUrl);
  if (opts.print) setTimeout(() => w.print(), opts.delay ?? 300);
  return w;
}
