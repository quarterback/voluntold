// Renders the LinkedIn backgrounds to docs/brand/linkedin: a field of dots,
// one per person, dim while they wait and marigold once they're put to work.
// They carry no words. Run: node scripts/make-linkedin.mjs
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
const here = dirname(fileURLToPath(import.meta.url));

let chromium;
for (const spec of ['playwright', '/opt/node-tools/node_modules/playwright/index.js']) {
  try {
    const mod = await import(spec);
    chromium = mod.chromium ?? mod.default?.chromium;
    if (chromium) break;
  } catch {
    // try the next one
  }
}
if (!chromium) {
  console.error('Playwright not found. Install it, then run this again.');
  process.exit(1);
}
// A field of people as dots: most waiting (dim), many lit marigold, a few tangerine and white.
function field(w,h,gap,r,seed,clearX,clearY){
  let x0=seed; const rnd=()=>{x0=(x0*16807)%2147483647;return x0/2147483647;};
  let out='';
  for(let y=gap/2;y<h;y+=gap){for(let x=gap/2;x<w;x+=gap){
    // keep a clear corner for the profile photo or logo
    if(x<clearX && y>clearY) continue;
    const t=x/w; const p=rnd();
    // more lit toward the right, like people getting activated across the list
    let c='#3439C4';
    if(p< 0.10+0.55*t) c='#FFC531';
    if(p>0.965) c='#FF6B2C';
    if(p>0.94 && p<=0.965) c='#FFFFFF';
    out+=`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
  }}
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><rect width="${w}" height="${h}" fill="#1E22AA"/>${out}</svg>`;
}
(async()=>{const b=await chromium.launch();const O=join(here,'..','docs','brand','linkedin');
for (const [name,w,h,gap,r,cx,cy] of [['zeroback-profile-banner',1584,396,44,14,0,999],['zeroback-company-cover',1128,191,30,9.5,0,999]]){
  for (const sc of [1,2]){const p=await b.newPage({viewport:{width:w,height:h},deviceScaleFactor:sc});
  await p.setContent(`<html><body style="margin:0">${field(w,h,gap,r,7,cx,cy)}</body></html>`);
  await p.screenshot({path:`${O}/${name}${sc===2?'@2x':''}.png`});await p.close();}}
await b.close();})();
