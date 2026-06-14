// ── SOUNDS ────────────────────────────────────────────────────────────────────
const SFX=(()=>{
  let ctx=null;
  function ac(){if(!ctx)ctx=new(window.AudioContext||window.webkitAudioContext)();return ctx;}
  function tone(freq,type,vol,start,dur,dest){
    const o=ctx.createOscillator(),g=ctx.createGain();
    o.type=type;o.frequency.setValueAtTime(freq,start);
    g.gain.setValueAtTime(vol,start);
    g.gain.exponentialRampToValueAtTime(0.0001,start+dur);
    o.connect(g);g.connect(dest);
    o.start(start);o.stop(start+dur+0.05);
  }
  return{
    wrong(){
      const c=ac(),t=c.currentTime,m=c.createGain();
      m.gain.setValueAtTime(1,t);m.connect(c.destination);
      tone(180,'sawtooth',.18,t,.25,m);
      tone(140,'sawtooth',.12,t+.05,.2,m);
    },
    correct(){
      const c=ac(),t=c.currentTime,m=c.createGain();
      m.gain.setValueAtTime(1,t);m.connect(c.destination);
      [[523,.08],[659,.08],[784,.08],[1047,.18]].forEach(([f,d],i)=>tone(f,'sine',.22,t+i*.09,d+.12,m));
    },
    win(){
      const c=ac(),t=c.currentTime,m=c.createGain();
      m.gain.setValueAtTime(1,t);m.connect(c.destination);
      [[523,.06],[659,.06],[784,.06],[659,.06],[1047,.3]].forEach(([f,d],i)=>tone(f,'sine',.2,t+i*.1,d+.15,m));
    },
    lose(){
      const c=ac(),t=c.currentTime,m=c.createGain();
      m.gain.setValueAtTime(1,t);m.connect(c.destination);
      [[330,.1],[294,.1],[262,.1],[220,.25]].forEach(([f,d],i)=>tone(f,'triangle',.18,t+i*.12,d+.1,m));
    },
    tile(){
      const c=ac(),t=c.currentTime,m=c.createGain();
      m.gain.setValueAtTime(1,t);m.connect(c.destination);
      tone(900,'sine',.08,t,.06,m);
    },
  };
})();

// ── COUNTRY DATA [id, name, iso2, lat, lon] ───────────────────────────────────
const CD=[
[4,"Afghanistan","AF",33.94,67.71],[8,"Albania","AL",41.15,20.17],[12,"Algeria","DZ",28.03,1.66],
[24,"Angola","AO",-11.2,17.87],[32,"Argentina","AR",-38.42,-63.62],[36,"Australia","AU",-25.27,133.78],
[40,"Austria","AT",47.52,14.55],[50,"Bangladesh","BD",23.68,90.36],[56,"Belgium","BE",50.5,4.47],
[64,"Bhutan","BT",27.51,90.43],[68,"Bolivia","BO",-16.29,-63.59],[76,"Brazil","BR",-14.24,-51.93],
[100,"Bulgaria","BG",42.73,25.49],[116,"Cambodia","KH",12.57,104.99],[120,"Cameroon","CM",3.85,11.5],
[124,"Canada","CA",56.13,-106.35],[140,"Central African Republic","CF",6.61,20.94],[152,"Chile","CL",-35.68,-71.54],
[156,"China","CN",35.86,104.2],[170,"Colombia","CO",4.57,-74.3],[178,"Rep. of the Congo","CG",-0.23,15.83],
[180,"DR Congo","CD",-4.04,21.76],[188,"Costa Rica","CR",9.75,-83.75],[191,"Croatia","HR",45.1,15.2],
[192,"Cuba","CU",21.52,-77.78],[196,"Cyprus","CY",35.13,33.43],[203,"Czechia","CZ",49.82,15.47],
[208,"Denmark","DK",56.26,9.5],[218,"Ecuador","EC",-1.83,-78.18],[818,"Egypt","EG",26.82,30.8],
[222,"El Salvador","SV",13.79,-88.9],[231,"Ethiopia","ET",9.15,40.49],[246,"Finland","FI",61.92,25.75],
[250,"France","FR",46.23,2.21],[266,"Gabon","GA",-0.8,11.61],[276,"Germany","DE",51.17,10.45],
[288,"Ghana","GH",7.95,-1.02],[300,"Greece","GR",39.07,21.82],[320,"Guatemala","GT",15.78,-90.23],
[324,"Guinea","GN",9.95,-11.24],[332,"Haiti","HT",18.97,-72.29],[340,"Honduras","HN",15.2,-86.24],
[348,"Hungary","HU",47.16,19.5],[356,"India","IN",20.59,78.96],[360,"Indonesia","ID",-0.79,113.92],
[364,"Iran","IR",32.43,53.69],[368,"Iraq","IQ",33.22,43.68],[372,"Ireland","IE",53.41,-8.24],
[376,"Israel","IL",31.05,34.85],[380,"Italy","IT",41.87,12.57],[388,"Jamaica","JM",18.11,-77.3],
[392,"Japan","JP",36.2,138.25],[400,"Jordan","JO",30.59,36.24],[398,"Kazakhstan","KZ",48.02,66.92],
[404,"Kenya","KE",-0.02,37.91],[408,"North Korea","KP",40.34,127.51],[410,"South Korea","KR",35.91,127.77],
[414,"Kuwait","KW",29.31,47.48],[417,"Kyrgyzstan","KG",41.2,74.77],[418,"Laos","LA",17.48,102.6],
[428,"Latvia","LV",56.88,24.6],[422,"Lebanon","LB",33.85,35.86],[426,"Lesotho","LS",-29.61,28.23],
[430,"Liberia","LR",6.43,-9.43],[434,"Libya","LY",26.34,17.23],[440,"Lithuania","LT",55.17,23.88],
[442,"Luxembourg","LU",49.82,6.13],[450,"Madagascar","MG",-18.77,46.87],[454,"Malawi","MW",-13.25,34.3],
[458,"Malaysia","MY",4.21,108.04],[466,"Mali","ML",17.57,-3.99],[484,"Mexico","MX",23.63,-102.55],
[496,"Mongolia","MN",46.86,103.85],[504,"Morocco","MA",31.79,-7.09],[508,"Mozambique","MZ",-18.67,35.53],
[516,"Namibia","NA",-22.96,18.49],[524,"Nepal","NP",28.39,84.12],[528,"Netherlands","NL",52.13,5.29],
[554,"New Zealand","NZ",-40.9,174.89],[558,"Nicaragua","NI",12.87,-85.21],[562,"Niger","NE",17.61,8.08],
[566,"Nigeria","NG",9.08,8.68],[578,"Norway","NO",60.47,8.47],[512,"Oman","OM",21.47,55.97],
[586,"Pakistan","PK",30.38,69.35],[591,"Panama","PA",8.54,-80.78],[598,"Papua New Guinea","PG",-6.31,143.96],
[600,"Paraguay","PY",-23.44,-58.44],[604,"Peru","PE",-9.19,-75.02],[608,"Philippines","PH",12.88,121.77],
[616,"Poland","PL",51.92,19.15],[620,"Portugal","PT",39.4,-8.22],[634,"Qatar","QA",25.35,51.18],
[642,"Romania","RO",45.94,24.97],[643,"Russia","RU",61.52,105.32],[646,"Rwanda","RW",-1.94,29.87],
[682,"Saudi Arabia","SA",23.89,45.08],[686,"Senegal","SN",14.5,-14.45],[694,"Sierra Leone","SL",8.46,-11.78],
[703,"Slovakia","SK",48.67,19.7],[705,"Slovenia","SI",46.15,14.99],[706,"Somalia","SO",5.15,46.2],
[710,"South Africa","ZA",-30.56,22.94],[728,"South Sudan","SS",6.88,31.3],[724,"Spain","ES",40.46,-3.75],
[144,"Sri Lanka","LK",7.87,80.77],[729,"Sudan","SD",12.86,30.22],[752,"Sweden","SE",60.13,18.64],
[756,"Switzerland","CH",46.82,8.23],[760,"Syria","SY",34.8,38.99],[762,"Tajikistan","TJ",38.86,71.28],
[834,"Tanzania","TZ",-6.37,34.89],[764,"Thailand","TH",15.87,100.99],[626,"Timor-Leste","TL",-8.87,125.73],
[768,"Togo","TG",8.62,0.82],[780,"Trinidad and Tobago","TT",10.69,-61.22],[788,"Tunisia","TN",33.89,9.54],
[792,"Turkey","TR",38.96,35.24],[795,"Turkmenistan","TM",38.97,59.56],[800,"Uganda","UG",1.37,32.29],
[804,"Ukraine","UA",48.38,31.17],[784,"United Arab Emirates","AE",23.42,53.85],
[826,"United Kingdom","GB",55.38,-3.44],[840,"United States","US",37.09,-95.71],
[858,"Uruguay","UY",-32.52,-55.77],[860,"Uzbekistan","UZ",41.38,64.59],
[862,"Venezuela","VE",6.42,-66.59],[704,"Vietnam","VN",14.06,108.28],
[887,"Yemen","YE",15.55,48.52],[894,"Zambia","ZM",-13.13,27.85],[716,"Zimbabwe","ZW",-19.02,29.15],
[51,"Armenia","AM",40.07,45.04],[31,"Azerbaijan","AZ",40.14,47.58],[112,"Belarus","BY",53.71,27.95],
[70,"Bosnia and Herzegovina","BA",43.92,17.68],[72,"Botswana","BW",-22.33,24.68],[96,"Brunei","BN",4.54,114.73],
[104,"Myanmar","MM",19.17,96.66],[108,"Burundi","BI",-3.37,29.92],[132,"Cape Verde","CV",16.54,-23.04],
[148,"Chad","TD",15.45,18.73],[174,"Comoros","KM",-11.64,43.33],[384,"Ivory Coast","CI",7.54,-5.55],
[262,"Djibouti","DJ",11.83,42.59],[214,"Dominican Republic","DO",18.74,-70.16],[232,"Eritrea","ER",15.18,39.78],
[242,"Fiji","FJ",-17.71,178.07],[270,"Gambia","GM",13.44,-15.31],[624,"Guinea-Bissau","GW",11.8,-15.18],
[328,"Guyana","GY",4.86,-58.93],[352,"Iceland","IS",64.96,-19.02],[462,"Maldives","MV",3.2,73.22],
[498,"Moldova","MD",47.41,28.37],[499,"Montenegro","ME",42.71,19.37],[807,"North Macedonia","MK",41.61,21.75],
[585,"Palau","PW",7.51,134.58],[882,"Samoa","WS",-13.58,-172.34],[678,"São Tomé and Príncipe","ST",0.19,6.61],
[690,"Seychelles","SC",-4.68,55.49],[90,"Solomon Islands","SB",-9.64,160.16],[740,"Suriname","SR",3.92,-56.03],
[748,"Eswatini","SZ",-26.52,31.47],[776,"Tonga","TO",-21.18,-175.2],[548,"Vanuatu","VU",-15.38,166.96],
[688,"Serbia","RS",44.02,21.01],[478,"Mauritania","MR",21.01,-10.94],[480,"Mauritius","MU",-20.35,57.55],
[470,"Malta","MT",35.94,14.38],[583,"Micronesia","FM",7.43,150.55],[584,"Marshall Islands","MH",7.11,171.18]
];
const C={};
CD.forEach(([id,n,iso2,lat,lon])=>C[id]={n,iso2,lat,lon});
const PLAY=CD.map(([id])=>id);

// ── DIFFICULTY POOLS ─────────────────────────────────────────────────────────
// Easy: 30 most globally recognised countries
const EASY_IDS=new Set([
  840,826,250,276,156,643,76,356,36,124,
  392,380,724,484,710,32,818,792,682,360,
  586,566,752,578,528,756,300,620,616,804
]);
// Medium: easy + ~55 well-known but not universal countries
const MED_IDS=new Set([...EASY_IDS,
  4,12,24,50,56,68,100,116,120,152,
  170,188,191,192,203,208,218,231,246,288,
  320,332,340,348,364,368,372,376,388,400,
  398,404,408,410,414,422,434,440,458,466,
  504,508,524,554,558,562,634,642,686,706,
  144,729,760,834,764,788,800,784,858,862,
  704,887,894,716,112,104,384
]);
// Hard: all countries (full PLAY)
let difficulty=localStorage.getItem('mer-diff')||'medium';
function diffPool(){
  if(difficulty==='easy') return PLAY.filter(id=>EASY_IDS.has(id));
  if(difficulty==='medium') return PLAY.filter(id=>MED_IDS.has(id));
  return PLAY;
}

// ── HELPERS ──────────────────────────────────────────────────────────────────
function flagImg(iso2,w=20,h=15){
  const code=(iso2||'').toLowerCase();
  return `<img class="sflag" src="https://flagcdn.com/${w}x${h}/${code}.png" width="${w}" height="${h}" onerror="this.style.visibility='hidden'" loading="lazy">`;
}
function haversine(a,b,c,d){
  const R=6371,r=Math.PI/180,dl=(c-a)*r,dm=(d-b)*r;
  const x=Math.sin(dl/2)**2+Math.cos(a*r)*Math.cos(c*r)*Math.sin(dm/2)**2;
  return R*2*Math.atan2(Math.sqrt(x),Math.sqrt(1-x));
}
function bearing(a,b,c,d){
  const r=Math.PI/180;
  return((Math.atan2(Math.sin((d-b)*r)*Math.cos(c*r),Math.cos(a*r)*Math.sin(c*r)-Math.sin(a*r)*Math.cos(c*r)*Math.cos((d-b)*r))*180/Math.PI)+360)%360;
}
function arrow(b){return['↑','↗','→','↘','↓','↙','←','↖'][Math.round(b/45)%8];}
function heatColor(dist){
  if(dist===0)return'#27ae60';
  const t=d3.scaleLog().domain([50,11000]).range([0,1]).clamp(true)(dist);
  return d3.interpolateRgbBasis(['#c0392b','#e67e22','#f1c40f','#fdf5e6'])(t);
}
function fmtd(d){return d>=1000?(d/1000).toFixed(1)+'k km':Math.round(d)+' km';}
function toast(msg,dur=2000){
  const el=document.createElement('div');
  el.className='t';el.textContent=msg;el.style.setProperty('--d',dur/1000+'s');
  document.getElementById('ts').appendChild(el);
  setTimeout(()=>el.remove(),dur+100);
}

// ── STATS ────────────────────────────────────────────────────────────────────
let ST=JSON.parse(localStorage.getItem('mer-st1')||'{"p":0,"w":0,"str":0,"max":0,"d":{}}');
function saveST(){localStorage.setItem('mer-st1',JSON.stringify(ST));}
function renderST(hi=null){
  document.getElementById('stp').textContent=ST.p;
  document.getElementById('stw').textContent=ST.p?Math.round(ST.w/ST.p*100)+'%':'0%';
  document.getElementById('stm').textContent=ST.max;
  const el=document.getElementById('shist');el.innerHTML='';
  const keys=Object.keys(ST.d).map(Number).sort((a,b)=>a-b);
  const mx=Math.max(...Object.values(ST.d),1);
  keys.forEach(k=>{
    const v=ST.d[k]||0,pct=Math.max(10,Math.round(v/mx*100));
    const r=document.createElement('div');r.className='hsr';
    r.innerHTML=`<span class="hsn">${k}</span><div class="hsb${k===hi?' hi':''}" style="width:${pct}%">${v}</div>`;
    el.appendChild(r);
  });
}

// ── GAME ─────────────────────────────────────────────────────────────────────
let G={answer:null,guesses:[],over:false};
const colorMap={}; // numeric topoId -> color string

// +d.id converts both "004" string and 4 number to the same numeric key
function applyColors(){
  if(!countryPaths)return;
  countryPaths.style('fill', d => colorMap[+d.id] || '#2a4235');
}
function resetColors(){
  for(const k in colorMap) delete colorMap[k];
  if(countryPaths) countryPaths.style('fill','#2a4235');
}

function newGame(){
  G={answer:(p=>p[Math.floor(Math.random()*p.length)])(diffPool()),guesses:[],over:false};
  resetColors();
  document.getElementById('gl').innerHTML='';
  document.getElementById('wo').classList.remove('on');
  document.getElementById('ci').value='';
  document.getElementById('ci').disabled=false;
  document.getElementById('sugg').style.display='none';
  document.getElementById('cicl').classList.remove('on');
  if(proj){rotating=true;startRot();} // idle spin until the first interaction
  setTimeout(()=>document.getElementById('ci').focus(),80);
}

function guess(id){
  if(G.over)return;
  if(G.guesses.find(g=>g.id===id)){toast('You already guessed this country!');return;}
  const cc=C[id],ca=C[G.answer];
  if(!cc||!ca)return;
  const dist=id===G.answer?0:haversine(cc.lat,cc.lon,ca.lat,ca.lon);
  const bear=id===G.answer?null:bearing(cc.lat,cc.lon,ca.lat,ca.lon);
  const col=heatColor(dist);
  G.guesses.unshift({id,dist,bear,col});

  // Color the country on globe using inline style (overrides CSS class)
  colorMap[id]=col;
  if(countryPaths) countryPaths.filter(d=>+d.id===id).style('fill',col);

  addRow(cc,dist,bear,col,G.guesses.length);
  rotateTo(cc.lat,cc.lon,600);

  if(id===G.answer){
    G.over=true;
    const cnt=G.guesses.length;
    ST.p++;ST.w++;ST.str++;ST.max=Math.max(ST.max,ST.str);
    ST.d[cnt]=(ST.d[cnt]||0)+1;
    saveST();
    document.getElementById('ci').disabled=true;
    SFX.win();
    setTimeout(()=>{
      const iso=(cc.iso2||'').toLowerCase();
      document.getElementById('wfl').src=`https://flagcdn.com/96x72/${iso}.png`;
      document.getElementById('wfl').alt=cc.n;
      document.getElementById('wn').textContent=cc.n;
      document.getElementById('wc').textContent=
        `Solved in ${cnt} ${cnt===1?'guess':'guesses'}`;
      document.getElementById('wo').classList.add('on');
      rotateTo(cc.lat,cc.lon,900);
    },700);
  }else{
    SFX.wrong();
  }
}

function addRow(cc,dist,bear,col,num){
  const list=document.getElementById('gl');
  const el=document.createElement('div');el.className='gi';
  const arw=bear!==null?arrow(bear):'🎯';
  const dt=dist===0?'<span style="color:#27ae60;font-weight:700">✓ Correct!</span>':fmtd(dist);
  const iso=(cc.iso2||'').toLowerCase();
  el.innerHTML=`
    <span class="gi-n">${num}</span>
    <img class="gfl" src="https://flagcdn.com/24x18/${iso}.png" width="24" height="18" style="border-radius:2px" onerror="this.style.visibility='hidden'" loading="lazy">
    <span class="gi-name">${cc.n}</span>
    <span class="gi-dist">${dt}</span>
    <span class="gi-ar">${arw}</span>
    <div class="gi-dot" style="background:${col}"></div>`;
  list.insertBefore(el,list.firstChild);
}

// ── AUTOCOMPLETE ─────────────────────────────────────────────────────────────
let sel=-1;
const names=CD.map(([id,n,iso2])=>({id,n,iso2}));

function filterN(q){
  if(!q.trim())return[];
  const lq=q.toLowerCase();
  return names
    .filter(x=>x.n.toLowerCase().includes(lq))
    .sort((a,b)=>a.n.toLowerCase().indexOf(lq)-b.n.toLowerCase().indexOf(lq))
    .slice(0,10);
}
function renderSugg(items){
  const el=document.getElementById('sugg');
  if(!items.length){el.style.display='none';return;}
  el.innerHTML=items.map((x,i)=>{
    const g=G.guesses.find(g=>g.id===x.id);
    const iso=(x.iso2||'').toLowerCase();
    return`<div class="si${i===sel?' act':''}" data-id="${x.id}">
      ${flagImg(x.iso2,20,15)}
      <span class="sn">${x.n}</span>
      ${g?`<span class="sd">${fmtd(g.dist)}</span>`:''}
    </div>`;
  }).join('');
  el.style.display='block';
  el.querySelectorAll('.si').forEach(el=>{
    el.addEventListener('pointerdown',e=>{e.preventDefault();pick(+el.dataset.id);});
  });
}
function pick(id){
  document.getElementById('ci').value='';
  document.getElementById('sugg').style.display='none';
  document.getElementById('cicl').classList.remove('on');
  sel=-1;guess(id);
}

const ci=document.getElementById('ci');
ci.addEventListener('input',e=>{
  sel=-1;renderSugg(filterN(e.target.value));
  document.getElementById('cicl').classList.toggle('on',!!e.target.value);
});
ci.addEventListener('keydown',e=>{
  const sugg=document.getElementById('sugg');
  const items=[...sugg.querySelectorAll('.si')];
  if(e.key==='ArrowDown'){
    e.preventDefault();sel=Math.min(sel+1,items.length-1);
    items.forEach((x,i)=>x.classList.toggle('act',i===sel));
    items[sel]?.scrollIntoView({block:'nearest'});
  }else if(e.key==='ArrowUp'){
    e.preventDefault();sel=Math.max(sel-1,-1);
    items.forEach((x,i)=>x.classList.toggle('act',i===sel));
    items[sel]?.scrollIntoView({block:'nearest'});
  }else if(e.key==='Enter'){
    e.preventDefault();
    const t=items[Math.max(sel,0)];
    if(t)pick(+t.dataset.id);
  }else if(e.key==='Escape'){
    sugg.style.display='none';
  }
});
document.getElementById('cicl').addEventListener('click',()=>{
  ci.value='';ci.focus();
  document.getElementById('sugg').style.display='none';
  document.getElementById('cicl').classList.remove('on');sel=-1;
});
document.addEventListener('pointerdown',e=>{
  if(!e.target.closest('#ia'))document.getElementById('sugg').style.display='none';
});

// ── GLOBE ────────────────────────────────────────────────────────────────────
let proj,pathFn,svgEl,countryPaths,gratPath,borderPath,outlinePath;
let baseRadius=200,currentZoom=1;
let rotating=false,rotTimer=null,geoWorld=null;

function setupGlobe(world,W,H){
  baseRadius=Math.min(W,H)*0.47;
  svgEl=d3.select('#globe').attr('width',W).attr('height',H);
  svgEl.selectAll('*').remove();

  proj=d3.geoOrthographic()
    .scale(baseRadius*currentZoom)
    .translate([W/2,H/2])
    .rotate([-15,-20,0])
    .clipAngle(90);
  pathFn=d3.geoPath().projection(proj);

  const ctries=topojson.feature(world,world.objects.countries);
  const bords=topojson.mesh(world,world.objects.countries,(a,b)=>a!==b);

  // Radial gradient gives the ocean a lit-sphere look
  const og=svgEl.append('defs').append('radialGradient')
    .attr('id','og').attr('cx','38%').attr('cy','32%').attr('r','75%');
  og.append('stop').attr('offset','0%').attr('stop-color','#17427c');
  og.append('stop').attr('offset','55%').attr('stop-color','#0c2a55');
  og.append('stop').attr('offset','100%').attr('stop-color','#06182f');

  svgEl.append('path').datum({type:'Sphere'}).attr('class','sph').style('fill','url(#og)').attr('d',pathFn);
  gratPath=svgEl.append('path').datum(d3.geoGraticule()()).attr('class','grat').attr('d',pathFn);

  countryPaths=svgEl.selectAll('.land')
    .data(ctries.features).join('path')
    .attr('class','land')
    .style('fill','#2a4235')  // inline style = default land color
    .attr('d',pathFn);

  borderPath=svgEl.append('path').datum(bords).attr('class','brd').attr('d',pathFn);
  outlinePath=svgEl.append('path').datum({type:'Sphere'}).attr('class','goutline').attr('d',pathFn);

  applyColors(); // Re-apply heat colors after rebuild (resize, etc.)

  setupInteraction(svgEl.node());
}

function setupInteraction(node){
  // setupGlobe runs again on every resize but the <svg> node persists —
  // bind only once or drag/zoom handlers stack and multiply their effect
  if(node.__bound)return;
  node.__bound=true;
  // Use pointer events directly for both drag-rotation and pinch-zoom
  const ptrs=new Map(); // pointerId -> {x,y}
  let pinch0=null,zoom0=1;

  node.addEventListener('pointerdown',e=>{
    e.preventDefault();
    node.setPointerCapture(e.pointerId);
    ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});
    rotating=false;
    if(rotTimer){rotTimer.stop();rotTimer=null;}
    if(ptrs.size===2){
      const pts=[...ptrs.values()];
      pinch0=Math.hypot(pts[0].x-pts[1].x,pts[0].y-pts[1].y);
      zoom0=currentZoom;
    }
  });

  node.addEventListener('pointermove',e=>{
    if(!ptrs.has(e.pointerId))return;
    const prev=ptrs.get(e.pointerId);
    const cur={x:e.clientX,y:e.clientY};
    ptrs.set(e.pointerId,cur);

    if(ptrs.size===1){
      // Single pointer: rotate globe
      const dx=cur.x-prev.x,dy=cur.y-prev.y;
      const[λ,φ]=proj.rotate();
      proj.rotate([λ+dx*.35,Math.max(-80,Math.min(80,φ-dy*.35))]);
      redraw();
    } else if(ptrs.size===2&&pinch0!==null){
      // Two pointers: pinch zoom
      const pts=[...ptrs.values()];
      const dist=Math.hypot(pts[0].x-pts[1].x,pts[0].y-pts[1].y);
      if(dist>0){
        currentZoom=Math.max(0.4,Math.min(6,zoom0*dist/pinch0));
        proj.scale(baseRadius*currentZoom);
        redraw();
      }
    }
  });

  const endPtr=e=>{
    ptrs.delete(e.pointerId);
    if(ptrs.size<2){pinch0=null;}
    if(ptrs.size===0){
    }
  };
  node.addEventListener('pointerup',endPtr);
  node.addEventListener('pointercancel',endPtr);

  // Mouse wheel zoom
  node.addEventListener('wheel',e=>{
    e.preventDefault();
    rotating=false;
    currentZoom=Math.max(0.4,Math.min(6,currentZoom*(e.deltaY>0?0.88:1.12)));
    proj.scale(baseRadius*currentZoom);
    redraw();
  },{passive:false});
}

function redraw(){
  if(!proj)return;
  countryPaths.attr('d',pathFn);
  gratPath.attr('d',pathFn);
  borderPath.attr('d',pathFn);
  outlinePath.attr('d',pathFn);
  svgEl.select('.sph').attr('d',pathFn);
  // inline styles persist through .attr('d') updates — no need to re-apply
}

function startRot(){
  if(rotTimer)rotTimer.stop();
  rotTimer=d3.timer(()=>{
    if(!rotating)return;
    const[λ,φ]=proj.rotate();
    proj.rotate([λ+0.1,φ]);
    // Lightweight redraw for auto-rotation (skip applyColors - fills don't change)
    countryPaths.attr('d',pathFn);
    gratPath.attr('d',pathFn);
    borderPath.attr('d',pathFn);
    outlinePath.attr('d',pathFn);
    svgEl.select('.sph').attr('d',pathFn);
  });
}

function rotateTo(lat,lon,dur=700){
  if(!proj)return;
  rotating=false;
  if(rotTimer){rotTimer.stop();rotTimer=null;}
  const from=proj.rotate(),to=[-lon,-lat,0];
  const ip=d3.interpolate(from,to);
  d3.transition().duration(dur).ease(d3.easeCubicOut)
    .tween('rot',()=>t=>{proj.rotate(ip(t));redraw();})
    .on('end',()=>{});
}

let resizeTimer=null;
window.addEventListener('resize',()=>{
  clearTimeout(resizeTimer);
  resizeTimer=setTimeout(()=>{
    if(!geoWorld)return;
    const w=document.getElementById('gw');
    const W=w.clientWidth,H=w.clientHeight;
    if(W<10||H<10)return;
    const rot=proj?proj.rotate():[-15,-20,0];
    setupGlobe(geoWorld,W,H);
    proj.rotate(rot);
    redraw();
  },120);
});

// ── MODALS ───────────────────────────────────────────────────────────────────
const closeAll=()=>document.querySelectorAll('.ov').forEach(o=>o.classList.remove('on'));
const openOv=id=>document.getElementById(id).classList.add('on');

document.getElementById('bhp').onclick=()=>openOv('ov-h');
document.getElementById('cl-h').onclick=closeAll;
document.getElementById('ov-h').onclick=e=>{if(e.target===e.currentTarget)closeAll();};
document.getElementById('bst').onclick=()=>{renderST(null);openOv('ov-s');};
document.getElementById('cl-s').onclick=closeAll;
document.getElementById('ov-s').onclick=e=>{if(e.target===e.currentTarget)closeAll();};
document.getElementById('sng').onclick=()=>{closeAll();newGame();};
document.getElementById('bng').onclick=()=>{
  if(activeGame==='flag'){newFlagGame();return;}
  if(!G.over&&G.guesses.length>0&&!confirm('Abandon current game?'))return;
  newGame();
};
document.getElementById('wng').onclick=()=>newGame();

// Keyboard shortcuts: Esc closes modals, Enter starts a new round from a win/lose overlay
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){closeAll();return;}
  if(e.key!=='Enter')return;
  if(document.getElementById('wo').classList.contains('on'))newGame();
  else if(document.getElementById('fwo').classList.contains('on'))newFlagGame();
});

// ── GAME SWITCHING ────────────────────────────────────────────────────────────
let activeGame='globe';
function switchGame(g){
  activeGame=g;
  document.getElementById('game-globe').style.display=g==='globe'?'':'none';
  document.getElementById('game-flag').style.display=g==='flag'?'':'none';
  document.getElementById('btn-globe').classList.toggle('active',g==='globe');
  document.getElementById('btn-flag').classList.toggle('active',g==='flag');
  document.querySelector('.htitle').innerHTML=g==='globe'?'Geo<em>IQ</em> ∞':'Flag<em>IQ</em> ∞';
  document.title=g==='globe'?'GeoIQ — Geography Games':'FlagIQ — Geography Games';
  if(g==='flag'){
    rotating=false; // don't burn CPU spinning a hidden globe
    if(!FG.answer)newFlagGame();else setTimeout(()=>document.getElementById('fci').focus(),80);
  }else{
    if(!G.over&&G.guesses.length===0&&proj){rotating=true;startRot();}
    setTimeout(()=>document.getElementById('ci').focus(),80);
  }
}
document.getElementById('btn-globe').onclick=()=>switchGame('globe');
document.getElementById('btn-flag').onclick=()=>switchGame('flag');

// ── DIFFICULTY ────────────────────────────────────────────────────────────────
function applyDiff(d){
  difficulty=d;
  localStorage.setItem('mer-diff',d);
  document.querySelectorAll('.dbtn').forEach(b=>b.classList.toggle('active',b.dataset.d===d));
}
document.querySelectorAll('.dbtn').forEach(b=>b.addEventListener('click',()=>{
  if(b.dataset.d===difficulty)return;
  applyDiff(b.dataset.d);
  if(activeGame==='globe') newGame();
  else newFlagGame();
}));
applyDiff(difficulty);

// ── FLAG GAME ─────────────────────────────────────────────────────────────────
const FT_COLS=6,FT_ROWS=4,MAX_FG=6;
const TILES_PER_WRONG=Math.floor(FT_COLS*FT_ROWS/MAX_FG); // =4
let FG={answer:null,guesses:[],over:false,tiles:[]};

function newFlagGame(){
  FG={answer:(p=>p[Math.floor(Math.random()*p.length)])(diffPool()),guesses:[],over:false,tiles:[]};
  const cc=C[FG.answer];
  const iso=(cc.iso2||'').toLowerCase();
  document.getElementById('fc').style.backgroundImage=`url(https://flagcdn.com/w640/${iso}.png)`;
  document.getElementById('fwo').classList.remove('on');
  document.getElementById('fci').value='';
  document.getElementById('fci').disabled=false;
  document.getElementById('fccl').classList.remove('on');
  document.getElementById('fsugg').style.display='none';
  document.getElementById('fgl').innerHTML='';
  buildFTiles();
  renderFHints();
  setTimeout(()=>document.getElementById('fci').focus(),80);
}

function buildFTiles(){
  const grid=document.getElementById('ftg');
  grid.innerHTML='';
  FG.tiles=[];
  for(let i=0;i<FT_COLS*FT_ROWS;i++){
    const d=document.createElement('div');
    d.className='ftile';
    grid.appendChild(d);
    FG.tiles.push({el:d,shown:false});
  }
}

function revealFTiles(n){
  const hidden=FG.tiles.filter(t=>!t.shown);
  for(let i=hidden.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[hidden[i],hidden[j]]=[hidden[j],hidden[i]];}
  hidden.slice(0,n).forEach((t,i)=>{
    t.shown=true;
    setTimeout(()=>{t.el.classList.add('shown');SFX.tile();},i*60);
  });
}

function revealAllFTiles(){
  FG.tiles.filter(t=>!t.shown).forEach((t,i)=>{
    t.shown=true;
    setTimeout(()=>{t.el.classList.add('shown');SFX.tile();},i*35);
  });
}

function renderFHints(){
  const el=document.getElementById('fhints');
  el.innerHTML='';
  for(let i=0;i<MAX_FG;i++){
    const d=document.createElement('div');d.className='fhd';
    const g=FG.guesses[i];
    if(g) d.classList.add(g.correct?'win':'used');
    el.appendChild(d);
  }
  const used=FG.guesses.filter(g=>!g.correct).length;
  const rem=MAX_FG-used;
  const ctr=document.getElementById('fguess-ctr');
  if(ctr) ctr.textContent=FG.over?'':(rem===0?'No guesses left':`${rem} guess${rem===1?'':'es'} remaining`);
}

function flagGuess(id){
  if(FG.over)return;
  if(FG.guesses.find(g=>g.id===id)){toast('Already guessed this!');return;}
  const cc=C[id];
  const correct=id===FG.answer;
  FG.guesses.push({id,correct});
  const list=document.getElementById('fgl');
  const row=document.createElement('div');
  row.className='fgi '+(correct?'fgi-ok':'fgi-no');
  const num=FG.guesses.length;
  row.innerHTML=`<span class="fgi-num">${num}</span>
    <span class="fgi-ic">${correct?'✅':'❌'}</span>
    <span class="fgi-nm">${cc.n}</span>`;
  list.appendChild(row);
  renderFHints();
  if(correct){
    FG.over=true;
    revealAllFTiles();
    SFX.win();
    setTimeout(()=>{
      const iso2=(cc.iso2||'').toLowerCase();
      document.getElementById('fwfl').src=`https://flagcdn.com/96x72/${iso2}.png`;
      document.getElementById('fwt').textContent='You got it! 🎉';
      document.getElementById('fwn').textContent=cc.n;
      document.getElementById('fwc').textContent=`Solved in ${FG.guesses.length} ${FG.guesses.length===1?'guess':'guesses'}`;
      document.getElementById('fwo').classList.add('on');
    },600);
  }else{
    SFX.wrong();
    revealFTiles(TILES_PER_WRONG);
    if(FG.guesses.length>=MAX_FG){
      FG.over=true;
      revealAllFTiles();
      SFX.lose();
      setTimeout(()=>{
        const ans=C[FG.answer];
        const iso2=(ans.iso2||'').toLowerCase();
        document.getElementById('fwfl').src=`https://flagcdn.com/96x72/${iso2}.png`;
        document.getElementById('fwt').textContent='Better luck next time!';
        document.getElementById('fwn').textContent=ans.n;
        document.getElementById('fwc').textContent=`The answer was: ${ans.n}`;
        document.getElementById('fwo').classList.add('on');
      },800);
    }
  }
  document.getElementById('fci').value='';
  document.getElementById('fsugg').style.display='none';
  document.getElementById('fccl').classList.remove('on');
}

// Flag game autocomplete
let fsel=-1;
const fciEl=document.getElementById('fci');
fciEl.addEventListener('input',e=>{
  fsel=-1;
  renderFSugg(filterN(e.target.value));
  document.getElementById('fccl').classList.toggle('on',!!e.target.value);
});
fciEl.addEventListener('keydown',e=>{
  const sugg=document.getElementById('fsugg');
  const items=[...sugg.querySelectorAll('.si')];
  if(e.key==='ArrowDown'){e.preventDefault();fsel=Math.min(fsel+1,items.length-1);items.forEach((x,i)=>x.classList.toggle('act',i===fsel));}
  else if(e.key==='ArrowUp'){e.preventDefault();fsel=Math.max(fsel-1,-1);items.forEach((x,i)=>x.classList.toggle('act',i===fsel));}
  else if(e.key==='Enter'){e.preventDefault();const t=items[Math.max(fsel,0)];if(t)fpick(+t.dataset.id);}
  else if(e.key==='Escape'){sugg.style.display='none';}
});
document.getElementById('fccl').addEventListener('click',()=>{
  fciEl.value='';fciEl.focus();
  document.getElementById('fsugg').style.display='none';
  document.getElementById('fccl').classList.remove('on');fsel=-1;
});
document.addEventListener('pointerdown',e=>{
  if(!e.target.closest('#fia2'))document.getElementById('fsugg').style.display='none';
},{passive:true});
function renderFSugg(items){
  const el=document.getElementById('fsugg');
  if(!items.length){el.style.display='none';return;}
  el.innerHTML=items.map((x,i)=>{
    const g=FG.guesses.find(g=>g.id===x.id);
    return`<div class="si${i===fsel?' act':''}" data-id="${x.id}">
      <span class="sn">${x.n}</span>
      ${g?`<span class="sd">${g.correct?'✓':'✗'}</span>`:''}
    </div>`;
  }).join('');
  el.style.display='block';
  el.querySelectorAll('.si').forEach(el=>{el.addEventListener('pointerdown',e=>{e.preventDefault();fpick(+el.dataset.id);});});
}
function fpick(id){
  fciEl.value='';
  document.getElementById('fsugg').style.display='none';
  document.getElementById('fccl').classList.remove('on');
  fsel=-1;flagGuess(id);
}
document.getElementById('fwng').onclick=()=>newFlagGame();

// ── START ─────────────────────────────────────────────────────────────────────
async function start(){
  try{
    geoWorld=await d3.json('https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json');
    document.getElementById('ld').style.display='none';
    // Double rAF: ensures flex layout is fully computed before measuring
    requestAnimationFrame(()=>requestAnimationFrame(()=>{
      const wrap=document.getElementById('gw');
      setupGlobe(geoWorld,wrap.clientWidth,wrap.clientHeight);
      newGame();
      // Allow deep-linking straight to the flag game (e.g. from the Wordle sidebar)
      if(location.hash==='#flag')switchGame('flag');
      if(!localStorage.getItem('mer-seen1')){
        localStorage.setItem('mer-seen1','1');
        openOv('ov-h');
      }
    }));
  }catch(e){
    document.getElementById('ld').innerHTML=
      '<p style="color:#ce9178;text-align:center;padding:20px">Failed to load map.<br>Check your internet and refresh the page.</p>';
  }
}
start();
