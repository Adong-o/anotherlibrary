// Offline stand-ins for the Unsplash photos, used by the browser checks and screenshots.
// The real site hotlinks images.unsplash.com; the build machine may have no internet, so tools answer those requests
// with a neutral gradient picture (same ratio, a different hue per photo) and everything else goes through untouched.
export async function stubPhotos(page) {
  await page.setRequestInterception(true);
  page.on('request', (req) => {
    const u = req.url();
    if (!/^https:\/\/images\.unsplash\.com\//.test(u)) { req.continue(); return; }
    let n = 0; for (const ch of u.split('?')[0]) n = (n * 31 + ch.charCodeAt(0)) >>> 0;
    const hue = n % 360;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="800" viewBox="0 0 1200 800"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="hsl(${hue} 26% 52%)"/><stop offset="1" stop-color="hsl(${(hue + 40) % 360} 30% 24%)"/></linearGradient></defs><rect width="1200" height="800" fill="url(#g)"/><path d="M0 560 L260 380 L470 520 L720 300 L1010 520 L1200 420 V800 H0Z" fill="hsl(${hue} 24% 14% / .5)"/><circle cx="930" cy="190" r="70" fill="hsl(${(hue + 30) % 360} 60% 82% / .5)"/></svg>`;
    req.respond({ status: 200, contentType: 'image/svg+xml', body: svg });
  });
}
