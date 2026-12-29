export function build({ blob, hot }) {
  const TAU = Math.PI * 2,
    f = (v) => v.toFixed(1),
    fr = (v) => v - Math.floor(v);
  const pt = (r, a) => [480 + Math.cos(a) * r, 352 + Math.sin(a) * r];
  const wav = (r, a) => r + 2.2 * Math.sin(a * 7 + 0.6) + 1.3 * Math.cos(a * 13);
  const ring = (r, a0 = 0, a1 = TAU, n = 150) => {
    let d = "";
    for (let i = 0; i <= n; i++) {
      const a = a0 + ((a1 - a0) * i) / n,
        p = pt(wav(r, a), a);
      d += (i ? "L" : "M") + f(p[0]) + " " + f(p[1]);
    }
    return d;
  };

  // Cell surface and cytoplasm
  let lip = "",
    tails = "",
    villi = "",
    grain = "",
    ves = "",
    er = "",
    mito = "",
    arcs = "";
  for (let i = 0; i < 210; i++) {
    const a = (i / 210) * TAU,
      o = pt(wav(267, a), a),
      n = pt(wav(258, a), a),
      m = pt(wav(264, a), a),
      k = pt(wav(261, a), a);
    lip += "M" + f(o[0]) + " " + f(o[1]) + "h.01M" + f(n[0]) + " " + f(n[1]) + "h.01";
    tails += "M" + f(m[0]) + " " + f(m[1]) + "L" + f(k[0]) + " " + f(k[1]);
    if (i % 2) {
      const b = a + 0.012 * Math.sin(i * 2),
        e = pt(wav(271, a), a),
        g = pt(wav(275 + 4 * fr(i * 0.618), a), b);
      villi += "M" + f(e[0]) + " " + f(e[1]) + "L" + f(g[0]) + " " + f(g[1]);
    }
  }
  for (let i = 0; i < 520; i++) {
    const p = pt(248 * Math.sqrt((i + 0.5) / 520), i * 2.39996);
    grain += "M" + f(p[0]) + " " + f(p[1]) + "h.01";
  }
  for (let i = 0; i < 34; i++) {
    const a = i * 2.39996,
      p = pt(214 + 30 * fr(i * 0.414), a),
      r = 2.5 + 3 * fr(i * 0.73);
    ves +=
      '<circle class="mt-ves" cx="' +
      f(p[0]) +
      '" cy="' +
      f(p[1]) +
      '" r="' +
      f(r) +
      '"/><circle class="mt-core" cx="' +
      f(p[0] - r * 0.25) +
      '" cy="' +
      f(p[1] - r * 0.25) +
      '" r="' +
      f(r * 0.3) +
      '"/>';
  }
  for (let i = 0; i < 13; i++) {
    const a = (i * TAU) / 13 + 0.16;
    for (let j = 0; j < 3; j++)
      er += '<path class="mt-er" d="' + ring(230 + j * 4.5, a + j * 0.015, a + 0.17 + 0.05 * Math.sin(i), 12) + '"/>';
  }
  for (const [deg, j] of [
    [128, 0],
    [52, 1],
    [158, 2],
    [22, 3],
    [262, 4],
    [283, 5],
  ]) {
    const a = (deg * Math.PI) / 180,
      p = pt(232, a);
    let cr = "";
    for (let k = -3; k <= 3; k++)
      cr += "M" + k * 5 + " " + (k % 2 ? -6 : 6) + "q3 " + (k % 2 ? 5 : -5) + " 0 " + (k % 2 ? 9 : -9);
    mito +=
      '<g transform="translate(' +
      f(p[0]) +
      " " +
      f(p[1]) +
      ") rotate(" +
      (deg + 90) +
      ')">' +
      blob(0, 0, 23, 9.5, j, 0.035, "hi") +
      '<ellipse class="mt-mi" rx="20" ry="7"/><path class="mt-mi" d="' +
      cr +
      '"/></g>';
  }
  for (let j = 0; j < 9; j++)
    arcs +=
      '<path class="mt-contour" style="opacity:' +
      (0.65 - j * 0.06).toFixed(2) +
      '" d="' +
      ring(254 - j * 3, 0.15 + j * 0.09, 2.15 - j * 0.07, 60) +
      '"/>';
  for (let j = 0; j < 5; j++)
    arcs +=
      '<path class="mt-shine" style="opacity:' +
      (0.6 - j * 0.1).toFixed(2) +
      '" d="' +
      ring(254 - j * 3, 3.45 + j * 0.08, 4.75 - j * 0.1, 45) +
      '"/>';

  const cell = hot(
    "mt-cell",
    "Rounded human breast cancer cell in mitosis, drawn as a cutaway. The nuclear envelope has already broken down. The lipid bilayer, vesicles and mitochondria are enlarged and schematic.",
    '<g id="mt-body">' +
      blob(480, 352, 271, 271, 0.4, 0.008, "mid") +
      '<path class="mt-cyto" d="' +
      ring(257) +
      'Z"/><path class="mt-grain" d="' +
      grain +
      '"/>' +
      er +
      ves +
      mito +
      arcs +
      '<path class="mt-tail" d="' +
      tails +
      '"/><path class="mt-lip" d="' +
      lip +
      '"/><path class="mt-edge" d="' +
      ring(271) +
      'Z"/><path class="mt-edge in" d="' +
      ring(255) +
      'Z"/><path class="mt-villi" d="' +
      villi +
      '"/></g>',
  );

  // Centrosomes
  const barrel = () => {
    let s = '<path class="mt-bar" d="M-14-8H12A4 8 0 0 1 12 8H-14A4 8 0 0 1-14-8Z"/>';
    for (let i = 0; i < 7; i++) {
      const y = -6.6 + i * 2.2;
      s +=
        '<path class="mt-barl" d="M' +
        f(-14 + 4 * Math.sqrt(1 - (y * y) / 64)) +
        " " +
        f(y) +
        "H" +
        f(12 + 4 * Math.sqrt(1 - (y * y) / 64)) +
        '"/>';
    }
    s += '<ellipse class="mt-cap" cx="-14" rx="4.5" ry="8"/>';
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * TAU;
      s += '<circle class="mt-tri" cx="' + f(-14 + 3 * Math.cos(a)) + '" cy="' + f(6 * Math.sin(a)) + '" r="1"/>';
    }
    return s;
  };
  const pcm = (n, r) => {
    let s = "";
    for (let i = 0; i < n; i++) {
      const a = i * 2.4,
        q = r * Math.sqrt((i + 0.5) / n);
      s +=
        '<circle cx="' + f(q * Math.cos(a)) + '" cy="' + f(q * Math.sin(a)) + '" r="' + f(0.8 + fr(i * 0.618)) + '"/>';
    }
    return s;
  };
  const normal =
    '<circle class="mt-halo" r="31"/>' +
    blob(0, 0, 23, 22, 0.8, 0.05, "mid") +
    '<g class="mt-pcm">' +
    pcm(46, 27) +
    '</g><g transform="translate(-3 6)">' +
    barrel() +
    '</g><g transform="translate(9 -12) rotate(90) scale(.88)">' +
    barrel() +
    "</g>";
  const poles =
    hot(
      "mt-pa",
      "Normal spindle pole: two perpendicular centrioles inside pericentriolar material, which nucleates microtubules.",
      '<g id="mt-p0">' + normal + "</g>",
    ) +
    hot(
      "mt-pb",
      "The opposite normal spindle pole, also with one perpendicular centriole pair.",
      '<g id="mt-p1">' + normal + "</g>",
    ) +
    hot(
      "mt-pc",
      "Additional spindle pole after paclitaxel, drawn without centrioles. It focuses microtubules and pulls some chromatids in a third direction.",
      '<g id="mt-p2"><circle class="mt-halo x" r="29"/>' +
        blob(0, 0, 17, 15, 1.7, 0.08, "hi") +
        '<g class="mt-pcm x">' +
        pcm(54, 23) +
        "</g></g>",
    );

  // Fibres
  let fib = "";
  for (let j = 0; j < 3; j++)
    fib +=
      '<path id="mt-i' +
      j +
      '" class="mt-inter"/><path id="mt-a' +
      j +
      '" class="mt-astral"/><path id="mt-t' +
      j +
      '" class="mt-tip"/>';
  let kf = "",
    chr = "";
  for (let i = 0; i < 12; i++)
    for (let s = 0; s < 2; s++) {
      const id = i + "-" + s;
      kf += '<path id="mt-ks' + id + '" class="mt-kshade"/><path id="mt-k' + id + '" class="mt-kfib"/>';
      chr +=
        '<g class="mt-chr s' +
        s +
        '">' +
        ["out", "fill", "band", "hi"].map((c) => '<path class="' + c + '" id="mt-' + c + id + '"/>').join("") +
        '<g id="mt-n' +
        id +
        '"><circle class="glow" r="6.5"/><circle class="kin" r="3.1"/><circle class="kc" r="1.1"/></g></g>';
    }
  const fibres = hot(
    "mt-fib",
    "Spindle microtubules. Thick parallel bundles end on kinetochores; longer curved fibres link the poles; fine astral fibres reach toward the cortex.",
    fib + kf,
  );
  let tax = "";
  for (let i = 0; i < 27; i++) tax += '<path id="mt-x' + i + '" d="M0-4.2L3.6 0L0 4.2L-3.6 0Z"/>';
  const drug = hot(
    "mt-drug",
    "Paclitaxel binds and stabilises microtubules. Diamonds mark the drug schematically and are far larger than real molecules.",
    '<g id="mt-tax" class="mt-tax">' + tax + "</g>",
  );
  const chroms = hot(
    "mt-chr",
    "Twelve representative replicated chromosomes, a subset of a real cell. Each has one mint and one amber sister chromatid. The connectors represent cohesion until anaphase.",
    '<path id="mt-w0" class="mt-way s0"/><path id="mt-w1" class="mt-way s1"/><path id="mt-cohesion" stroke="var(--ink)" stroke-width="3.2"/>' +
      chr,
  );

  // Labels
  const tx = (x, y, s, c = "", id = "") =>
    '<text x="' +
    x +
    '" y="' +
    y +
    '" class="' +
    c +
    '"' +
    (id ? ' id="' + id + '"' : "") +
    (x > 800 ? ' text-anchor="end"' : "") +
    ">" +
    s +
    "</text>";
  const ld = (k) => '<path id="mt-l-' + k + '" class="mt-lead"/><circle id="mt-d-' + k + '" class="mt-dot" r="2.6"/>';
  const labels =
    '<g class="mt-labels">' +
    ["mem", "cen", "ast", "sa", "sb", "kin", "rp", "spi"].map(ld).join("") +
    tx(24, 48, "", "strong", "mt-run") +
    tx(24, 70, "", "muted", "mt-sub") +
    tx(936, 48, "", "strong", "mt-stage") +
    tx(936, 70, "no nuclear envelope", "muted") +
    tx(24, 120, "plasma membrane") +
    tx(24, 250, "centriole pair") +
    tx(24, 272, "", "strong", "mt-c0") +
    tx(24, 430, "astral") +
    tx(24, 450, "microtubules") +
    tx(24, 500, "mint sister", "mint") +
    tx(936, 500, "amber sister", "amber") +
    tx(936, 230, "kinetochore") +
    tx(936, 300, "right pole") +
    tx(936, 322, "", "strong", "mt-c1") +
    tx(936, 400, "spindle") +
    tx(936, 420, "microtubules") +
    '<g id="mt-only">' +
    ld("tax") +
    ld("ext") +
    tx(936, 112, "paclitaxel on", "blue") +
    tx(936, 132, "microtubules", "blue") +
    tx(936, 590, "extra pole", "coral") +
    tx(936, 610, "no centrioles", "coral") +
    tx(936, 632, "", "strong", "mt-c2") +
    "</g>" +
    '<path class="mt-track" d="M240 658H720M240 653v10M350.4 653v10M412.8 653v10M609.6 653v10M720 653v10"/><path id="mt-prog" class="mt-prog"/><circle id="mt-now" class="mt-now" cy="658" r="5"/>' +
    [
      [295, "align"],
      [382, "plate"],
      [511, "separate"],
      [665, "hold"],
    ]
      .map((p) => '<text x="' + p[0] + '" y="684" text-anchor="middle" class="muted">' + p[1] + "</text>")
      .join("") +
    tx(24, 684, "", "muted", "mt-time") +
    tx(936, 684, "model counts", "muted") +
    "</g>";

  const body =
    '<defs><radialGradient id="mt-g" cx=".38" cy=".32" r=".72"><stop offset="0" class="mt-g0"/><stop offset=".62" class="mt-g1"/><stop offset="1" class="mt-g2"/></radialGradient></defs><g class="scene">' +
    cell +
    fibres +
    drug +
    poles +
    chroms +
    labels +
    "</g>";

  const css = `
.scene{--bg:#141414;--ink:#d8d8d3;--mut:#a0a09b;--line:#8d8e89;--dim:#4b4d4a;--g0:#30322f;--g1:#1d1f1d;--g2:#101110;--mint:#72dfb7;--amber:#efb75f;--coral:#ff8b78;--blue:#83baff;--white:#fafaf4;--dark:#0b0d0c}
body[data-theme=light] .scene{--bg:#f7f6f1;--ink:#30332f;--mut:#62665f;--line:#777d74;--dim:#b7bbb2;--g0:#fffefa;--g1:#eceee7;--g2:#d3d8ce;--mint:#16805f;--amber:#a16108;--coral:#bd3d2c;--blue:#2d68b3;--white:#20241f;--dark:#fbfcf7}
.mt-g0{stop-color:var(--g0)}.mt-g1{stop-color:var(--g1)}.mt-g2{stop-color:var(--g2)}
.scene path,.scene circle,.scene ellipse{stroke-linecap:round;stroke-linejoin:round}
.scene .mt-cyto{fill:url(#mt-g);stroke:none}
.scene .mt-grain{fill:none;stroke:var(--line);stroke-width:1.25;opacity:.38}
.scene .mt-er,.scene .mt-contour,.scene .mt-shine{fill:none;stroke:var(--dim);stroke-width:.8}
.scene .mt-shine{stroke:var(--ink)}
.scene .mt-ves{fill:var(--g1);stroke:var(--line);stroke-width:.7;opacity:.7}.scene .mt-core{fill:var(--line);opacity:.7}
.scene .mt-mi{fill:none;stroke:var(--line);stroke-width:.8}
.scene .mt-edge{fill:none;stroke:var(--ink);stroke-width:1.2}.scene .mt-edge.in{stroke:var(--line);stroke-width:.8}
.scene .mt-lip{fill:none;stroke:var(--line);stroke-width:3}.scene .mt-tail,.scene .mt-villi{fill:none;stroke:var(--line);stroke-width:.7}
.scene .mt-inter{fill:none;stroke:var(--line);stroke-width:.75;opacity:.58}
.scene .mt-astral{fill:none;stroke:var(--ink);stroke-width:.7;opacity:.55}.scene .mt-tip{fill:none;stroke:var(--ink);stroke-width:2.3;opacity:.7}
.scene .mt-kshade{fill:none;stroke:var(--g2);stroke-width:7;opacity:.55}.scene .mt-kfib{fill:none;stroke:var(--ink);stroke-width:.95;opacity:.85}
.scene .mt-halo{fill:var(--amber);opacity:.1}.scene .mt-halo.x{fill:var(--coral);opacity:.2}
.scene .mt-pcm{fill:var(--amber);opacity:.65}.scene .mt-pcm.x{fill:var(--coral);opacity:1}
.scene .mt-bar{fill:var(--g1);stroke:var(--white);stroke-width:1.1}.scene .mt-barl{fill:none;stroke:var(--line);stroke-width:.65}
.scene .mt-cap{fill:var(--dark);stroke:var(--white);stroke-width:1}.scene .mt-tri{fill:var(--amber)}
.scene .mt-tax path{fill:var(--blue);stroke:var(--dark);stroke-width:.9}
.scene .mt-way{fill:none;stroke-width:1.5;stroke-dasharray:1 5;opacity:.65}
.scene .s0{--c:var(--mint)}.scene .s1{--c:var(--amber)}.scene .mt-way{stroke:var(--c)}
.scene .mt-chr path{fill:none}.scene .mt-chr .out{stroke:var(--dark);stroke-width:11}
.scene .mt-chr .fill{stroke:var(--c);stroke-width:8.4}
.scene .mt-chr .band{stroke:var(--dark);stroke-width:6.8;stroke-dasharray:.8 2.6;stroke-linecap:butt;opacity:.42}
.scene .mt-chr .hi{stroke:#fff;stroke-width:1.3;opacity:.6;transform:translate(-1.2px,-1.3px)}
.scene .glow{fill:var(--coral);opacity:.35}.scene .kin{fill:var(--coral);stroke:var(--dark);stroke-width:.8}.scene .kc{fill:#fff}
.scene text{font:16px ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;fill:var(--ink)}
.scene text.strong{font-weight:600;fill:var(--white)}.scene text.muted{fill:var(--mut)}
.scene text.mint{fill:var(--mint)}.scene text.amber{fill:var(--amber)}.scene text.coral{fill:var(--coral)}.scene text.blue{fill:var(--blue)}
.scene .mt-labels{pointer-events:none}.scene .mt-lead{fill:none;stroke:var(--ink);stroke-width:.95;opacity:.8}.scene .mt-dot{fill:var(--white);stroke:var(--dark);stroke-width:.8}
.scene .mt-track{fill:none;stroke:var(--line);stroke-width:1}.scene .mt-prog{fill:none;stroke:var(--mint);stroke-width:3}.scene .mt-now{fill:var(--white);stroke:var(--dark);stroke-width:1.5}
`;

  const script = `
const mtCache={};
function mtEl(id){return mtCache[id]||(mtCache[id]=document.getElementById('mt-'+id));}
function paint(t,active){
  const E=function(v){v=Math.max(0,Math.min(1,v));return v*v*(3-2*v);};
  const mix=function(a,b,u){return a+(b-a)*u;};
  const F=function(v){return v.toFixed(1);};
  const X=function(p){return F(p[0])+' '+F(p[1]);};
  const add=function(p,v,k){return [p[0]+v[0]*k,p[1]+v[1]*k];};
  const lp=function(p,r,u){return [mix(p[0],r[0],u),mix(p[1],r[1],u)];};
  const unit=function(v){const l=Math.hypot(v[0],v[1])||1;return [v[0]/l,v[1]/l];};
  const quad=function(p,c,r,u){return lp(lp(p,c,u),lp(c,r,u),u);};
  const set=function(id,k,v){mtEl(id).setAttribute(k,v);};
  const txt=function(id,v){const e=mtEl(id);if(e.textContent!==v)e.textContent=v;};
  const O=[480,352],h=.8660254,q=active?E((t-.2)/2.1):0,a=E((t-3.6)/3.9),loose=1-E(t/2.2);
  const D=[[-h,-.5],[h,-.5],[0,1]],R=205+12*a;
  const P=[lp([290-20*a,352],add(O,D[0],R),q),lp([670+20*a,352],add(O,D[1],R),q),add(O,D[2],R*(.35+.65*q))];
  const sx=1+.04*a*(active?0:1),sy=1-.01*a*(active?0:1);
  set('body','transform','translate(480 352) scale('+sx.toFixed(4)+' '+sy.toFixed(4)+') translate(-480 -352)');
  P.forEach(function(p,j){set('p'+j,'transform','translate('+X(p)+')');});
  mtEl('p2').style.opacity=q;
  mtEl('pc').style.display=active?'':'none';

  // Pole-to-pole and astral microtubules
  const pairs=[[0,1,[0,-1]],[0,2,[-h,.5]],[2,1,[h,.5]]],curves=[];
  pairs.forEach(function(v,j){
    const p=P[v[0]],r=P[v[1]],n=v[2],m=lp(p,r,.5),N=j?9:17,lo=j?-60:mix(-300,-65,q),hi=j?170:mix(300,195,q);
    let d='';curves[j]=[];
    for(let k=0;k<N;k++){
      const c=add(m,n,mix(lo,hi,k/(N-1)));curves[j].push([p,c,r]);
      for(let w=-1;w<2;w+=2)d+='M'+X(add(p,n,w))+'Q'+X(add(c,n,w*3))+' '+X(add(r,n,w));
    }
    set('i'+j,'d',d);if(j)mtEl('i'+j).style.opacity=.58*q;
  });
  let astTip=P[0];
  P.forEach(function(p,j){
    const out=lp(j?[1,0]:[-1,0],D[j],j===2?1:q),base=Math.atan2(out[1],out[0]);let d='',tips='';
    for(let i=0;i<38;i++){
      const z=base+(i/37-.5)*4.5,v=[Math.cos(z),Math.sin(z)],rel=[p[0]-480,p[1]-352],b=rel[0]*v[0]+rel[1]*v[1];
      const L=-b+Math.sqrt(Math.max(0,b*b-rel[0]*rel[0]-rel[1]*rel[1]+63500));
      const fr=i*.618%1,len=Math.min(L*(.62+.33*fr),132),n=[-v[1],v[0]];
      const s=add(p,v,13),e=add(add(p,v,len),n,Math.sin(i*2+t*.7)*3),c=add(add(p,v,len*.55),n,Math.sin(i*1.7)*len*.12);
      d+='M'+X(s)+'Q'+X(c)+' '+X(e);tips+='M'+X(e)+'h.01';
      if(j===0&&i===11)astTip=e;
    }
    set('a'+j,'d',d);set('t'+j,'d',tips);
    if(j===2){mtEl('a2').style.opacity=.55*q;mtEl('t2').style.opacity=.7*q;}
  });

  // One conserved set of 12 sister pairs
  const K=[],tip=[],mid=[],way=['',''],counts=[0,0,0];
  for(let i=0;i<12;i++){
    const group=i<6?0:i<10?1:2,j=i<6?5-i:i<10?i-6:i-10;
    const n=pairs[group][2],dist=[36+30*j,44+30*j,62+38*j][group],yb=(i-5.5)*27;
    const M0=lp([480,352+yb],add(O,n,dist),q);
    const M=[M0[0]+Math.sin(i*2.4)*52*loose,M0[1]+Math.cos(i*1.7)*20*loose];
    const sep=E((t-3.6-.05*(i%4))/3.75);
    const pa=active?pairs[group][0]:0,pb=active?pairs[group][1]:1;
    counts[pa]++;counts[pb]++;
    const ea=active?[[-1,0],[-.5,-h],[-.5,h]][group]:[-1,0],e0=unit(lp([-1,0],ea,q));
    const wob=Math.sin(t*4+i*1.9)*1.8*(1-sep);
    K[i]=[];tip[i]=[];mid[i]=[];
    for(let s=0;s<2;s++){
      const e=s?[-e0[0],-e0[1]]:e0,p=P[s?pb:pa],start=add(add(M,e,10),e0,wob);
      const goal=active?add(add(p,e,-62),n,-18+j*(group?24:20)):[p[0]-e[0]*62,352+(i-5.5)*23];
      const k=lp(start,goal,sep),dir=unit(lp(e,unit([p[0]-k[0],p[1]-k[1]]),sep*.65)),v=[-dir[1],dir[0]];
      const o=add(k,dir,-4),bend=mix(3,-13,sep),l1=8+i%3,l2=8+(i*5)%4*.7;
      const a1=add(add(o,v,l1),dir,bend),a2=add(add(o,v,-l2),dir,bend);
      const d='M'+X(a1)+'Q'+X(add(o,v,l1*.65))+' '+X(o)+'Q'+X(add(o,v,-l2*.65))+' '+X(a2),id=i+'-'+s;
      ['out','fill','band','hi'].forEach(function(c){set(c+id,'d',d);});
      set('n'+id,'transform','translate('+X(k)+')');
      const rel=[k[0]-p[0],k[1]-p[1]],along=rel[0]*e[0]+rel[1]*e[1],perp=[rel[0]-e[0]*along,rel[1]-e[1]*along];
      const c=add(lp(p,k,.5),perp,.25),u=unit([-rel[1],rel[0]]);let fd='';
      for(let w=-2;w<=2;w++)fd+='M'+X(add(p,u,w*.8))+'Q'+X(add(c,u,w*2.5))+' '+X(add(k,u,w*.9));
      set('k'+id,'d',fd);set('ks'+id,'d','M'+X(p)+'Q'+X(c)+' '+X(k));
      const op=active?.15+.7*q:.35+.5*(1-loose);
      mtEl('k'+id).style.opacity=op;mtEl('ks'+id).style.opacity=op*.55;
      if(sep>.01)way[s]+='M'+X(start)+'L'+X(k);
      K[i][s]=k;tip[i][s]=lp(o,(a1[1]>a2[1]?a1:a2),.8);mid[i][s]=quad(p,c,k,.5);
    }
  }
  set('cohesion','d',K.map(([u,v])=>'M'+X(u)+'L'+X(v)).join(''));
  mtEl('cohesion').style.opacity=1-E((t-3.46)/.14);
  set('w0','d',way[0]);set('w1','d',way[1]);

  // Drug markers ride the actual fibres
  let drugAt=O;
  mtEl('drug').style.display=active?'':'none';mtEl('tax').style.opacity=q;
  for(let i=0;i<27;i++){
    const j=i%3,list=curves[j],v=list[(i*5+2)%list.length],p=i===0?quad(list[14][0],list[14][1],list[14][2],.72):quad(v[0],v[1],v[2],.18+.64*(i*.618%1));
    set('x'+i,'transform','translate('+X(p)+')');if(i===0)drugAt=p;
  }

  // Leaders are recalculated from the same geometry
  const lead=function(id,x,y,p){set('l-'+id,'d','M'+x+' '+y+'L'+X(p));set('d-'+id,'cx',F(p[0]));set('d-'+id,'cy',F(p[1]));};
  const ma=3.84,mr=271+2.2*Math.sin(ma*7+.6)+1.3*Math.cos(ma*13);
  lead('mem',174,115,[480+Math.cos(ma)*mr*sx,352+Math.sin(ma)*mr*sy]);
  lead('cen',165,245,add(P[0],[-17,6],1));lead('ast',146,440,astTip);
  lead('sa',136,495,tip[active?9:11][0]);lead('sb',814,495,tip[11][1]);
  lead('kin',824,225,K[active?0:2][1]);lead('rp',834,295,add(P[1],[13,6],1));
  lead('spi',814,405,mid[active?10:8][1]);lead('tax',804,117,drugAt);lead('ext',804,595,add(P[2],[14,2],1));
  mtEl('only').style.opacity=q;mtEl('only').style.display=active?'':'none';

  const stage=t<2.3?'Prometaphase':t<3.6?'Metaphase':t<7.7?'Anaphase':'Late anaphase';
  const done=t>=7.6,n=counts;
  txt('run',active?'With paclitaxel':'Without drug');txt('sub',active?'one possible fate':'two spindle poles');txt('stage',stage);
  for(let j=0;j<3;j++)txt('c'+j,done?n[j]+' chromatids':'');
  txt('time','Animation '+t.toFixed(1)+' s');
  const x=240+48*Math.max(0,Math.min(10,t));set('prog','d','M240 658H'+F(x));set('now','cx',F(x));
  if(done)return 'Drawn: '+counts.filter(Boolean).join(' + ')+' = '+counts.reduce((a,b)=>a+b)+(active?' · unequal split':' · equal split');
  if(t<2.3)return active?'Extra pole forms, spindle becomes triangular':'12 chromosomes align between two poles';
  if(t<3.6)return active?'12 sister pairs on a three-armed plate':'12 sister pairs at the metaphase plate';
  return active?'Sisters separate toward three poles':'Sisters separate toward opposite poles';
}
`;
  return { body, css, script };
}
