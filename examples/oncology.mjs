import { writeFileSync } from "node:fs";
import { figureSvg, plateHtml, pageHtml } from "../kit/iso-kit.mjs";
import { blobOf, blobSvg, BIO_CSS } from "../kit/blob.mjs";
import { bioAudit } from "../kit/bio-audit.mjs";
const esc = (v) => String(v).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
const projection = { origin: [0, 0], scale: 1 / Math.sqrt(1.6), azimuth: 90, elevation: 0 };
function blob(cx, cy, rx, ry, phase = 0, wobble = 0.03, tone = "mid") {
  const points = Array.from({ length: 60 }, (_, i) => {
    const a = (i * Math.PI) / 30,
      w = 1 + wobble * (Math.sin(3 * a + phase) + 0.5 * Math.cos(5 * a - phase));
    return [cx + rx * w * Math.cos(a), 0, -cy - ry * w * Math.sin(a)];
  });
  const audit = bioAudit({ unitsPerMicron: 1, membranes: [{ id: "outline", points }] });
  if (!audit.ok) throw Error(audit.errors.join("; "));
  return blobSvg(blobOf(points, projection, { tone, highlight: 0.83, shade: 0.92 }));
}
function hot(id, info, body) {
  return `<g tabindex="0" class="hot" id="${esc(id)}" data-info="${esc(info)}" aria-label="${esc(info)}">${body}</g>`;
}
const style = `
.iso-page{margin:22px auto 42px}
.iso-figure{margin:0}
.iso-plate{padding:42px 18px}
.iso-plate-corner{font-size:13px;color:var(--anatomy-text)}
.iso-plate [data-readout]{color:var(--anatomy-strong)}
.iso-legend{color:var(--anatomy-text)}
.hot{cursor:help}
.hot:is(:focus-visible,:hover){outline:none;filter:drop-shadow(0 0 3px var(--anatomy-mid))}
nav,.status,footer{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font:14px var(--anatomy-mono)}
nav{margin:18px 0 12px}
button{background:none;border:1px solid var(--anatomy-lo);padding:9px 12px;color:var(--anatomy-text);font:inherit;cursor:pointer}
button:hover,button[aria-pressed=true]{color:var(--anatomy-lit);border-color:currentColor}
#pause{margin-left:auto}
input{accent-color:var(--anatomy-hi);flex:1;min-width:100px}
#info{min-height:3em;color:var(--anatomy-strong);font:14px/1.5 var(--anatomy-mono)}
a{color:inherit}
footer{margin-top:22px;justify-content:space-between}
@media(max-width:720px){
 .iso-page{width:calc(100% - 16px);margin-top:10px}
 .iso-plate{padding:32px 2px 43px}
 .iso-svg path,.iso-svg circle{vector-effect:none}
 .iso-plate-corners{inset:12px 8px}
 .iso-plate-corner{font-size:10px}
 [data-corner=hint]{display:none}
 .iso-plate [data-readout]{white-space:normal;line-height:1.25;max-width:100%}
 nav{font-size:12px;gap:5px}button{padding:7px}
 .iso-plate .iso-svg{min-width:100%}
}`;
export function writeFigure(moduleUrl, build, meta) {
  const light = process.argv.includes("--light");
  const scene = build({ blob, hot });
  const svg = figureSvg({ width: 960, height: 720, body: scene.body, label: meta.question, className: "scene" });
  const plate = plateHtml({ ...meta, hint: "Hover a part · Space to pause", body: svg });
  const controls = `<nav><button id="tour">Auto</button>${meta.modes.map((s, i) => `<button data-mode="${i}">${s}</button>`).join("")}<button id="pause">Pause</button></nav>
 <div class="status"><input aria-label="Animation position" type="range" id="seek" min="0" max="19.99" step=".01" value="0"><button id="theme">${light ? "Dark" : "Light"}</button></div>
 <p id="info">${meta.question}</p>
 <details><summary>Sources and limits</summary><p>Timing and distances are illustrative. The two conditions are separate comparisons, not a treatment timeline. Educational only, not medical advice.</p>${meta.refs.map(([text, url]) => `<p><a href="${url}">${text}</a></p>`).join("")}</details>
 <footer><a href="https://github.com/Garinmckayl/anima">Anima</a><a href="https://anilogy.gg">anilogy.gg</a></footer>`;
  const script = `const renderScene=(()=>{${scene.script}
 return paint;})();
 const $=s=>document.querySelector(s), seek=$('#seek'), info=$('#info'), initial=info.textContent;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 let time=0,mode=-1,paused=reduced,prev=0,visible=true;
 function draw(t){
   time=t;seek.value=t;const active=t>=10;
   const state=renderScene(t%10,active);
   $('[data-readout]').textContent=state||${JSON.stringify(meta.modes)}[+active];
   $('#tour').setAttribute('aria-pressed',mode===-1);
   document.querySelectorAll('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',Number(b.dataset.mode)===mode));
   $('#pause').textContent=paused?'Play':'Pause';
 }
 function loop(now){
   if(!paused&&visible&&prev){const dt=Math.min(.1,(now-prev)/1000);draw(mode<0?(time+dt)%20:mode*10+(time+dt)%10)}
   prev=now;requestAnimationFrame(loop);
 }
 new IntersectionObserver(entries=>{visible=entries[0].isIntersecting}).observe($('.iso-plate'));
 $('#pause').onclick=()=>{paused=!paused;draw(time)};
 document.addEventListener('keydown',e=>{if(e.code==='Space'&&!e.target.matches('input,button,summary')){e.preventDefault();$('#pause').click()}});
 for(const b of document.querySelectorAll('[data-mode],#tour'))b.onclick=()=>{mode=Number(b.dataset.mode??-1);paused=reduced;draw(Math.max(mode,0)*10+(reduced?8.9:0))};
 seek.oninput=()=>{mode=-1;paused=true;draw(Number(seek.value))};
 $('#theme').onclick=()=>{document.body.dataset.theme=document.body.dataset.theme==='light'?'dark':'light';$('#theme').textContent=document.body.dataset.theme==='light'?'Dark':'Light'};
 for(const el of document.querySelectorAll('.hot')){
   el.onfocus=el.onpointerenter=()=>info.textContent=el.dataset.info;
   el.onblur=el.onpointerleave=()=>info.textContent=initial;
 }
 draw(reduced?18.9:0);requestAnimationFrame(loop);`;
  const filename = `${meta.slug}${light ? "-light" : ""}.html`;
  writeFileSync(
    new URL(filename, moduleUrl),
    pageHtml({
      theme: light ? "light" : "dark",
      title: meta.question,
      width: 996,
      body: `<style>${BIO_CSS}${style}${scene.css}</style>${plate}${controls}`,
      script,
    }),
  );
  console.log(`wrote ${filename}`);
}
