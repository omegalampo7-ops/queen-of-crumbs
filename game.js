const $=s=>document.querySelector(s),$$=s=>document.querySelectorAll(s),rnd=n=>Math.random()*n,pk=a=>a[rnd(a.length)|0],cl=(v,a,b)=>Math.max(a,Math.min(b,v));
let S={crumbs:25,q:1,best:0,journeyBest:0,endlessBest:0,royal:{0:'throne',5:'chandelier'},shake:1,mode:'waves',species:0,doctrine:0,tab:'palace'},R,x,W,H;
try{Object.assign(S,JSON.parse(localStorage.getItem('qoc_ar_v1')||'{}'))}catch(e){}
if(!Array.isArray(S.farm)||S.farm.length<6)S.farm=[0,0,0,0,0,0];
const save=()=>{try{localStorage.setItem('qoc_ar_v1',JSON.stringify(S))}catch(e){}};

// Organic Web Audio engine (warm sub drone + harmonic chimes + filtered noise)
let AC,OUT,NB,droneGain,lastHit=0;
const ac=()=>{
  if(!AC){AC=new(AudioContext||webkitAudioContext)()}
  if(AC.state=='suspended')AC.resume();
  if(!droneGain){
    droneGain=AC.createGain();droneGain.gain.value=.045;
    OUT=AC.createDynamicsCompressor();OUT.connect(AC.destination);droneGain.connect(OUT);
    const nb=AC.createBuffer(1,AC.sampleRate*4,AC.sampleRate),d=nb.getChannelData(0);let v=0;for(let i=0;i<d.length;i++){v=(v+.02*(Math.random()*2-1))/1.02;d[i]=v*3}
    const w=AC.createBufferSource();w.buffer=nb;w.loop=true;w.connect(droneGain);w.start();
    
  }
  return AC;
};
function tone(f,d,type='sine',v=.07,to,at=0,lpFreq=1700){
  try{const c=ac(),t=c.currentTime+at,o=c.createOscillator(),lp=c.createBiquadFilter(),g=c.createGain();
  o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(Math.max(20,to),t+d);
  lp.type='lowpass';lp.frequency.setValueAtTime(lpFreq,t);
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.015);g.gain.exponentialRampToValueAtTime(.0001,t+d);
  o.connect(lp);lp.connect(g);g.connect(OUT);o.start(t);o.stop(t+d+.02)}catch(e){}
}
function noise(d,v,f,qVal=2.1){
  try{const c=ac(),t=c.currentTime;if(!NB){NB=c.createBuffer(1,c.sampleRate,c.sampleRate);const a=NB.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}
  const n=c.createBufferSource(),q=c.createBiquadFilter(),g=c.createGain();n.buffer=NB;q.type='bandpass';q.frequency.value=f;q.Q.value=qVal;
  g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);n.connect(q).connect(g).connect(OUT);n.start(t,Math.random()*.6);n.stop(t+d+.02)}catch(e){}
}
const FAMK={BOOM:"fire",DMG:"fire",CRIT:"fire",FROST:"frost",PROJ:"frost",DODGE:"frost",SPARK:"lightning",RATE:"lightning",SPD:"lightning",THORN:"earth",REGEN:"earth",ORBIT:"earth",HP:"bone",LEECH:"bone",SOUL:"bone",EXEC:"bone",ACID:"insect",COLONY:"insect"};
const FAMC={fire:"#ff8a2b",frost:"#6fc3ff",lightning:"#ffe14d",earth:"#b07a3f",bone:"#efe6d0",insect:"#7ddc4a"};
const SFXSRC=window.SFXSRC||{};
function cardSfx(k){if(!k||!SFXSRC[k])return;try{var a=new Audio(SFXSRC[k]);a.volume=.8;a.play().catch(function(){})}catch(e){}}
const SKP={5:"M32 5V59M7 19L57 45M7 45L57 19M32 14L26 8M32 14L38 8M32 50L26 56M32 50L38 56M14 24L8 28M14 24L12 18M50 40L56 36M50 40L52 46M14 40L8 36M14 40L12 46M50 24L56 28M50 24L52 18",38:"M32 6A26 26 0 1 1 31.9 6M32 2V12M32 52V62M2 32H12M52 32H62M11 11L18 18M46 46L53 53M53 11L46 18M18 46L11 53",49:"M32 4V60M6 18L58 46M6 46L58 18M62 32L47 58L17 58L2 32L17 6L47 6ZM52 32L42 49L22 49L12 32L22 15L42 15ZM42 32L37 41L27 41L22 32L27 23L37 23Z",34:"M32 14A14 14 0 1 1 31.9 14M32 24V36M26 30H38",33:"M32 10C32 10 18 30 18 40A14 14 0 0 0 46 40C46 30 32 10 32 10ZM10 20L16 24M54 20L48 24M6 40H14M50 40H58",46:"M32 6L56 16V34C56 48 44 57 32 60C20 57 8 48 8 34V16ZM32 12V54",24:"M32 56C32 56 6 40 6 24A14 14 0 0 1 32 16A14 14 0 0 1 58 24C58 40 32 56 32 56ZM32 20L28 30L34 36L30 46",19:"M22 10C22 10 44 12 44 24C44 38 36 52 32 58C28 52 20 38 20 24ZM50 38C50 38 56 45 56 49A6 6 0 0 1 44 49C44 45 50 38 50 38Z",21:"M8 24C16 18 24 18 32 24C40 18 48 18 56 24C52 40 44 52 32 56C20 52 12 40 8 24ZM20 26L24 34M32 26V36M44 26L40 34",22:"M10 30H54V38C54 48 46 54 32 54C18 54 10 48 10 38ZM16 30L18 38M24 30L25 39M32 30V40M40 30L39 39M48 30L46 38",23:"M32 20C24 10 10 12 6 22C12 22 16 28 18 34C22 30 28 30 32 34C36 30 42 30 46 34C48 28 52 22 58 22C54 12 40 10 32 20Z",47:"M32 58V28M32 36C24 36 18 30 18 22C26 22 32 28 32 36M32 32C40 32 46 26 46 18C38 18 32 24 32 32",20:"M32 14A20 20 0 1 1 31.9 14M32 2V14M14 14L20 20M50 14L44 20M6 34H16M48 34H58M16 50L22 44M48 50L42 44",42:"M32 32A4 4 0 1 1 32 40A10 10 0 1 1 22 30A16 16 0 1 1 38 14A22 22 0 1 1 54 36A28 28 0 1 1 26 58"};
Object.assign(SKP,{14:"M32 10C24 10 18 18 18 28C18 38 24 44 32 44C40 44 46 38 46 28C46 18 40 10 32 10ZM24 48C24 48 21 54 23 57M32 47V58M40 48C40 48 43 54 41 57",18:"M24 10H40V20L46 30V52H18V30L24 20ZM26 36L38 44M38 36L26 44M32 32V48",21:"M8 26C18 20 26 20 32 26C38 20 46 20 56 26C50 40 42 50 32 54C22 50 14 40 8 26ZM20 28L24 36M32 28V38M44 28L40 36",27:"M20 12C20 12 14 20 14 24A6 6 0 0 0 26 24C26 20 20 12 20 12ZM38 24C38 24 32 32 32 36A6 6 0 0 0 44 36C44 32 38 24 38 24ZM28 38C28 38 22 46 22 50A6 6 0 0 0 34 50C34 46 28 38 28 38Z",2:"M20 18L14 10L24 14ZM44 18L50 10L40 14ZM32 20C26 20 22 26 22 34C22 42 26 48 32 48C38 48 42 42 42 34C42 26 38 20 32 20ZM32 26V42",3:"M6 46L18 34L28 42L38 30L50 38L58 28M10 52H54M32 12L28 22L34 28L30 38",4:"M14 50C14 44 20 40 20 34C20 28 16 26 16 26C22 26 28 32 28 40C28 46 22 50 14 50ZM40 46C40 40 46 36 46 30C46 24 42 22 42 22C48 22 54 28 54 36C54 42 48 46 40 46Z",9:"M16 26L20 14L26 22L32 10L38 22L44 14L48 26ZM32 30A16 16 0 1 1 31.9 30",10:"M32 10V44M28 40L32 46L36 40M18 18V46M14 42L18 48L22 42M46 18V46M42 42L46 48L50 42",11:"M12 52L52 12M18 46L24 52M46 18L52 24M14 44L20 50M44 16L50 22",13:"M32 18A6 6 0 1 1 31.9 18M32 24V40M26 28L20 36M38 28L44 36M32 40L26 50M32 40L38 50",15:"M20 44L44 20M24 48L18 42M40 24L46 18M32 32A22 12 0 1 1 31.9 32",16:"M36 6L22 30H32L26 58L44 28H34Z",17:"M32 6L38 22L54 16L44 30L58 38L42 40L46 58L32 46L18 58L22 40L6 38L20 30L10 16L26 22Z",18:"M32 10C32 10 18 28 18 38A14 14 0 0 0 46 38C46 28 32 10 32 10ZM32 30V44M26 33L38 41M38 33L26 41",29:"M32 8A20 20 0 1 1 31.9 8M18 26H46M18 34H46",31:"M14 20L30 32L14 44M30 20L46 32L30 44M46 20L58 32L46 44",37:"M32 14C32 14 20 26 20 36A12 12 0 0 0 44 36C44 26 32 14 32 14ZM32 4A28 28 0 1 1 31.9 4",48:"M16 26L20 14L26 22L32 10L38 22L44 14L48 26ZM34 30L26 42H32L28 56L40 40H34Z",50:"M32 12A18 18 0 1 1 31.9 12M12 44C20 36 44 36 52 44M18 52H46"});
const STGN={"nova": ["", "Lingering Acid", "Death Ring", "Corroded", "Twin Ring", ""], "bolt": ["", "Static Hold", "Jumping Bolt", "Scorched Ground", "Aimed Strike", ""], "wasps": ["", "Nurse Wasps", "Bursting Brood", "Marked Prey", "Queen Brood", ""], "quake": ["", "Open Cracks", "Second Fracture", "Shattered", "Undertow", ""], "fire": ["", "Ignited", "Spreading Fire", "Fireburst", "Wall of Fire", ""], "ice": ["", "Brittle", "Rim Freeze", "Shatter", "Frost Field", ""], "ants": ["", "Biting Guard", "Stunning Bite", "Death Burst", "Shielded Guard", ""]};
const STGNA={"nova": ["", "حمض باقى", "حلقة الموت", "متآكل", "حلقتين", ""], "bolt": ["", "تثبيت ساكن", "برق قافز", "أرض محروقة", "ضربة موجهة", ""], "wasps": ["", "دبابير ممرضة", "حضنة منفجرة", "فريسة موسومة", "حضنة الملكة", ""], "quake": ["", "شقوق مفتوحة", "شق تانى", "محطّم", "سحب سفلى", ""], "fire": ["", "موقد", "نار منتشرة", "انفجار جمر", "حيطة نار", ""], "ice": ["", "هش", "تجميد الحرف", "تفتيت", "حقل صقيع", ""], "ants": ["", "حارس عاضّ", "عضّة مثبّتة", "انفجار الموت", "حارس بدرع", ""]};
function stgName(k,n){const T=(/[؀-ۿ]/.test(t("acid_nova")))?STGNA:STGN;return (T[k]&&T[k][n])||""}
let lastPick=0;function sfx(k){if(k=='pickup'){const n=performance.now();if(n-lastPick<160)return;lastPick=n}
  if(k=='chomp'){noise(.16,.24,1800,1.6);tone(140,.22,'triangle',.16,42,0,600);tone(660,.28,'sine',.07,1320,.04,2400)}
  else if(k=='pickup'){tone(528,.22,'sine',.06,792,0,1600);tone(1056,.32,'sine',.03,1056,.06,2200)}
  else if(k=='hurt'){noise(.35,.32,420,1.2);tone(110,.45,'triangle',.12,36,0,340)}
  else if(k=='boss'){noise(.55,.35,240,1.4);tone(65,.65,'triangle',.14,28,0,220)}
  else if(k=='cmd'){tone(293.66,.35,'triangle',.06,293.66,0,900);tone(440,.45,'sine',.04,440,.08,1200)}
  else if(k=='skill'){tone(392,.4,'sine',.07,587.33,0,1400);tone(784,.6,'triangle',.04,784,.12,1800)}
  else if(k=='buy'){tone(440,.25,'triangle',.07,660,0,1500);tone(880,.35,'sine',.04,880,.08,2200)}
}
function thwack(){const n=performance.now();if(n-lastHit<140)return;lastHit=n;noise(.18,.2,4200+rnd(1200),.6);noise(.09,.2,600,1);tone(850,.08,'sine',.05,180);tone(120+Math.random()*35,.12,'sine',.12,48,0,500)}

let beat=0;setInterval(()=>{if(!AC||!mu)return;beat++;if(R&&R.on){if(R.p.hp<R.p.max*.5){tone(58,.16,'sine',.25,40);tone(52,.2,'sine',.18,36,.2)}if(Math.random()<.05)tone(1300+rnd(500),1.2,'triangle',.025,90,0,2500);if(beat%9==0)tone(49,3.5,'triangle',.09,46,0,300)}if(beat%5==0)for(let i=0;i<3;i++)tone(4300,.04,'sine',.012,4200,i*.07,6000);if(R&&R.on){noise(.018,.05,3000+rnd(1500),4);if(beat%3==0)noise(.015,.04,2200,5)}if(beat%2==0){const f=[220,261.6,293.7,329.6,392,440][[0,2,3,1,4,2,5,3][beat/2%8]];tone(f,1.1,'triangle',.028,f,0,1200)}},450);
const BCOL={a:'#8a9a2b',f:'#a30f16',b:'#c9a214',g:'#5f9a2f',m:'#b8a27a',w:'#d98b14',r:'#cdbb8a',n:'#a9c9a0',s:'#3f8fa8',c:'#7a8f1f',t:'#4f9f4f',k:'#4a8a9a'};
const TRB=()=>[t('enrages_when_wounded'),t('blinks_in_and_out'),t('drains_your_blood'),t('returns_your_shots'),t('ignores_knockback'),t('dodges_your_shots'),t('leaves_a_toxic_trail'),t('pulls_you_in'),t('spawns_young'),t('scatters_thorns_when_it_dies'),t('shell_absorbs_the_first_hits'),t('leaps_aside_when_hit')];let TR=TRB();
const ABB=()=>({d:t('splits_when_it_dies'),z:t('erratic_flight'),l:t('sudden_leap'),r:t('regenerates_health'),g:t('armour_cuts_damage'),c:t('charging_attack'),b:t('bursts_of_speed'),x:t('explodes_when_it_dies'),s:t('spits_venom'),w:t('webs_slow_you'),p:t('venomous_bite'),h:t('heals_its_kin')});let AB=ABB();
const RAR=[[t('normal'),'#a89b8c',1.5],[t('uncommon'),'#4da6ff',2.6],[t('rare'),'#c56cff',4.2],[t('legendary'),'#ffbe3b',6.5]];
const roll=()=>{const r=rnd(1);return r<.08?3:r<.24?2:r<.52?1:0};
const MAT=[t('amber'),t('obsidian'),t('thorn'),t('spore'),t('bone'),t('ember'),t('lantern'),t('venom')];
const STY=[t('ancient'),t('cursed'),t('hollow'),t('fallen'),t('dusky'),t('bleak'),t('gilded'),t('nocturnal')];

function shade(a,b,r){x.fill();const g=x.createRadialGradient(a-r*.3,b-r*.4,0,a,b,r*1.1);g.addColorStop(0,'#fff7');g.addColorStop(.45,'#fff0');g.addColorStop(1,'#000b');x.fillStyle=g;x.fill();x.stroke()}
function el(a,b,c,d,f){x.fillStyle=f;x.beginPath();x.ellipse(a,b,c,d,0,0,7);if(c<9||/^#(.{4}|.{8})$/.test(f)){x.fill();x.stroke()}else shade(a,b,Math.max(c,d))}
function box(a,b,c,d,f){x.fillStyle=f;x.beginPath();x.roundRect(a,b,c,d,4);x.fill();const g=x.createLinearGradient(a,b,a,b+d);g.addColorStop(0,'#fff4');g.addColorStop(1,'#0008');x.fillStyle=g;x.fill();x.stroke()}
function ln(...p){x.beginPath();x.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)x.lineTo(p[i],p[i+1]);x.stroke()}
function tri(f,...p){x.fillStyle=f;ln(...p,p[0],p[1]);x.fill()}
function pic(fn){const old=x,c=document.createElement('canvas');c.width=c.height=128;x=c.getContext('2d');x.scale(2,2);x.strokeStyle='#190b12';x.lineWidth=2.5;fn();x=old;return c}
function leg(a,b,c,d,e,f,g,h){x.lineWidth=3.5;ln(a,b,c,d);x.lineWidth=1.8;ln(c,d,e,f,g,h);x.lineWidth=1.5}
function shadow(a,b){x.fillStyle='#0005';x.beginPath();x.ellipse(0,6,a,b,0,0,7);x.fill()}
function ant(px,py,s,a,w,col,crown){x.save();x.translate(px,py);x.rotate(a);x.scale(s,s);x.strokeStyle='#180906';x.lineCap=x.lineJoin='round';shadow(30,13);
for(let i=-1;i<2;i++)for(const k of[-1,1]){const g=Math.sin(w+((i+k)&1)*3.14)*5;leg(i*4,k*3,i*9+g/2,k*16,i*16+g,k*19,i*19+g,k*25)}
el(-18,0,15+Math.sin(w/3),11,col);for(const q of[-24,-18,-12])ln(q,-8,q-3,0,q,8);el(-2,0,4,3,col);el(6,0,9,7,col);el(19,0,10,9,col);
for(const k of[-1,1]){ln(26,k*3,32,k*6,33,k*1);ln(23,k*5,31,k*14,40,k*11+Math.sin(w/2)*3);el(21,k*6,3.5,3,'#140806');el(22,k*6-1,1,1,'#fff')}
if(crown)tri('#ffc400',14,-9,3,-13,9,-5,1,0,9,5,3,13,14,9);x.restore()}
const gold='#e5a93c';

// 3 Real-World Ant Species
const SPECIES=[
  {name:t('leafcutter'),latin:'Atta',col:'#a83224',desc:t('two_guards_light'),apply:p=>{p.baby+=1;p.mag+=45;p.light+=40;p.max+=3}},
  {name:t('bullet_ant'),latin:'Paraponera',col:'#2c1722',desc:t('damage_critical_hits'),apply:p=>{p.dmg+=2.6;p.crit+=.12;p.rate*=1.08;p.max+=6}},
  {name:t('fire_ant'),latin:'Solenopsis',col:'#d94126',desc:t('speed_close_burn'),apply:p=>{p.rate*=.72;p.spd+=24;p.burn=true}}
];

const DOCTRINES=[
  [t('doctrine_of_war'),t('f_2_damage_fiercer_attacks'),p=>{p.dmg+=2;p.docWar=1}],
  [t('doctrine_of_harvest'),t('f_60_range_double_crumbs'),p=>{p.mag+=60;p.docHarv=1}],
  [t('doctrine_of_alchemy'),t('acid_pools_light'),p=>{p.acid=1;p.light+=40}],
  [t('doctrine_of_the_brood'),t('f_1_guard_fast_healing'),p=>{p.baby+=1;p.regen+=.18}]
];

// Dynamic anchor slots so furniture snaps naturally to the room architecture
const SLOTS={
  ceiling:[28,15,50,15,72,15],
  wallLeft:[16,42,16,64,16,84],
  wallRight:[84,42,84,64,84,84],
  floor:[38,86,50,86,62,86]
};
function snapSlot(zone,px,py){return[cl(px,8,92),cl(py,8,92)]}

// Royal Relic Lanterns & Treasures (each casts light in raids)
const ROYAL=[
[t('royal_throne'),60,t('f_5_hp_55_light'),'floor',p=>{p.max+=5;p.light+=55},()=>{tri(gold,12,40,10,8,22,18,32,4,42,18,54,8,52,40);box(16,18,32,28,'#8f1628');box(10,38,44,14,gold);el(32,11,4,4,'#ffcf5c')}],
[t('egg_nursery'),45,t('f_1_guard_35_light'),'wallRight',p=>{p.baby++;p.light+=35},()=>{el(32,46,30,14,'#7a4c22');for(const[a,b]of[[20,38],[32,32],[44,38]])el(a,b,7,10,'#fff0c2')}],
[t('amber_jar'),40,t('healing_70_light'),'wallLeft',p=>{p.regen+=.12;p.light+=70},()=>{box(14,20,36,40,'#b8e1f0aa');box(17,30,30,27,'#ffae19');el(32,43,8,11,'#fff7b2')}],
[t('crown_censer'),70,t('f_1_5_damage_65_light'),'floor',p=>{p.dmg+=1.5;p.light+=65},()=>{box(24,38,16,22,'#5e4738');box(16,30,32,10,'#63186e');el(32,20,7,9,'#ff9b26')}],
[t('silk_alcove'),35,t('f_4_hp_30_light'),'wallLeft',p=>{p.max+=4;p.light+=30},()=>{box(8,36,48,18,'#c29ce8');tri('#8f2362',4,6,60,6,52,16,32,11,12,16)}],
[t('firefly_chandelier'),50,t('f_110_deep_light'),'ceiling',p=>p.light+=110,()=>{ln(32,0,32,16);box(8,34,48,6,gold);for(const a of[12,32,52])el(a,46,7,7,'#ffe86b')}],
[t('nectar_fountain'),65,t('f_24_speed_45_light'),'floor',p=>{p.spd+=24;p.light+=45},()=>{box(8,46,48,15,'#788996');el(32,24,13,4,'#ffae19')}],
[t('war_banner'),30,t('f_6_crit_40_light'),'wallRight',p=>{p.crit+=.06;p.light+=40},()=>{ln(10,4,10,62);tri('#a81319',11,8,56,12,44,26,56,42,11,38)}],
[t('royal_guard'),80,t('f_1_shot_50_light'),'wallRight',p=>{p.n++;p.light+=50},()=>{ant(30,36,.95,-1.57,1,'#8d2b18');tri('#cfd8e0',44,14,50,0,56,14)}],
[t('crumb_vault'),55,t('f_55_range_60_light'),'floor',p=>{p.mag+=55;p.light+=60},()=>{box(8,28,48,32,'#6e3e1c');tri('#f2b84b',24,30,32,16,40,28)}]
];
S.royal=S.royal||{};
[[t('amber'),'#e89a1c'],[t('bone'),'#d8ccae'],[t('obsidian'),'#4b3a66'],[t('fungus'),'#4fbf95'],[t('gold'),'#e5b53c']].forEach(([m,c],j)=>[
[t('throne'),p=>p.max+=1,()=>{el(32,44,22,12,'#5a341d');tri(c,14,44,10,10,24,26,32,4,40,26,54,10,50,44)}],
[t('leaf_bed'),p=>p.regen+=.02,()=>{el(32,44,28,13,'#3f6b32');ln(6,44,58,44);el(20,38,10,7,c)}],
[t('torch'),p=>p.light+=8,()=>{ln(32,62,32,28);el(32,22,13,9,c);el(32,12,5,8,'#ffb02e')}],
[t('honey_pot'),p=>p.mag+=5,()=>{el(32,40,19,20,c);el(32,21,11,5,'#5a341d')}],
[t('hatchery'),p=>p.spd+=2,()=>{el(32,48,28,12,c);for(const a of[20,32,44])el(a,38,7,10,'#f4ead0')}],
[t('statue'),p=>p.dmg+=.15,()=>{box(18,48,28,12,'#4a3426');ant(32,30,.6,-1.57,0,c)}],
[t('store'),p=>p.mag+=3,()=>{el(32,46,27,15,'#5a341d');for(let i=0;i<7;i++)el(14+i*6,42-i%3*7,6,5,c)}],
[t('root_curtain'),p=>p.crit+=.005,()=>{for(let i=8;i<60;i+=10){ln(i,2,i+5,30,i-2,52);el(i-2,52,4,5,c)}}]
].forEach(([n,f,art])=>ROYAL.push([t('fur_name',{a:m,b:n}),20+j*20,t('fur_level',{n:num(j+1)}),'floor',p=>{for(let i=0;i<=j;i++)f(p)},art])));
const QQ=[t('the_dark_is_hungry_feed_me'),t('bring_me_a_whole_crumb_before_the_moul'),t('my_crown_is_a_bottle_cap_shining_in_bl'),t('every_worker_is_a_candle_in_the_pit')];

const IC={DMG:'M14 8C30 12 30 34 22 56C20 38 12 30 14 8ZM50 8C34 12 34 34 42 56C44 38 52 30 50 8Z',RATE:'M8 40C20 14 40 8 58 10C46 16 48 22 40 24C46 26 40 34 32 34C36 40 22 46 8 40Z',SPD:'M22 8C34 14 26 28 36 36C46 40 58 42 56 54L20 56C10 44 24 34 22 8Z',HP:'M32 56C-6 32 14 2 32 20C50 2 70 32 32 56Z',PROJ:'M6 48L34 26L28 20L58 6L46 36L40 30L14 56Z',CRIT:'M32 2L38 24L60 12L44 32L62 44L38 40L34 62L26 40L4 50L20 32L6 14L26 24Z',COLONY:'M32 8a9 9 0 1 1-.1 0M32 25a7 8 0 1 1-.1 0M32 40c14 6 12 22 0 22S18 46 32 40M24 30L8 20L4 30M40 30L56 20L60 30M22 46L8 52L8 62M42 46L56 52L56 62',ACID:'M32 4C40 22 52 32 50 44C48 64 16 64 14 44C12 32 24 22 32 4Z',ORBIT:'M12 14C20 6 26 16 22 20L44 42C50 38 60 46 50 52C52 62 40 62 40 52L18 28C10 32 2 20 12 14Z',SPARK:'M38 2L14 36H30L22 62L52 24H34L46 2Z',BOOM:'M32 4C36 20 52 22 52 42C52 66 12 66 12 42C12 30 20 26 20 16C28 22 26 30 30 32C38 24 28 16 32 4Z',FROST:'M32 2L37 22L54 12L44 28L62 32L44 37L54 52L37 42L32 62L27 42L10 52L20 37L2 32L20 28L10 12L27 22Z',LEECH:'M8 16C24 4 40 4 56 16L48 20L44 40L38 22L32 24L26 22L20 40L16 20ZM32 38C40 50 40 60 32 60S24 50 32 38Z',THORN:'M32 2L40 18L58 10L50 28L62 40L46 42L48 60L32 48L16 60L18 42L2 40L14 28L6 10L24 18Z',SOUL:'M40 10C62 14 60 46 38 46C28 46 24 36 30 28C20 34 24 52 6 58C16 42 6 34 22 18C28 12 34 9 40 10Z',EXEC:'M32 6C60 6 64 36 48 42L46 56H18L16 42C0 36 4 6 32 6Z',DODGE:'M4 20C30 4 52 8 62 4C56 22 46 20 48 28C40 30 42 36 34 38C34 46 24 44 10 58C20 40 6 36 4 20Z',REGEN:'M32 60C4 50 8 18 52 4C60 36 54 56 32 60Z'};
function skillIcon(kind,col,ov){return pic(()=>{const bgd=x.createRadialGradient(32,28,4,32,32,40);bgd.addColorStop(0,'#4a2030');bgd.addColorStop(1,'#070305');box(2,2,60,60,'#12070c');x.fillStyle=bgd;x.fillRect(5,5,54,54);
  x.strokeStyle='#ffffff18';x.lineWidth=1;for(let i=0;i<7;i++)ln(5,9+i*8,14+i*5,14+i*7,11+i*7,24+i*5);
  const P2=new Path2D(ov||IC[kind]||IC.SOUL),g=x.createLinearGradient(14,4,50,60);g.addColorStop(0,'#fff6e0');g.addColorStop(.35,col);g.addColorStop(1,'#1c0508');
  x.translate(32,32);x.scale(.8,.8);x.translate(-32,-32);x.lineJoin='round';x.shadowColor=col;x.shadowBlur=18;x.strokeStyle='#0c0305';x.lineWidth=5;x.stroke(P2);x.fillStyle=g;x.fill(P2);x.shadowBlur=0;x.strokeStyle='#fff8';x.lineWidth=1;x.stroke(P2);
  if(kind=='EXEC'){for(const a of[22,42])el(a,28,6,8,'#090204');tri('#090204',32,34,28,43,36,43);x.strokeStyle='#090204';for(const a of[26,32,38])ln(a,46,a,56)}
  x.fillStyle=col;for(let i=0;i<9;i++)x.fillRect((i*29)%64,(i*47)%60,2,3+i%3)})}

function relicDesc(i){const r=ROYAL[i];if(i<10)return r[2];const q={max:0,dmg:0,spd:0,light:0,crit:0,baby:0,regen:0,mag:0};r[4](q);const o=[];if(q.max)o.push(t('stat_max',{n:num(q.max)}));if(q.regen)o.push(t('stat_regen',{n:num(q.regen)}));if(q.mag)o.push(t('stat_mag',{n:num(q.mag)}));if(q.spd)o.push(t('stat_spd',{n:num(q.spd)}));if(q.dmg)o.push(t('stat_dmg',{n:num(q.dmg)}));if(q.crit)o.push(t('stat_crit',{n:num(Math.round(q.crit*100))}));if(q.light)o.push(t('stat_light',{n:num(q.light)}));return o.join(' \u00b7 ')}
function _note(id,txt){let d=document.getElementById(id+'_note');if(!d){d=document.createElement('div');d.id=id+'_note';d.className='note';const h=document.getElementById(id);if(h&&h.parentNode)h.parentNode.insertBefore(d,h.nextSibling)}d.textContent=txt}
function nest(){save();$$('.panel').forEach(p=>p.classList.toggle('on',p.id=='p-'+S.tab));
  $('#info').textContent=t('hud',{c:num(S.crumbs),w:num(S.best),j:num(S.journeyBest),x:num(15),h:num(S.endlessBest)});
  $$('#modeBtns button').forEach(b=>{b.classList.toggle('sel',b.dataset.m==S.mode);b.onclick=()=>{S.mode=b.dataset.m;nest()}});
  $('#antBtns').replaceChildren(...SPECIES.map((sp,i)=>{const b=document.createElement('button');b.className=S.species==i?'sel':'';b.innerHTML=`<b>${sp.name}</b><br><small>${sp.desc}</small>`;b.onclick=()=>{S.species=i;nest()};return b}));
  $$('#tabs button').forEach(b=>{b.classList.toggle('sel',b.dataset.t==S.tab);b.onclick=()=>{S.tab=b.dataset.t;$$('.panel').forEach(p=>p.classList.toggle('on',p.id=='p-'+S.tab));nest()}});
  $('#doctrines').replaceChildren(...DOCTRINES.map(([n,d],i)=>{const b=document.createElement('button');b.className=S.doctrine==i?'sel':'';b.innerHTML=`<b>${n}</b><br><small>${d}</small>`;b.onclick=()=>{S.doctrine=i;sfx('cmd');nest()};return b}));

  const room=$('#room');room.querySelectorAll('.f').forEach(e=>e.remove());
  const AT=[[50,58],[80,82],[18,58],[82,58],[18,82],[50,9],[34,93],[90,32],[66,93],[50,93]],AT2=[[30,48],[20,70],[10,30],[70,48],[80,70],[30,80],[70,80],[50,20]],top={};
  ROYAL.forEach((r,i)=>{if(S.royal[i])top[i<10?i:'t'+(i-10)%8]=i});
  for(const key in top){const i=top[key],pos=i<10?AT[i]:AT2[(i-10)%8],e=pic(ROYAL[i][5]);e.className='f';e.style.left=pos[0]+'%';e.style.top=pos[1]+'%';e.style.width='54px';e.style.pointerEvents='none';room.append(e)}

  $('#shop').replaceChildren(...ROYAL.map(([n,c,d,, ,a],i)=>{const b=document.createElement('button');b.innerHTML=`<b>${n}</b><br><small>${relicDesc(i)}<br>${S.royal[i]?t('in_the_palace'):t('n_crumbs',{n:num(c)})}</small>`;b.prepend(pic(a));b.disabled=!!S.royal[i]||S.crumbs<c;b.onclick=()=>{S.crumbs-=c;const z=SLOTS[ROYAL[i][3]];S.royal[i]=[12+i*19%76,48+i*13%44];sfx('buy');nest()};return b}));
  S.wp=S.wp||{};$('#shop').prepend(...WP.map(([k,n,ic,c])=>{const b=document.createElement('button');b.innerHTML=`<b>${n}</b><br><small>${S.wp[k]?t('starts_your_raid'):t('permanent_weapon_150')}</small>`;b.prepend(skillIcon(ic,c));b.disabled=!!S.wp[k]||S.crumbs<150;b.onclick=()=>{S.crumbs-=150;S.wp[k]=1;sfx('buy');nest()};return b}));
  const q=20*S.q;$('#qtext').textContent=t('queen_level',{n:num(S.q)});$('#feed').textContent=t('feed_n',{n:num(q)});$('#feed').disabled=S.crumbs<q;
  _note('antBtns',t('each_type_has_its_own_numbers'));_note('doctrines',t('choose_one_doctrine'));
  $('#shk').textContent=(S.shake?t('shake_low'):t('shake_off'));farm();
  S.seen2=S.seen2||{};
}
function farm(){$('#farm').replaceChildren(...S.farm.map((f,i)=>{const b=document.createElement('button'),left=Math.ceil((f+40000-Date.now())/1000),st=!t?0:left>0?1:2,need=i*2;
  if((S.best||0)<need){b.disabled=true;b.append(pic(()=>{box(18,30,28,22,'#6b5a4a');x.beginPath();x.arc(32,30,10,3.14,6.28);x.stroke()}),t('clear_wave_n',{n:num(need)}));return b}
  b.append(pic(()=>{el(32,52,26,8,'#5e371f');if(st==1){ln(32,50,32,36);el(39,36,8,4,'#4d7a42')}if(st==2){box(25,30,14,22,'#d9c59e');el(32,28,25,15,'#b8251e')}}),[t('plant_spore'),t('secs_n',{n:num(left)}),t('harvest_10')][st]);
  b.onclick=()=>{if(!st)S.farm[i]=Date.now();else if(st==2){S.farm[i]=0;S.crumbs+=10;sfx('pickup')}else return;nest()};return b}))}
setInterval(()=>R||farm(),1000);
$('#feed').onclick=()=>{S.crumbs-=20*S.q;S.q++;sfx('skill');nest()};
$('#shk').onclick=()=>{S.shake=S.shake?0:1;nest()};

const bg=$('#bg');let talk=0,quip=0,mu=true;
addEventListener('pointerdown',()=>{try{ac();if(droneGain)droneGain.gain.value=mu?.045:0}catch(e){}});
$('#mu').onclick=()=>{mu=!mu;$('#mu').textContent=(mu?t('music_on'):t('music_off'));if(droneGain)droneGain.gain.value=mu&&!R?.045:0};
bg.onpointerdown=()=>{talk=performance.now()+3500;quip=(quip+1)%4;sfx('cmd')};

function idle(t){if(!R){const w=bg.clientWidth,h=bg.clientHeight,m=w/2,r=Math.min(2,devicePixelRatio||1);bg.width=w*r;bg.height=h*r;x=bg.getContext('2d');x.scale(r,r);x.strokeStyle='#190b12';x.lineWidth=2;
  const g=x.createRadialGradient(m,160,20,m,200,h*.75);g.addColorStop(0,'#8a5a30');g.addColorStop(.6,'#43261a');g.addColorStop(1,'#120806');x.fillStyle=g;x.fillRect(0,0,w,h);
  for(let i=0;i<150;i++)el(i*97%w,i*61%h,2+i%4,1.5+i%3,i%3?'#2a150c88':'#a9784855');
  for(const[a,b,c,d]of[[30,100,34,46],[w-30,130,32,52],[m,h+5,56,70],[50,h-80,42,28],[w-55,h-70,46,30]]){el(a,b,c+7,d+7,'#6a4126');el(a,b,c,d,'#160a06')}
  x.lineWidth=3;x.strokeStyle='#2b180d';for(let i=0;i<14;i++){const a=i*w/13;ln(a,0,a+i%3*9-9,22+i*17%38,a+i%5*5-10,40+i*29%52)}x.lineWidth=2;x.strokeStyle='#190b12';
  el(m,205,100,30,'#5a341d');el(m,88-Math.sin(t/500),34,48+Math.sin(t/500)*2,'#b9855a');for(const q of[62,76,90,104])ln(m-30,q,m,q+7,m+30,q);
  ant(m,158,1.8+Math.min(S.q,10)*.03,1.57,0,'#5e1d30',true);
  for(let i=0;i<24;i++){const a=(i%2?w-62:62)+(i*13%34-17),b=205+(i*7%26);el(a,b,5,8,'#f1e6c6')}
  for(let i=0;i<8;i++){const a=i%2?w-14-i*3:14+i*3,b=180+i*27;box(a-2,b,4,10,'#cbbf9a');el(a,b,9,5,'#7dffc8')}
  for(let i=0;i<5;i++){const u=(t/11000+i/5)%1,y=h+20-u*(h-190),a=m+(i%2?14:-14);ant(a,y,.55,-1.57,t/70+i,SPECIES[S.species].col)}
  if(t<talk){box(10,196,w-20,32,'#2b141e');x.fillStyle='#ffe9a8';x.font='700 12px Fredoka,sans-serif';x.textAlign='center';x.fillText(QQ[quip],m,216,w-32)}}
requestAnimationFrame(idle)}

const M=2600,cv=$('#run canvas'),lampBtn=$('#lampBtn'),mx=cv.getContext('2d'),L=document.createElement('canvas'),lc=L.getContext('2d');
const P=[...Array(650)].map(()=>({x:rnd(M),y:rnd(M),k:rnd(9)|0,h:rnd(360)})),FF=[...Array(110)].map(()=>({x:rnd(M),y:rnd(M)}));
const BUGRAW=`a|100|45|d
f|25|95|z
f|200|120|z
g|20|70|l
a|40|55|r
a|45|60|d
b|0|60|g
m|35|80|z
w|48|95|c
r|20|115|b
f|175|140|c
g|90|65|l
n|30|32|g
b|15|55|x
g|120|75|l
w|52|105|s
s|280|85|l
s|0|80|w
c|18|100|p
r|130|50|p
b|60|70|h
t|95|70|c
k|32|65|p
b|355|55|c
g|55|90|d
s|22|75|w
w|40|115|s
b|65|50|g
a|8|100|p
k|260|70|s
b|165|60|g
b|40|70|c
t|80|55|r
f|140|85|s
a|12|125|p
m|45|100|z
b|220|60|c
c|0|115|x`;
function buildBUG(){return BUGRAW.split('\n').map((l,i)=>{const[body,h,v,ab]=l.split('|'),_b=TB(i),n=_b[0],story=_b[1],wis=_b[2],how=_b[3]||'';return{n,body,h:+h,v:+v,ab,story,wis,how,hp:+(1.4+i*.75).toFixed(1),r:14+i*.3,dmg:1+(i/10|0)}});}
let BUG=buildBUG();
function buildJourney(){return STAGES().split(',').map((n,i)=>({name:t('stage_name',{n:num(i+1),name:n}),left:8+i*3,boss:i%5==4,ground:['#395434','#4a3d2b','#2c463d','#3b2833','#2e242b'][i%5]}));}
let JOURNEY_STAGES=buildJourney();
const SKILLS=[
  [t('blood_fangs'),t('f_2_4_fang_damage'),'DMG','#ff4d4d',(p,m)=>{p.fangStep=.6*m;p.fangMax=2.4*m}],
  [t('venom_gulp'),t('f_26_fire_rate'),'RATE','#7dff6b',(p,m)=>{p.dblShot=1}],
  [t('abyssal_legs'),t('f_36_move_speed'),'SPD','#ffd27d',(p,m)=>{p.abyss=(p.abyss||0)+1}],
  [t('queen_carapace'),t('f_9_hp_and_a_full_heal'),'HP','#ff7597',(p,m)=>{p.carapace=1;p.max+=3*m;p.hp=p.max}],
  [t('swarm_volley'),t('f_2_extra_shots'),'PROJ','#d9ff3f',(p,m)=>{p.fan=1}],
  [t('bone_skewer'),t('f_2_pierce_and_range'),'PROJ','#fff3c4',(p,m)=>{p.pierce+=Math.ceil(m*1.4)}],
  [t('death_chomp'),t('f_14_deadly_crit'),'CRIT','#ffe23a',(p,m)=>{p.crit+=.07*m;p.critBoom=1}],
  [t('brood_guard'),t('f_2_guard_ants'),'COLONY','#ff9e44',(p,m)=>{p.baby+=Math.ceil(m*.6);p.guardCharge=1}],
  [t('plague_gland'),t('toxic_acid_pools'),'ACID','#88ff2b',(p,m)=>{p.acid=1;p.dmg+=1.3*m}],
  [t('bone_orbiters'),t('f_3_orbiting_bones'),'ORBIT','#f5e6c8',(p,m)=>{p.orbit=(p.orbit||0)+2;p.orbitKnock=1}],
  [t('storm_fang'),t('chained_lightning'),'SPARK','#66d9ff',(p,m)=>{p.spark=1;p.dmg+=1.5*m}],
  [t('cinder_burst'),t('fire_bursts'),'BOOM','#ff6a1a',(p,m)=>{p.boom=1;p.dmg+=1.6*m}],
  [t('frost_venom'),t('freeze_and_light'),'FROST','#7be4ff',(p,m)=>{p.frost=1;p.light+=40}]
];
SKILLS.push(
  [t('blood_drinker'),t('heals_on_every_kill'),'LEECH','#ff3355',(p,m)=>p.leech=(p.leech||0)+.8*m],
  [t('thorn_shell'),t('anything_that_touches_you_bleeds'),'THORN','#b6e85a',(p,m)=>p.thorn=(p.thorn||0)+4*m],
  [t('soul_hunger'),t('pulls_souls_from_afar'),'SOUL','#ff5040',(p,m)=>p.mag+=45*m],
  [t('reaper_jaw'),t('executes_the_weak'),'EXEC','#e8e0d0',(p,m)=>p.exec=Math.min(2,(p.exec||1)+.12*m)],
  [t('ghost_wings'),t('chance_to_dodge'),'DODGE','#9fe8ff',(p,m)=>p.dodge=Math.min(.4,(p.dodge||0)+.05*m)],
  [t('moss_heart'),t('steady_regeneration'),'REGEN','#63d96b',(p,m)=>p.regen+=.4*m]);
const TIERS=['c','c','c','c','r','c','r','r','r','r','r','r','r','l','r','c','l','l','c',
'c','r','c','r','r','l','c','r','c','c','r','c','r','c','r','c','l','r','r','r','c','r','c','l','r','c'];
const SKILL_POOL=()=>SKILLS.flatMap((s,i)=>Array(TIERS[i]==='l'?1:TIERS[i]==='r'?2:4).fill(s));
SKILLS.push(
  [t('ricochet_fang'),t('shots_bounce_to_one_more_enemy'),'DMG','#ff9d5c',(p,m)=>{p.ric=(p.ric||0)+m}],
  [t('split_sting'),t('every_hit_throws_two_shards'),'PROJ','#ffe08a',(p,m)=>{p.split=(p.split||0)+m}],
  [t('poison_stack'),t('venom_stacks_and_drains_health'),'ACID','#7dff6b',(p,m)=>{p.pstack=(p.pstack||0)+m}],
  [t('rupture'),t('f_50_against_slowed_and_frozen_enemies'),'CRIT','#bff3ff',(p,m)=>{p.rupt=(p.rupt||0)+m}],
  [t('bulwark_shell'),t('absorbs_the_first_two_hits_each_wave'),'HP','#ffd27d',(p,m)=>{p.bul=(p.bul||0)+Math.ceil(m*2)}],
  [t('second_wind'),t('saves_you_from_one_death'),'HP','#ff7597',(p,m)=>{p.sw=(p.sw||0)+1}],
  [t('extra_dash'),t('one_more_dash_charge'),'SPD','#7dff6b',(p,m)=>{p.dashN=(p.dashN||1)+Math.ceil(m)}],
  [t('dash_strike'),t('dashing_damages_what_you_pass'),'DMG','#ff4d4d',(p,m)=>{p.dashHit=(p.dashHit||0)+m}],
  [t('magnet_glands'),t('frenzy_crumb_buff'),'SOUL','#ff5040',(p,m)=>{p.frenzy=(p.frenzy||0)+m}],
  [t('greed'),t('every_crumb_is_worth_1'),'SOUL','#ffd700',(p,m)=>{p.greed=(p.greed||0)+Math.ceil(m)}],
  [t('boss_slayer'),t('f_25_damage_to_bosses_and_elites'),'DMG','#ff3b30',(p,m)=>{p.bslayer=(p.bslayer||0)+.25*m}],
  [t('guard_fury'),t('guards_hit_harder'),'COLONY','#ff9e44',(p,m)=>{p.gf=(p.gf||0)+.15*m}],
  [t('light_burn'),t('enemies_inside_your_light_burn'),'FROST','#fff3c4',(p,m)=>{p.lburn=(p.lburn||0)+.25*m}],
  [t('wide_glow'),t('f_60_light_radius'),'FROST','#ffe9a8',(p,m)=>{p.light*=1+.6*m;p.wglow=(p.wglow||0)+1}],
  [t('fear_scent'),t('close_enemies_flee_when_hit'),'SPD','#c56cff',(p,m)=>{p.fear=(p.fear||0)+m}],
  [t('knockback'),t('shots_push_enemies_back'),'PROJ','#9fe8ff',(p,m)=>{p.kb=(p.kb||0)+140*m}],
  [t('ward_pulse'),t('a_ring_pushes_every_four_seconds'),'ORBIT','#ffffff',(p,m)=>{p.ward=(p.ward||0)+1}],
  [t('silk_snare'),t('every_fifth_shot_roots_an_enemy'),'PROJ','#e8e0d0',(p,m)=>{p.snare=(p.snare||0)+1}],
  [t('corpse_burst'),t('dead_enemies_explode'),'BOOM','#ff6a1a',(p,m)=>{p.corpse=(p.corpse||0)+1}],
  [t('rampage'),t('f_4_damage_per_kill_in_the_wave'),'DMG','#ff4d4d',(p,m)=>{p.ramp=(p.ramp||0)+.04*m}],
  [t('adrenaline'),t('f_15_fire_rate_under_half_health'),'RATE','#7dff6b',(p,m)=>{p.adr=(p.adr||0)+.15*m}],
  [t('thick_carapace'),t('f_1_damage_from_every_hit'),'HP','#ffd27d',(p,m)=>{p.carap=(p.carap||0)+Math.ceil(m)}],
  [t('regrowth'),t('regrows_the_last_hit_after_two_second'),'REGEN','#63d96b',(p,m)=>{p.regrow=(p.regrow||0)+m}],
  [t('queen_s_wrath'),t('every_tenth_shot_is_a_guaranteed_crit'),'CRIT','#ffe23a',(p,m)=>{p.wrath=(p.wrath||0)+1}],
  [t('thorn_web'),t('whoever_hits_you_is_rooted_for_a_momen'),'THORN','#b6e85a',(p,m)=>{p.tweb=(p.tweb||0)+1}],
  [t('molting'),t('molt_desc'),'REGEN','#ffb3c1',(p,m)=>{p.molt=(p.molt||0)+1}]
);
const WP=[['nova',t('acid_nova'),'ACID','#88ff2b'],['bolt',t('sky_bolt'),'SPARK','#66d9ff'],['wasps',t('wasp_swarm'),'COLONY','#ffd23a'],['quake',t('earthquake'),'ORBIT','#d9a06a'],['fire',t('ember_trail'),'BOOM','#ff6a1a'],['ice',t('frost_storm'),'FROST','#9fe8ff']];
const ABS=WP.map(([k,n,ic,c])=>[n,t('ab_'+k),ic,c,(p,m)=>{p.ab=p.ab||{};p.ab[k]=(p.ab[k]||0)+Math.ceil(m/3)}]);
function powers(dt){const p=R.p,C=R.cds=R.cds||{};p.wt=(p.wt||0)-dt;if(p.ward&&p.wt<=0){p.wt=4;R.vfx.push({x:p.x,y:p.y,r:130,c:'#ffffff',l:.5});for(const e of R.e)if(Math.hypot(e.x-p.x,e.y-p.y)<130){const _a=Math.atan2(e.y-p.y,e.x-p.x);e.kx=Math.cos(_a)*520;e.ky=Math.sin(_a)*520}}near=d=>R.e.filter(e=>!e.boss&&Math.hypot(e.x-p.x,e.y-p.y)<d),dmg=(e,d,crit)=>{e.hp-=d;e.flash=.12;if(p.bossSlayer&&(e.boss||e.elite))e.hp-=d*.25;if(crit&&p.critBoom){burst(e.x,e.y,'#ffe23a',18);for(const o of R.e)if(o!==e&&Math.hypot(o.x-e.x,o.y-e.y)<70)dmg(o,d*.5)}};if(p.qTwice&&R.qagain>0){R.qagain-=dt;if(R.qagain<=0){R.qagain=0;const _R2=p.qWide?380:240;ring(_R2,'#ffb066');near(_R2).forEach(e=>{dmg(e,p.dmg*2);const _a=Math.atan2(e.y-p.y,e.x-p.x);e.kx=Math.cos(_a)*620;e.ky=Math.sin(_a)*620;if(p.qStun)e.slow=2.5});R.shake=Math.max(R.shake||0,11);noise(.7,.4,140,1.1)}}
  R.vfx=(R.vfx||[]).filter(v=>{v.l-=dt;x.strokeStyle=v.c;x.lineWidth=v.l*18;if(v.r){x.beginPath();x.arc(v.x,v.y,v.r*(1-v.l*2),0,7);x.stroke()}else ln(v.x,v.y-260,v.x+14,v.y-130,v.x-10,v.y-70,v.x,v.y);x.lineWidth=2;return v.l>0});
  for(const k in p.ab||{}){C[k]=(C[k]??1)-dt;if(C[k]>0)continue;const ev=p.evo?.[k],n=p.ab[k]*(ev?3:1),ring=(r,c)=>R.vfx.push({x:p.x,y:p.y,r,c,l:.45});C[k]={nova:6,bolt:4,wasps:5,quake:9,fire:.8,ice:12}[k];if(ev)C[k]*=.6;
    if(k=='nova'){ring(170,'#88ff2b');near(170).forEach(e=>dmg(e,p.dmg*(1+n)));noise(.3,.15,3500,.6)}
    if(k=='bolt')near(330).slice(0,n+1).forEach(e=>{dmg(e,p.dmg*(2+n));R.vfx.push({x:e.x,y:e.y,c:'#bdeeff',l:.25})});
    if(k=='wasps')for(let i=0;i<2+n;i++)R.shots.push({x:p.x,y:p.y,vx:rnd(600)-300,vy:rnd(600)-300,pierce:0,hit:new Set,l:2,seek:1});
    if(k=='quake'){const _R=p.qWide?380:240;ring(_R,'#d9a06a');near(_R).forEach(e=>{dmg(e,p.dmg*n);if(p.qStun)e.slow=2.5;const a=Math.atan2(e.y-p.y,e.x-p.x);e.kx=Math.cos(a)*600;e.ky=Math.sin(a)*600});if(p.qTwice&&!R.qagain)R.qagain=.6;R.shake=Math.max(R.shake||0,p.qWide?17:14);R.cracks=R.cracks||[];R.dust=R.dust||[];R.debris=R.debris||[];R.waves=R.waves||[];const _mkC=(x0,y0,a0,ln,w0,dp)=>{const steps=8,pts=[],nx=Math.cos(a0+1.5708),ny=Math.sin(a0+1.5708),spine=[[x0,y0]];let _x=x0,_y=y0,_a=a0;for(let i=1;i<=steps;i++){_a+=(rnd(1)-.5)*.5;_x+=Math.cos(_a)*ln/steps;_y+=Math.sin(_a)*ln/steps;spine.push([_x,_y])}for(let i=0;i<=steps;i++){const t=i/steps,s=spine[i],ww=Math.max(.5,w0*(1-t)*(1-t)),j=(rnd(1)-.5)*ww*1.15;pts.push([s[0]+nx*(ww+j),s[1]+ny*(ww+j)])}for(let i=steps;i>=0;i--){const t=i/steps,s=spine[i],ww=Math.max(.5,w0*(1-t)*(1-t)),j=(rnd(1)-.5)*ww*1.15;pts.push([s[0]-nx*(ww+j),s[1]-ny*(ww+j)])}R.cracks.push({pts,l:1,life:dp?1.8:3.0});if(dp<2)for(const bi of[2,4,6]){const s=spine[bi];_mkC(s[0],s[1],a0+(rnd(1)>.5?1:-1)*(1.05+rnd(.6)),ln*(.45+rnd(.35)),w0*.6,dp+1)}};for(let i=0;i<7;i++){const a=rnd(6.28),dd=18+rnd(150);_mkC(p.x+Math.cos(a)*dd,p.y+Math.sin(a)*dd,a+(rnd(1)-.5)*.4,60+rnd(70),7+rnd(9),0)}for(let i=0;i<30;i++){const a=rnd(6.28),spd=40+rnd(150);R.dust.push({x:p.x+Math.cos(a)*rnd(90),y:p.y+Math.sin(a)*rnd(90),vx:Math.cos(a)*spd,vy:Math.sin(a)*spd*.6,r:9+rnd(16),l:1})}for(let i=0;i<22;i++){const a=rnd(6.28),spd=120+rnd(260);R.debris.push({x:p.x,y:p.y,vx:Math.cos(a)*spd,vy:Math.sin(a)*spd,l:1,sz:2.6+rnd(3.4)})}R.waves.push({x:p.x,y:p.y,max:p.qWide?380:240,l:1});if(R.cracks.length>60)R.cracks=R.cracks.slice(-60);noise(.9,.55,120,1.2);tone(42,1.1,'sine',.22,22,0,600);tone(70,.7,'triangle',.1,30,.05,500);tone(190,.85,'triangle',.1,95,.01,900);tone(320,.55,'sine',.055,150,.03,1200);noise(.5,.35,320,1.1)}
    if(k=='fire'&&R.pools.length<12)R.pools.push({x:p.x,y:p.y,l:1+n*.6});
    if(k=='ice'){ring(330,'#9fe8ff');near(330).forEach(e=>e.slow=1.5+n)}}}
function elite(k,boss){const u=BUG[k],a=rnd(7),hp=(boss?260:90)*(1+R.wave*.12+R.time/300);R.e.push({k,x:cl(R.p.x+Math.cos(a)*330,20,M-20),y:cl(R.p.y+Math.sin(a)*330,20,M-20),hp,max:hp,v:boss?55:70,r:boss?52:30,h:u.h,at:2,at2:3,flash:0,slow:0,big:1,elite:1,boss2:boss,name:(boss?t('f_boss'):t('f_elite'))+u.n});sfx('boss')}
function bossFor(w){const i=(w/5|0)%4;if(!i)return false;elite([21,25,29][i-1],i);return true}
function events(dt){R.te=(R.te||0)+dt;R.tm=(R.tm||0)+dt;if(R.te>28){R.te=0;elite(6+rnd(22)|0)}if(R.mode=='endless'){R.tb=(R.tb||0)+dt;if(R.tb>150){R.tb=0;elite(pk([21,25,29]),1+rnd(3)|0)}}}
function eliteSkill(e,dt){e.at2-=dt;if(e.boss2==1&&e.at2<.7&&e.at2>0){e.x+=Math.cos(e.face)*330*dt;e.y+=Math.sin(e.face)*330*dt}if(e.at2>0)return;e.at2=4;
  if(e.boss2==2){for(let i=0;i<4;i++)R.e.push({k:16,x:e.x+rnd(80)-40,y:e.y+rnd(80)-40,hp:6,v:110,r:12,h:280,at:2,flash:0,slow:0,kid:1});return}
  if(e.boss2==1)return;const n=e.boss2?14:6;for(let i=0;i<n;i++){const a=i*6.28/n+e.at;R.es.push({x:e.x,y:e.y,vx:Math.cos(a)*170,vy:Math.sin(a)*170,l:2.2,n:2})}}
function merchant(){R.on=false;R.tm=0;const can=R.loot>=20;modal(t('merchant_n',{n:num(R.loot)}),[...[...WP].sort(()=>rnd(1)-.5).slice(0,3).map(([k,n,ic,c])=>[t('weapon_cost',{name:n,n:num(20)}),()=>{if(R.loot>=20){R.loot-=20;R.p.ab=R.p.ab||{};R.p.ab[k]=(R.p.ab[k]||0)+2}resume()},c,skillIcon(ic,c)]),[t('leave'),()=>resume()]]);if(!can)[...document.querySelectorAll('#modal button')].forEach(b=>{if(!new RegExp(t('leave')).test(b.textContent)){b.disabled=true;b.style.opacity=.4}})}
const fix=p=>{p.n=Math.min(p.n,16);p.rate=Math.max(p.rate,.07);p.spd=Math.min(p.spd,420);p.crit=Math.min(p.crit,.65);p.baby=Math.min(p.baby,5);p.light=Math.min(p.light,460)};

let last,stick,mv=[0,0],keys={};
function size(){W=innerWidth;H=cv.clientHeight||innerHeight;const d=Math.min(1.25,devicePixelRatio||1);cv.width=W*d;cv.height=H*d;mx.setTransform(d,0,0,d,0,0);L.width=W;L.height=H}
onresize=()=>R&&size();

function setCmd(c){if(!R)return;R.cmd=c;$$('#cmdBar button').forEach(b=>b.classList.toggle('act',b.dataset.c==c));sfx('cmd');say(R.p.x,R.p.y-28,c=='defend'?t('defend_circle'):t('attack_chase'),'#ffe23a',15)}
$$('#cmdBar button').forEach(b=>b.onclick=()=>setCmd(b.dataset.c));
function doDash(){if(!R||!R.on||R.p.dashCd>0)return;const p=R.p;p.dashCd=2.2/Math.max(1,(p.dashN||1));p.inv=.45;const a=p.a||0;const _ox=p.x,_oy=p.y;p.x=cl(p.x+Math.cos(a)*130,20,M-20);p.y=cl(p.y+Math.sin(a)*130,20,M-20);burst(p.x,p.y,'#ffe9a8',14);sfx('cmd');if(p.dashHit&&window.__hit){for(const e of R.e){if(Math.hypot(e.x-p.x,e.y-p.y)<110||Math.hypot(e.x-_ox,e.y-_oy)<110){window.__hit(e,p.dmg*(1+2*p.dashHit));burst(e.x,e.y,'#ffd27d',12)}}}if(p.abyss)for(const e of R.e){if(Math.hypot(e.x-p.x,e.y-p.y)<130||Math.hypot(e.x-_ox,e.y-_oy)<130){const _a2=Math.atan2(e.y-_oy,e.x-_ox);const _k=430*(1+.15*((p.abyss||1)-1));e.kx=Math.cos(_a2)*_k;e.ky=Math.sin(_a2)*_k;e.slow=Math.max(e.slow||0,.9);burst(e.x,e.y,'#8ff',10)}}}
$('#dashBtn').onclick=doDash;
lampBtn.onclick=()=>{if(R&&R.on&&R.nearLamp)openShop(R.nearLamp)};

function start(){
  const sp=SPECIES[S.species];
  const p={x:M/2,y:M/2,max:18+3*(S.q-1),dmg:2.5+.5*(S.q-1),spd:185,rate:0.38,n:1,pierce:1,mag:75,crit:.1,baby:2,regen:0,light:240,cd:0,inv:1,a:0,walk:0,dashCd:0,col:sp.col,acid:0,orbit:2,spark:0,boom:0,frost:0};
  ROYAL.forEach((r,i)=>S.royal[i]&&r[4](p));sp.apply(p);DOCTRINES[S.doctrine][2](p);fix(p);p.hp=p.max;
  if(droneGain)droneGain.gain.value=mu?.035:0;
  $('#nest').style.display='none';$('#run').style.display='block';$('#hudBtns').style.display='flex';$('#cmdBar').style.display='flex';size();
  const lanterns=[];
  R={p,mode:S.mode,wave:0,loot:0,xp:0,nextXp:12,time:0,shake:0,fx:[],txt:[],pools:[],lamps:[],lanterns,cmd:'defend',es:[],endlessTimer:0};
  for(const k in S.wp||{})(p.ab=p.ab||{})[k]=1;
  for(let k=0;k<BUG.length;k++){sprite(k,0);sprite(k,1)}
  const _bl={light:0};ROYAL.forEach((r,i)=>S.royal[i]&&r[4](_bl));DOCTRINES[S.doctrine][2](_bl);const _sl={light:0};sp.apply(_sl);const _buyLight=((_bl.light||0)+(_sl.light||0));p.max=Math.min(p.max,26+6*(S.q-1));p.hp=p.max;p.dmg=Math.min(p.dmg,8+2*(S.q-1));p.light=Math.min(p.light,Math.min(460,300+30*(S.q-1)+_buyLight));p.spd=Math.min(p.spd,220);p.n=Math.min(p.n,3);
  wave();resume();
}
$('#go').onclick=()=>{
  if(S.taught)return start();S.taught=1;save();
  modal(t('before_the_first_raid'),[[t('howto'),()=>{}],[t('start_the_raid'),()=>start()]]);
};
$('#pauseBtn').onclick=()=>{if(!R||!R.on)return;R.on=false;modal(t('paused'),[[t('resume'),()=>resume()],[t('book'),()=>openBook()],[t('lang'),()=>langModal()],[R.loot>0?t('retreat_with_n',{n:num(R.loot)}):t('back_to_nest'),()=>end()]])};
function resume(){mv=[0,0];stick=null;keys={};R.choosing=false;R.on=true;R.p.inv=Math.max(R.p.inv,1);x=mx;last=performance.now();cancelAnimationFrame(R.raf);R.raf=requestAnimationFrame(loop)}

function wave(){if(R&&R.p)R.p.caraUsed=0;R.rampN=0;
  const w=++R.wave;R.e=[];R.shots=[];R.drops=[];R.sp=0;
  if(R.mode=='journey'){const st=JOURNEY_STAGES[Math.min(w-1,14)];R.left=st.left;R.stageName=st.name;if(st.boss){if(!bossFor(w)){R.e.push({boss:1,h:0,k:-1,x:-99,y:-99,hp:140+w*30,r:54,t:1.8,talk:0,flash:0});sfx('boss')}}}
  else if(R.mode=='endless'){R.left=999999;R.stageName=t('endless_horror_2')}
  else{R.left=8+w*2;R.stageName=t('wave_n',{n:num(w)});if(w%5==0){if(!bossFor(w)){R.e.push({boss:1,h:0,k:-1,x:-99,y:-99,hp:120+w*26,r:54,t:1.8,talk:0,flash:0});sfx('boss')}}}
}
const flip=(c,q)=>c+q<20||c+q>M-20?c-q:c+q;
function spawn(){const top=Math.min(BUG.length,6+R.wave*3),k=Math.max(0,top-1-(rnd(1)**1.6*top|0)),b=BUG[k],big=rnd(1)<(R.mode=='endless'?.12:.07),a=rnd(7),d=Math.hypot(W,H)/2+40;
  R.e.push({k,x:flip(R.p.x,Math.cos(a)*d),y:flip(R.p.y,Math.sin(a)*d),hp:(b.hp*0.25+2.6)*(1+R.wave*0.45+R.time/150+(R.lv||0)*.1)*(big?3:1),v:Math.min(190,Math.max(95,b.v*(1.45+rnd(.35)))),r:b.r*(big?1.6:1),h:b.h,at:1+rnd(2),hat:big?3:0,big,flash:0,slow:0});if(R.mode!='endless')R.left--}

const SPR={};
function orb(a,b,rx,ry,c){const g=x.createRadialGradient(a-rx*.35,b-ry*.45,.5,a,b,Math.max(rx,ry)*1.15);g.addColorStop(0,'#fff9');g.addColorStop(.18,c);g.addColorStop(.7,c);g.addColorStop(1,'#050203');x.fillStyle=g;x.beginPath();x.ellipse(a,b,rx,ry,0,0,7);x.fill();x.strokeStyle='#050203';x.lineWidth=.9;x.stroke()}
function legs(n,L,W,c,f){x.strokeStyle=c;x.lineCap=x.lineJoin='round';for(let i=0;i<n;i++)for(const q of[-1,1]){const g=(i+f)%2?3:-3,y=-7+i*(n>3?5:8),d=(i-(n-1)/2)*7+g;x.lineWidth=W;ln(q*4,y,q*L*.55,y+d-4);x.lineWidth=W*.55;ln(q*L*.55,y+d-4,q*L*.82,y+d+3,q*L,y+d+9)}}
const eyes=(y,d,r,c='#120608')=>{for(const q of[-d,d]){const g=x.createRadialGradient(q,y,0,q,y,r*5.6);g.addColorStop(0,'#ffb0a0cc');g.addColorStop(.28,'#ff5a44aa');g.addColorStop(.6,'#ff2a1a66');g.addColorStop(1,'#ff2a1a00');x.fillStyle=g;x.beginPath();x.arc(q,y,r*5.6,0,7);x.fill();orb(q,y,r,r,'#ff2b1e');dot(q,y,r*.5,'#fff2ee')}},feel=(y,a,b)=>{x.strokeStyle='#140a08';x.lineWidth=1;for(const q of[-1,1])ln(q*3,y,q*a*.5,b+3,q*a,b)},wing=(a,w,h,c)=>{for(const q of[-1,1]){x.save();x.translate(q*4,-3);x.rotate(q*a);x.fillStyle=c;x.strokeStyle='#dde8';x.lineWidth=.6;x.beginPath();x.ellipse(0,h,w,h,0,0,7);x.fill();x.stroke();ln(0,0,0,h*1.8);ln(0,h*.4,w*.7,h*1.4);x.restore()}},dot=(a,b,r,c)=>{x.fillStyle=c;x.beginPath();x.arc(a,b,r,0,7);x.fill()};
const SP={
0:f=>{legs(3,19,1.4,'#3d5a1c',f);orb(0,8,13,17,'#8fc43a');orb(0,-10,7,7,'#79ad30');eyes(-12,5,2);feel(-15,17,4)},
1:f=>{legs(3,22,1.6,'#2a1c10',f);orb(0,12,9,12,'#b07a2a');orb(0,-1,10,10,'#8a6a40');wing(-.6-f*.3,8,16,'#cfe0ff55');orb(0,-13,7,6,'#7a5a34');eyes(-14,6,5,'#c41a12')},
2:f=>{legs(3,32,1.1,'#1d1a18',f);orb(0,15,3.5,17,'#6a4a3a');for(let y=6;y<30;y+=5)ln(-3,y,3,y);orb(0,-5,5,7,'#4a3a32');wing(-.5-f*.3,5,18,'#dfe8f055');orb(0,-15,4,4,'#2a201c');x.strokeStyle='#100';x.lineWidth=1.4;ln(0,-18,0,-34);feel(-17,11,-28)},
6:f=>{legs(3,23,2.2,'#0d0d0d',f);orb(0,6,18,19,'#d8150f');x.strokeStyle='#160404';x.lineWidth=1.2;ln(0,-11,0,25);dot(0,-9,4,'#111');for(const q of[-1,1]){dot(q*9,-3,3.6,'#111');dot(q*12,9,4,'#111');dot(q*6,18,3.2,'#111')}orb(0,-14,11,7,'#111');for(const q of[-7,7])dot(q,-15,3,'#f4f1e4');orb(0,-21,6,4,'#111');feel(-23,11,-29)},
8:f=>{legs(3,22,2,'#1a1208',f);orb(0,12,11,15,'#e8a414');for(const y of[6,14,21]){x.fillStyle='#17100a';x.fillRect(-10,y,20,4)}orb(0,-4,10,9,'#a8761c');for(let i=0;i<60;i++)dot((i*7)%20-10,(i*11)%17-12,.7,'#ffd872');wing(-.8-f*.3,6,14,'#e8f4ff66');orb(0,-16,7,6,'#1c140a');eyes(-16,6,3.4);feel(-21,9,-31)},
9:f=>{legs(3,30,1.8,'#4a1f0c',f);orb(0,6,12,22,'#8a3a12');ln(0,-6,7,27);ln(0,-6,-5,27);orb(0,-13,11,7,'#a85a22');orb(0,-20,5,4,'#3a1808');feel(-22,30,6)},
10:f=>{legs(3,17,1.2,'#112',f);for(let i=0;i<8;i++)orb(0,7+i*5,3.2-i*.15,3.4,i%2?'#1590b8':'#0d4a66');wing(1.45+f*.1,5,19,'#bfeaff55');wing(1.85-f*.1,5,17,'#bfeaff55');orb(0,-3,6,8,'#1f7f6a');eyes(-13,5,5.5,'#2fd0a0')},
23:f=>{legs(3,27,2.6,'#1a0b08',f);orb(0,11,13,17,'#4a1a10');ln(0,-4,0,28);orb(0,-8,12,7,'#35120c');orb(0,-17,9,6,'#2a0e08');for(const q of[-1,1]){tri('#7a2a16',q*5,-20,q*17,-30,q*12,-44,q*5,-42,q*11,-36,q*8,-34,q*10,-30,q*3,-23)}},
27:f=>{legs(3,28,3,'#141008',f);orb(0,10,16,19,'#8a7a22');for(let i=0;i<14;i++)dot((i*9)%24-12,(i*13)%28-2,1.3,'#181206');orb(0,-10,12,8,'#17120c');tri('#17120c',-4,-12,-3,-34,0,-46,3,-34,4,-12);tri('#c08a30',-1,-28,0,-36,1,-28)}};
SP[3]=f=>{x.strokeStyle='#3a1a0c';x.lineCap='round';for(const q of[-1,1]){x.lineWidth=5.2;ln(q*2,12,q*9,6,q*12,20);dot(q*12,20,2.6,'#3a1a0c');x.lineWidth=2.6;ln(q*12,20,q*19,33);x.lineWidth=1.2;ln(q*19,33,q*25,39)}x.strokeStyle='#2a1208';for(const q of[-1,1]){x.lineWidth=1.8;ln(q*3,-4,q*10,2,q*13,10)}orb(0,6,7,17,'#5a2410');orb(0,-9,6,7,'#3f1a0a');orb(0,-17,4,4,'#2a1006');dot(-2,-19,1.2,'#ffb14a');dot(2,-19,1.2,'#ffb14a');x.strokeStyle='#2a1006';x.lineWidth=1;ln(-2,-21,-5,-27);ln(2,-21,5,-27);x.strokeStyle='#1a0a04';for(let y=-6;y<20;y+=4){x.lineWidth=.7;ln(-7,y,-11,y-3);ln(7,y,11,y-3)}};SP[4]=f=>{x.strokeStyle='#4a4038';x.lineCap='round';for(let i=0;i<3;i++)for(const q of[-1,1]){const y=-6+i*9;x.lineWidth=2.6;ln(q*6,y,q*17,y-2+i*2);x.lineWidth=1.4;ln(q*17,y-2+i*2,q*23,y+5+i*2);ln(q*23,y+5+i*2,q*19,y+9+i*2)}orb(0,6,15,14,'#b9a68c');x.strokeStyle='#6a5a48';x.lineWidth=1.1;for(const y of[-2,4,10,16])ln(-12,y,12,y);orb(0,-10,7,6,'#8d7a62');eyes(-13,4.4,1.8,'#2a1a10');feel(-15,9,-24)};SP[5]=f=>{legs(3,20,1.6,'#7a6a4a',f);for(let i=0;i<5;i++)orb(Math.sin(i+f)*1.2,4+i*5,7-i*.6,4.6,i%2?'#e8dcc0':'#cdbf9e');box(-9,-24,18,15,'#e6d9b8');x.strokeStyle='#8a7450';x.lineWidth=2.6;x.lineCap='round';ln(-6,-25,-12,-35);ln(6,-25,12,-35);dot(-4,-17,1.6,'#3a2a18');dot(4,-17,1.6,'#3a2a18');feel(-26,9,-34)};SP[7]=f=>{legs(3,16,1.2,'#3a2a18',f);orb(0,9,8,16,'#6a4a2a');for(let i=0;i<7;i++)dot(i%2?3:-3,-2+i*4,1.7,'#c8a06a');wing(1.15+f*.12,16,22,'#b08a5a99');wing(.75-f*.1,12,15,'#8a6a4099');orb(0,-12,6,6,'#4a3218');eyes(-15,4,2.2,'#2a1a08');x.strokeStyle='#4a3218';x.lineWidth=1.6;for(const q of[-1,1])for(let i=0;i<3;i++)ln(q*2,-16,q*7,-24-i*2,q*12+i*2,-27-i*2)};SP[11]=f=>{legs(2,20,1.4,'#4a5a20',f);orb(0,10,7,20,'#7a8a2a');ln(0,-8,0,26);for(const q of[-1,1]){x.strokeStyle='#5a6a1a';x.lineWidth=4.4;ln(q*4,4,q*15,-6,q*8,16);x.lineWidth=2.2;ln(q*8,16,q*16,30)}orb(0,-12,7,7,'#8a9a3a');eyes(-15,5.5,3,'#1a1a08');feel(-18,10,-30)};SP[13]=f=>{legs(3,16,1.6,'#1a0f08',f);orb(0,8,14,16,'#3a2a14');orb(0,-6,10,7,'#241a0c');orb(0,24,4,3,'#ff7a1a');tri('#ffb347',-3,26,3,26,0,38);x.strokeStyle='#120a04';x.lineWidth=1.4;ln(0,-4,0,24);dot(-6,2,3,'#ffe9b044')};SP[16]=f=>{legs(4,18,2,'#1a1410',f);orb(0,10,13,12,'#2a221a');orb(0,-6,11,9,'#3a2e22');dot(-5,-9,3.4,'#f4f1e4');dot(5,-9,3.4,'#f4f1e4');dot(-9,-4,2.4,'#f4f1e4');dot(9,-4,2.4,'#f4f1e4');dot(-5,-9,1.6,'#100');dot(5,-9,1.6,'#100');x.strokeStyle='#4a3a2a';for(let i=0;i<10;i++){x.lineWidth=.8;const a=i*6.28/10;ln(Math.cos(a)*13,10+Math.sin(a)*12,Math.cos(a)*17,10+Math.sin(a)*16)}};SP[17]=f=>{legs(4,26,1.6,'#100c0a',f);orb(0,12,15,14,'#100c0a');tri('#d4100f',-5,8,5,8,0,15,5,22,-5,22,0,15);orb(0,-6,7,7,'#1a1410');eyes(-14,4.6,2,'#d4100f')};SP[21]=f=>{legs(2,22,1.4,'#3a5a1a',f);orb(0,14,6,20,'#5a8a2a');orb(0,-4,5,9,'#6a9a32');tri('#7aaa3a',-7,-14,7,-14,0,-26);dot(-4,-19,1.6,'#101808');dot(4,-19,1.6,'#101808');x.strokeStyle='#4a7a22';x.lineCap='round';for(const q of[-1,1]){x.lineWidth=2.8;ln(q*4,-8,q*13,-18);x.lineWidth=1.6;ln(q*13,-18,q*8,-30);ln(q*8,-30,q*13,-33)}feel(-26,9,-34)};SP[22]=f=>{legs(4,18,1.8,'#2a1a10',f);orb(0,4,10,13,'#4a2a14');for(const q of[-1,1]){x.strokeStyle='#5a3418';x.lineWidth=3;ln(q*7,-6,q*16,-12);x.lineWidth=2.2;ln(q*16,-12,q*22,-8);ln(q*22,-8,q*25,-13);ln(q*25,-13,q*22,-18)}for(let i=0;i<5;i++)orb(Math.sin(i*.8)*4,17+i*2.6,5-i*.5,4,i%2?'#4a2a14':'#3a2010');orb(0,31,3.4,3,'#ffb347');tri('#ffd27d',-2,33,2,33,0,40);eyes(-12,4,2,'#1a0f08')};SP[37]=f=>{for(let i=0;i<10;i++){const y=18-i*4.2;orb(Math.sin(i*.5)*2,y,7-i*.25,4.2,i%2?'#5a4a2a':'#43361f');for(const q of[-1,1]){x.strokeStyle='#2a2010';x.lineWidth=1.1;ln(q*(6-i*.2),y,q*(11-i*.2),y+3)}}orb(0,-26,6,5,'#6a5632');feel(-30,7,-36);eyes(-14,4,1.6,'#120c04')};SP[12]=f=>{el(0,18,14,7,'#b8a888');orb(-2,2,15,15,'#8a6a3a');x.strokeStyle='#5a4420';x.lineWidth=2.6;x.beginPath();for(let a=0;a<16;a+=.25)x.lineTo(-2+Math.cos(a)*a*0.85,2+Math.sin(a)*a*0.85);x.stroke();orb(10,-12,7,6,'#c8b898');dot(8,-16,1.8,'#2a1a0c');dot(12,-16,1.8,'#2a1a0c');x.strokeStyle='#c8b898';x.lineWidth=2;ln(9,-17,7,-26);ln(12,-17,14,-26);dot(7,-27,1.6,'#2a1a0c');dot(14,-27,1.6,'#2a1a0c')};SP[15]=f=>{legs(3,18,1.6,'#1a1208',f);for(let i=0;i<4;i++)orb(0,6+i*5,6-i*.5,4,i%2?'#e8c020':'#1a1408');orb(0,-6,5,7,'#e8c020');wing(-.9-f*.25,10,18,'#dfe8ff55');orb(0,-14,5,5,'#1a1408');eyes(-12,3.6,2.4,'#c81a12');tri('#2a2010',-2,26,2,26,0,34)};SP[18]=f=>{for(let i=0;i<9;i++){const y=20-i*4.6,xo=Math.sin(i*.6)*3;for(const q of[-1,1]){x.strokeStyle='#2a1a10';x.lineWidth=1.2;ln(xo+q*5,y,xo+q*11,y+2)}orb(xo,y,6-i*.3,4.4,i%2?'#8a3a1a':'#6a2a10')}orb(0,-24,6,5,'#7a3018');feel(-28,8,-34);x.strokeStyle='#7a3018';x.lineWidth=1.4;ln(-4,-26,-10,-33);ln(4,-26,10,-33)};SP[25]=f=>{legs(4,30,3.4,'#241a12',f);orb(0,12,16,15,'#3a2a1c');orb(0,-6,10,8,'#4a3624');dot(-4,-9,2.2,'#f4f1e4');dot(4,-9,2.2,'#f4f1e4');x.strokeStyle='#5a4630';for(let i=0;i<14;i++){x.lineWidth=.9;const a=i*6.28/14;ln(Math.cos(a)*15,12+Math.sin(a)*14,Math.cos(a)*20,12+Math.sin(a)*19)}};SP[30]=f=>{legs(3,20,2,'#1a1408',f);orb(0,10,15,16,'#2a6a4a');x.strokeStyle='#123a28';x.lineWidth=1.6;ln(0,-4,0,24);ln(-10,4,10,4);orb(0,-8,11,7,'#1a4a34');tri('#2a6a4a',-8,-12,8,-12,0,-26);dot(-4,-16,1.8,'#e8d070');dot(4,-16,1.8,'#e8d070');orb(0,-34,9,9,'#8a7a4a')};SP[32]=f=>{x.strokeStyle='#4a3a1a';x.lineCap='round';x.lineWidth=4.6;ln(0,-14,0,30);for(const q of[-1,1]){x.lineWidth=1.8;ln(q*2,2,q*14,10,q*18,26);ln(q*2,-4,q*12,-14,q*16,-26)}x.lineWidth=2.6;ln(0,-14,-3,-22);ln(0,-14,3,-22);orb(0,-12,4,4,'#5a4a24');dot(-1.6,-13,1,'#120c04');dot(1.6,-13,1,'#120c04')};SP[35]=f=>{legs(2,14,1.4,'#3a2a18',f);orb(0,8,9,16,'#4a3a1a');wing(1.2+f*.1,18,24,'#8a7a4a99');wing(.8-f*.1,13,16,'#6a5a3099');orb(0,-10,7,8,'#3a2a10');dot(0,-11,4.2,'#e8dcb0');dot(-1.8,-12,1.3,'#2a1a08');dot(1.8,-12,1.3,'#2a1a08');x.fillStyle='#2a1a08';x.fillRect(-1.6,-8,3.2,1.6);feel(-20,4,-26)};SP[36]=f=>{legs(3,22,3.6,'#140f08',f);orb(0,8,18,20,'#2a1a10');x.strokeStyle='#100a04';x.lineWidth=1.8;ln(0,-8,0,28);for(const q of[-1,1])dot(q*8,6,4,'#4a3a1a44');orb(0,-14,12,8,'#1a1008');tri('#2a1a08',-4,-18,4,-18,0,-34);dot(-6,-16,1.6,'#e8d070');dot(6,-16,1.6,'#e8d070')};SP[14]=f=>{legs(3,16,1.2,'#3a5a1a',f);tri('#7a9a3a',-11,10,11,10,0,-16);orb(0,6,9,12,'#8aa83a');x.strokeStyle='#5a7a22';x.lineWidth=1.2;ln(-9,2,9,2);ln(-7,8,7,8);orb(0,-16,6,5,'#9ab84a');eyes(-14,4.6,2,'#1a2408');feel(-20,7,-28)};SP[19]=f=>{legs(3,18,1.6,'#2a3a18',f);tri('#5a7a2a',-15,-6,15,-6,11,14,-11,14,0,22);orb(0,4,11,13,'#6a8a32');x.strokeStyle='#2a3a12';x.lineWidth=1.4;ln(0,-6,0,18);orb(0,-14,7,5,'#4a6a22');eyes(-13,4.4,2,'#12180a');feel(-18,7,-26)};SP[20]=f=>{legs(3,18,1.6,'#1a1a10',f);orb(0,8,13,16,'#22221a');orb(0,20,7,6,'#7aff3a');dot(0,20,4,'#d6ff9a');orb(0,-8,9,6,'#1a1a12');eyes(-14,4.4,2,'#7aff3a');feel(-18,7,-26)};SP[24]=f=>{legs(2,22,1.6,'#4a5a10',f);orb(0,10,8,22,'#8a9a20');ln(0,-8,0,28);for(const q of[-1,1]){x.strokeStyle='#6a7a18';x.lineWidth=5;ln(q*4,2,q*16,-10,q*9,16);x.lineWidth=2.4;ln(q*9,16,q*18,32)}orb(0,-14,8,8,'#9aaa28');eyes(-16,6,3,'#1a1a08');feel(-20,11,-32);tri('#e8c020',-8,-20,8,-20,0,-30);dot(0,-30,2.4,'#ffd860')};SP[26]=f=>{legs(3,20,2,'#1a1208',f);for(let i=0;i<4;i++)orb(0,7+i*5,7-i*.5,4.4,i%2?'#e8a014':'#1a1208');orb(0,-6,6,8,'#e8a014');wing(-.95-f*.25,11,19,'#dfe8ff55');orb(0,-15,6,5,'#1a1208');eyes(-13,4,2.6,'#c81a12');x.strokeStyle='#e8c070';x.lineWidth=2.6;ln(-4,-18,-9,-24);ln(4,-18,9,-24);tri('#2a2010',-2,28,2,28,0,37)};SP[28]=f=>{legs(4,20,2.2,'#0a0a0a',f);orb(0,4,12,15,'#161616');for(const q of[-1,1]){x.strokeStyle='#222';x.lineWidth=3.4;ln(q*8,-6,q*17,-13);x.lineWidth=2.4;ln(q*17,-13,q*23,-9);ln(q*23,-9,q*26,-14);ln(q*26,-14,q*23,-19)}for(let i=0;i<5;i++)orb(Math.sin(i*.8)*4,19+i*2.8,5.4-i*.5,4.2,i%2?'#161616':'#0d0d0d');orb(0,34,3.6,3,'#c8a020');tri('#ffd860',-2,36,2,36,0,43);eyes(-13,4.4,2,'#c8a020')};SP[29]=f=>{legs(4,22,2.4,'#2a0a3a',f);orb(0,4,13,16,'#4a1060');for(const q of[-1,1]){x.strokeStyle='#6a1a8a';x.lineWidth=3.6;ln(q*9,-6,q*18,-13);x.lineWidth=2.6;ln(q*18,-13,q*24,-9);ln(q*24,-9,q*27,-14);ln(q*27,-14,q*24,-19)}for(let i=0;i<5;i++)orb(Math.sin(i*.8)*4,20+i*3,5.6-i*.5,4.4,i%2?'#5a1470':'#3a0a4a');orb(0,36,3.8,3.2,'#c86aff');tri('#e8a0ff',-2,38,2,38,0,45);eyes(-14,4.6,2.2,'#e8a0ff');dot(0,4,6,'#b04aff44')};SP[31]=f=>{legs(3,16,2,'#5a4a2a',f);orb(0,8,12,15,'#7a6a44');orb(0,-12,8,7,'#6a5a34');x.strokeStyle='#3a2a14';x.lineWidth=3.4;x.lineCap='round';ln(-5,-16,-13,-26,-16,-34);ln(5,-16,13,-26,16,-34);dot(-6,-14,1.8,'#1a1208');dot(6,-14,1.8,'#1a1208');x.strokeStyle='#5a4a2a';for(let i=0;i<8;i++){x.lineWidth=.8;const a=i*6.28/8;ln(Math.cos(a)*11,8+Math.sin(a)*14,Math.cos(a)*15,8+Math.sin(a)*18)}};SP[33]=f=>{legs(3,16,1.4,'#2a2a18',f);orb(0,10,14,12,'#4a5a3a');wing(1.35+f*.1,18,20,'#cfe8ff66');wing(1.75-f*.1,15,17,'#cfe8ff66');x.strokeStyle='#2a3a1a';x.lineWidth=1.2;for(let y=-2;y<20;y+=5)ln(-11,y,11,y);orb(0,-8,12,7,'#3a4a2a');dot(-7,-9,3.2,'#e8c020');dot(7,-9,3.2,'#e8c020');dot(-7,-9,1.6,'#100');dot(7,-9,1.6,'#100')};SP[34]=f=>{legs(3,18,1.8,'#5a1a0a',f);orb(0,12,8,13,'#c81a0a');orb(0,4,3,3,'#8a1008');orb(0,-2,6,7,'#c81a0a');orb(0,-11,6,5,'#8a1008');dot(-3,-13,1.6,'#ffd860');dot(3,-13,1.6,'#ffd860');x.strokeStyle='#2a0a04';x.lineWidth=2;ln(-2,-14,-6,-20);ln(2,-14,6,-20);for(let y=8;y<24;y+=5)dot(0,y,1.2,'#5a0a04')};SP[3]=f=>{legs(2,18,1.6,'#3a1a0c',f);for(const q of[-1,1]){x.strokeStyle='#3a1a0c';x.lineCap='round';x.lineJoin='round';x.lineWidth=5;ln(q*3,10,q*11,4,q*13,18);dot(q*13,18,2.6,'#3a1a0c');x.lineWidth=2.4;ln(q*13,18,q*20,32);x.lineWidth=1.2;ln(q*20,32,q*26,38)}orb(0,8,7,15,'#5a2410');orb(0,-6,6,7,'#43200e');orb(0,-15,4.5,4.5,'#2a1006');eyes(-15,3.2,2.2);feel(-18,6,-25);x.strokeStyle='#1a0a04';for(let y=-4;y<20;y+=4){x.lineWidth=.7;ln(-6,y,-10,y-3);ln(6,y,10,y-3)}};SP[4]=f=>{legs(3,20,2,'#4a4038',f);for(const q of[-1,1]){x.strokeStyle='#4a4038';x.lineWidth=1.3;ln(q*17,-4,q*23,3);ln(q*17,4,q*23,11)}orb(0,7,14,13,'#b9a68c');x.strokeStyle='#6a5a48';x.lineWidth=1.1;for(const y of[0,6,12])ln(-11,y,11,y);orb(0,-8,8,6,'#8d7a62');orb(0,-15,5,4.5,'#7a6a52');eyes(-15,3.4,2);feel(-18,6,-25)};SP[5]=f=>{legs(3,18,1.7,'#8a7a5a',f);for(let i=0;i<4;i++)orb(0,6+i*5,6-i*.4,4.4,i%2?'#e8dcc0':'#cdbf9e');orb(0,-6,6,6,'#ddd0ae');box(-8,-24,16,14,'#e6d9b8');x.strokeStyle='#8a7450';x.lineWidth=2.6;x.lineCap='round';ln(-5,-25,-11,-34);ln(5,-25,11,-34);eyes(-17,3.4,2);feel(-27,7,-33)};{const _eyeAt={6:[-14,5,2.6],13:[-8,4,2],16:[-9,5,2.6],18:[-24,4,2],21:[-19,4,2],30:[-16,4,2],31:[-14,4,2],32:[-13,2,1.6],33:[-9,5,2.6],34:[-13,3.4,2],35:[-10,4,2],36:[-16,5,2.4]};for(const k in _eyeAt){const _f=SP[k];if(!_f)continue;const _e=_eyeAt[k];SP[k]=(f)=>{_f(f);eyes(_e[0],_e[1],_e[2])}}}
{const gey=(cx,cy,r)=>{const g=x.createRadialGradient(cx,cy,0,cx,cy,r*3.4);g.addColorStop(0,'#ff7a6acc');g.addColorStop(.42,'#ff2a1a77');g.addColorStop(1,'#ff2a1a00');x.fillStyle=g;x.beginPath();x.arc(cx,cy,r*3.4,0,7);x.fill();orb(cx,cy,r,r,'#ff2b1e');dot(cx,cy,r*.38,'#ffd9cf')};
SP[16]=f=>{legs(4,18,2,'#1a1410',f);orb(0,10,13,12,'#2a221a');orb(0,-6,11,9,'#3a2e22');gey(-5,-9,3.4);gey(5,-9,3.4);gey(-9,-3,2.2);gey(9,-3,2.2);x.strokeStyle='#4a3a2a';for(let i=0;i<10;i++){x.lineWidth=.8;const a=i*6.28/10;ln(Math.cos(a)*13,10+Math.sin(a)*12,Math.cos(a)*17,10+Math.sin(a)*16)}};
SP[25]=f=>{legs(4,30,3.4,'#241a12',f);orb(0,12,16,15,'#3a2a1c');orb(0,-6,10,8,'#4a3624');gey(-4,-9,2.6);gey(4,-9,2.6);x.strokeStyle='#5a4630';for(let i=0;i<14;i++){x.lineWidth=.9;const a=i*6.28/14;ln(Math.cos(a)*15,12+Math.sin(a)*14,Math.cos(a)*20,12+Math.sin(a)*19)}};
SP[30]=f=>{legs(3,20,2,'#1a1408',f);orb(0,10,15,16,'#2a6a4a');x.strokeStyle='#123a28';x.lineWidth=1.6;ln(0,-4,0,24);ln(-10,4,10,4);orb(0,-8,11,7,'#1a4a34');tri('#2a6a4a',-8,-12,8,-12,0,-26);gey(-4,-15,2.2);gey(4,-15,2.2);orb(0,-34,9,9,'#8a7a4a')};
SP[33]=f=>{legs(3,16,1.4,'#2a2a18',f);orb(0,10,14,12,'#4a5a3a');wing(1.35+f*.1,18,20,'#cfe8ff66');wing(1.75-f*.1,15,17,'#cfe8ff66');x.strokeStyle='#2a3a1a';x.lineWidth=1.2;for(let y=-2;y<20;y+=5)ln(-11,y,11,y);orb(0,-8,12,7,'#3a4a2a');gey(-7,-9,3);gey(7,-9,3)}}
{const _a2=SP[2];SP[2]=f=>{_a2(f);eyes(-15,2.8,1.9)};const _a27=SP[27];SP[27]=f=>{_a27(f);eyes(-16,4,2.2)}}
function art(k,f){if(SP[k])return SP[k](f);const u=BUG[k],B=u.body,c=`hsl(${u.h} ${35+k%3*12}% ${22+k%4*4}%)`,d=`hsl(${u.h} 30% 10%)`,w=f?3:-3,line=(W2,...p)=>{x.lineWidth=W2;ln(...p)};x.lineCap=x.lineJoin='round';
  if(B!='n'){const n=B=='c'?9:B=='s'||B=='k'?4:3;for(let i=0;i<n;i++)for(const q of[-1,1]){const g=i%2?w:-w,y=B=='c'?i*5-16:-9+i*(n==4?6:9),ky=y+(i-(n-1)/2)*5+g,L2=B=='s'?1.2:1;x.strokeStyle='#0b0507';line(3.4,q*5,y,q*15*L2,ky-4);line(2.2,q*15*L2,ky-4,q*23*L2,ky+3);line(1.2,q*23*L2,ky+3,q*28*L2,ky+9,q*31*L2,ky+8);for(let h=8;h<24;h+=4)line(.6,q*h*L2,ky-3,q*(h+3)*L2,ky-7)}}
  if('bwmrg'.includes(B)||B=='f'){}
  if(B=='b'){orb(0,8,15,19,c);x.strokeStyle='#050203';line(1.2,0,-6,0,26);for(const a of[-10,-5,5,10])line(.5,a,-3,a*1.2,8,a*.6,22);orb(0,-11,11,7,d)}
  else if(B=='s'){orb(0,13,14,16,d);orb(0,-6,10,10,c);tri(u.h<20?'#c0151b':c,-5,6,5,6,0,13,5,21,-5,21,0,13)}
  else if(B=='c'){for(let i=8;i>=0;i--)orb(Math.sin(i+f)*2,i*5-16,8-i*.3,4.5,i%2?c:d)}
  else if(B=='n'){orb(0,-2,7,24,'#6f7048');orb(2,8,17,17,c);x.strokeStyle='#0008';x.beginPath();for(let a=0;a<19;a+=.3)x.lineTo(2+Math.cos(a)*a*.85,8+Math.sin(a)*a*.85);x.stroke()}
  else if(B=='k'){orb(0,3,10,13,c);for(let i=0;i<6;i++)orb(Math.sin(i*.55)*9,17+i*5-i*i*.7,5-i*.4,4,d);tri('#e8c070',-2,26,8,20,3,34);x.strokeStyle='#0b0507';for(const q of[-1,1]){line(4,q*7,-7,q*19,-14);orb(q*19,-23,6,9,c);tri(d,q*15,-28,q*19,-40,q*20,-28)}}
  else if(B=='t'){orb(0,14,8,19,c);orb(0,-6,4,14,d);x.strokeStyle=c;for(const q of[-1,1]){line(5,q*4,-10,q*18,-16);line(3,q*18,-16,q*7,-31);for(let i=0;i<4;i++)line(.8,q*(16-i*2),-19-i*3,q*(12-i*2),-18-i*3)}tri(c,-9,-18,9,-18,0,-27)}
  else{orb(0,13,B=='r'?12:9,17,c);orb(0,-3,7,8,d);x.strokeStyle='#000a';for(let y=5;y<28;y+=4)line(1.1,-8,y,0,y+2,8,y);if(B=='w')for(const y of[9,17,24]){x.fillStyle='#f1b21c';x.fillRect(-7,y,14,3)}}
  if(B!='n'&&B!='t')orb(0,-16,7,7,d);
  for(const q of[-1,1]){tri('#d9c49a',q*5,-20,q*11,-26,q*9,-31,q*2,-34,q*6,-28,q*3,-27,q*5,-24);x.strokeStyle='#1a0c0e';line(1,q*3,-20,q*12,-28+w/2,q*19,-32+w);orb(q*5,-17,3,3.6,'#e8150f')}
  if('fwm'.includes(B))for(const q of[-1,1]){x.save();x.translate(q*5,-4);x.rotate(q*(-.55-f*.3));x.fillStyle=B=='m'?c:'#bcd8e855';x.strokeStyle='#e8f4ff66';x.beginPath();x.ellipse(0,17,B=='m'?11:7,21,0,0,7);x.fill();x.stroke();for(const a of[-4,0,4])line(.5,0,0,a,34);x.restore()}}
function sprite(k,f){return SPR[k+'_'+f]||(SPR[k+'_'+f]=(()=>{const old=x,c=document.createElement('canvas');c.width=c.height=192;x=c.getContext('2d');x.translate(96,96);x.scale(2.4,2.4);
  art(k,f);x.globalCompositeOperation='source-atop';
  const g=x.createLinearGradient(-18,-20,18,22);g.addColorStop(0,`hsla(${BUG[k].h+70},80%,65%,.35)`);g.addColorStop(.45,'#fff0');g.addColorStop(1,'#0007');x.fillStyle=g;x.fillRect(-40,-40,80,80);
  const m=k%4;x.fillStyle=x.strokeStyle=k%3?'#0006':'#ffe9b055';x.lineWidth=1+k%3*.6;
  if(m==0)for(let y=2;y<28;y+=4+k%3)ln(-16,y,0,y+3,16,y);else if(m==1)for(let i=0;i<5+k%4;i++){x.beginPath();x.arc((i%2?1:-1)*(3+i*k%9),i*4-4,1.5+(i+k)%3,0,7);x.fill()}else if(m==2)for(let i=0;i<60;i++)x.fillRect((i*37+k*11)%30-15,(i*53)%46-20,1.2,1.2);else{ln(0,-16,0,27);for(let y=-4;y<24;y+=6)ln(-12,y+5,0,y,12,y+5)}
  x=old;return c})())}
function bug(e,t){if(e.boss)return drawRaw(e,t);const s=e.r/18*(1+Math.max(0,e.flash)),c=sprite(e.k,(t/110|0)&1);const _dk=R?R.darkNow||0:0;if(_dk>.35){const _a=(e.face??-1.57),_d=e.r*.8,_hx=e.x+Math.cos(_a)*_d,_hy=e.y+Math.sin(_a)*_d,_rr=e.r*(1.1+1.1*_dk);x.save();x.globalCompositeOperation='lighter';const _g=x.createRadialGradient(_hx,_hy,0,_hx,_hy,_rr);_g.addColorStop(0,'rgba(255,120,100,'+(0.85*_dk)+')');_g.addColorStop(.3,'rgba(255,50,30,'+(0.42*_dk)+')');_g.addColorStop(1,'rgba(255,40,25,0)');x.fillStyle=_g;x.beginPath();x.arc(_hx,_hy,_rr,0,7);x.fill();const _g2=x.createRadialGradient(_hx,_hy,0,_hx,_hy,e.r*.55);_g2.addColorStop(0,'rgba(255,235,230,'+(0.9*_dk)+')');_g2.addColorStop(1,'rgba(255,80,60,0)');x.fillStyle=_g2;x.beginPath();x.arc(_hx,_hy,e.r*.55,0,7);x.fill();x.restore()}x.save();x.translate(e.x,e.y);
  if(e.elite){x.strokeStyle=e.boss2?'#ff3030':'#ffc400';x.lineWidth=3;x.beginPath();x.arc(0,0,e.r+9+Math.sin(t/150)*3,0,7);x.stroke();x.fillStyle='#c22';x.fillRect(-30,-e.r-12,60*Math.max(0,e.hp/e.max),4);(R.lbl=R.lbl||[]).push({x:e.x,y:e.y,r:e.r,n:e.name,b:!!e.boss2,hp:e.hp,mx:e.max})}
  if(!e.elite&&e.k%12==1&&Math.sin(t/500+e.tt*3)>.4)x.globalAlpha=.18;x.rotate((e.face??-1.57)+1.57);x.drawImage(c,-40*s,-40*s,80*s,80*s);if(e.flash>0){x.globalCompositeOperation='lighter';x.drawImage(c,-40*s,-40*s,80*s,80*s)}x.restore()}
function drawRaw(e,t){x.save();x.translate(e.x,e.y);x.strokeStyle='#14070c';x.lineWidth=1.6;x.scale(e.r/18*(1+Math.max(0,e.flash)*2),e.r/18*(1-Math.max(0,e.flash)*1.5));
  const c=e.flash>0?'#fff':e.slow>0?'#7be4ff':`hsl(${e.h} 48% 34%)`;
  if(e.boss){shadow(36,52);x.fillStyle=e.flash>0?'#fff':'#6e341e';x.beginPath();x.moveTo(0,-48);x.bezierCurveTo(36,-46,30,-2,22,14);x.bezierCurveTo(34,52,-34,52,-22,14);x.bezierCurveTo(-30,-2,-36,-46,0,-48);shade(0,0,50);el(0,24,15,17,'#261009');x.restore();return}
  x.rotate((e.face??1.57)+1.57);shadow(20,16);
  const B=BUG[e.k].body,d=e.flash>0?'#fff':`hsl(${e.h} 40% 18%)`,w=Math.sin(t/60+e.k)*4;
  if('fwm'.includes(B))for(const q of[-1,1]){el(q*(B=='m'?19:16),2+w/2,B=='m'?15:13,B=='m'?11:6,B=='m'?c:'#cfe8ff77')}
  if(B!='n'&&B!='c'){const n=B=='s'||B=='k'?4:3;for(let i=0;i<n;i++)for(const q of[-1,1]){const g=i%2?w:-w,y=(i-(n-1)/2)*8;leg(q*6,y/2,q*18,y+g-3,q*24,y*1.6+g,q*28,y*1.9+g)}}
  if(B=='b'){el(0,6,15,19,c);ln(0,-9,0,24);el(0,-10,11,8,d);for(const q of[-1,1])ln(q*4,-17,q*11,-27,q*3,-31)}
  else if(B=='a'){el(0,15,10,13,c);el(0,2,4,6,d);el(0,-9,8,9,c)}
  else if(B=='s'){el(0,12,14,16,c);el(0,-8,10,10,d);tri('#d22',-4,8,4,8,0,13)}
  else if(B=='c'){for(let i=6;i>=0;i--){const o=Math.sin(t/90+i)*4;for(const q of[-1,1])ln(o,i*8-18,o+q*16,i*8-14+w);el(o,i*8-18,9,6,c)}}
  else if(B=='n'){el(0,0,9,26,'#8d8a5a');el(3,7,17,17,c);for(const q of[11,6,2])el(3,7,q,q,'#0002')}
  else if(B=='k'){el(0,6,11,15,c);for(let i=0;i<5;i++)el(i*i*.5,21+i*6-i*i,5-i*.4,5,d);tri('#e8c070',6,30,14,22,8,36);for(const q of[-1,1]){ln(q*8,-8,q*20,-18);el(q*21,-24,7,9,c)}}
  else if(B=='t'){el(0,14,8,20,c);el(0,-8,4,13,d);tri(c,-9,-18,9,-18,0,-28);for(const q of[-1,1])ln(q*5,-8,q*19,-16,q*7,-30)}
  else{el(0,10,B=='r'?13:9,19,c);el(0,-8,8,8,d);el(0,-17,7,6,c);if(B=='w')for(const q of[6,13,20])box(-8,q,16,3,'#170a05');if(B=='g')for(const q of[-1,1])ln(q*7,8,q*22,-4,q*19,30)}
  for(const q of[-1,1]){ln(q*3,-17,q*9,-27,q*15,-29+w/2);el(q*4.5,-16,2.6,3,'#ff3028')}
  if(e.hat==3)tri('#e5a93c',-10,-23,-10,-35,-4,-29,0,-38,4,-29,10,-35,10,-23);
  x.restore()}

function drawLanternShop(L){
  const col=L.kind=='amber'?'#ffae2b':L.kind=='cinder'?'#ff5226':'#52e5ff';
  x.save();x.translate(L.x,L.y);shadow(28,16);
  const g=x.createRadialGradient(0,-8,4,0,-8,54);g.addColorStop(0,col+'aa');g.addColorStop(1,col+'00');
  x.fillStyle=g;x.beginPath();x.arc(0,-8,54,0,7);x.fill();
  box(-18,4,36,16,'#2a1620');tri(gold,-22,4,0,-14,22,4);el(0,-18,10,12,L.used?'#444':col);x.restore();
}

function modal(title,list){$('#modal').style.display='block';lampBtn.style.display='none';const d=$('#modal div');d.innerHTML=`<h2>${title}</h2>`+(arguments[2]||'');list.forEach(([h,fn,col,icon,fam])=>{const b=document.createElement('button');b.className=icon?'skBtn':'';if(icon)b.append(icon);const span=document.createElement('div');span.style.cssText='margin:0;padding:0;border:0;background:none;box-shadow:none;text-align:left';span.innerHTML=h;b.append(span);if(col){b.style.borderColor=col;b.style.setProperty('--c',col);b.style.setProperty('--cg',col+'66');b.style.setProperty('--cd',col+'22')}if(fam)b.dataset.fam=fam;b.onclick=()=>{cardSfx(fam);$('#modal').style.display='none';fn()};d.append(b)})}

function openShop(L){
  R.on=false;L.used=true;sfx('buy');lampBtn.style.display='none';
  modal(t('lantern_shrine_n',{n:num(R.loot)}),[
    [t('b_cursed_fang_b_10_br_small_damage_4_1'),()=>{if(R.loot>=10){R.loot-=10;R.p.dmg*=1.65;R.p.max=Math.max(5,R.p.max-4);R.p.hp=Math.min(R.p.hp,R.p.max)}resume()},'#ff4d4d',skillIcon('DMG','#ff4d4d')],
    [t('b_sun_lantern_b_8_br_small_light_120_a'),()=>{if(R.loot>=8){R.loot-=8;R.p.light+=120;R.p.burn=true;R.lamps.push({x:R.p.x,y:R.p.y,r:170})}resume()},'#ffae2b',skillIcon('BOOM','#ffae2b')],
    [t('b_royal_jelly_b_6_br_small_full_heal_s'),()=>{if(R.loot>=6){R.loot-=6;R.p.hp=R.p.max}resume()},'#7dff6b',skillIcon('HP','#7dff6b')],
    [t('leave'),()=>resume()]
  ]);
}

function end(dead,win){R.on=false;$('#hudBtns').style.display='none';$('#cmdBar').style.display='none';if(droneGain)droneGain.gain.value=mu?.045:0;
  const got=dead?R.loot>>1:R.loot;S.crumbs+=got;
  if(R.mode=='journey')S.journeyBest=Math.max(S.journeyBest,win?15:R.wave);
  else if(R.mode=='endless')S.endlessBest=Math.max(S.endlessBest,Math.floor(R.time));
  else S.best=Math.max(S.best,R.wave);
  save();var _wv=(R.mode=='endless'?Math.floor(R.time):R.wave),_bs=(R.mode=='journey'?(S.journeyBest||0):(R.mode=='endless'?(S.endlessBest||0):(S.best||0))),_sum='<div class="runSum"><div>'+(R.mode=='endless'?t('run_time_n',{n:num(_wv)}):t('run_wave_n',{n:num(_wv)}))+'</div><div>'+(got>0?t('run_crumbs_n',{n:num(got)}):t('run_crumbs_none'))+'</div><div>'+(R.mode=='endless'?t('run_best_time_n',{n:num(_bs)}):t('run_best_wave_n',{n:num(_bs)}))+'</div></div>';modal(win?t('journey_conquered'):dead?t('the_dark_swallowed_you'):t('back_safe'),[[got>0?t('revive_n',{n:num(got)}):t('back_to_nest'),()=>{$('#run').style.display='none';$('#nest').style.display='block';R=null;nest()}]],_sum)}

const HOW={DMG:[t('every_shot_bites_deeper'),t('execution_fangs_kills_the_wounded_outr')],RATE:[t('fires_faster'),t('venom_stream_two_extra_shots')],SPD:[t('runs_and_escapes_faster'),t('ant_shadow_dodges_a_third_of_hits')],HP:[t('more_blood_and_an_instant_heal'),t('queen_heart_every_kill_heals_you')],PROJ:[t('more_shots_or_shots_that_pierce'),t('bone_spear_pierces_the_whole_crowd')],CRIT:[t('better_chance_of_a_double_hit'),t('abyss_bite_half_your_hits_are_lethal')],COLONY:[t('hunters_bite_alongside_you'),t('colony_army_four_extra_hunters')],ACID:[t('acid_burns_around_you'),t('acid_flood_three_times_stronger_and_fa')],ORBIT:[t('a_wave_or_bones_that_orbit_and_push'),t('grave_vortex_three_times_stronger_and_')],SPARK:[t('lightning_from_the_sky'),t('sky_wrath_three_times_stronger_and_fas')],BOOM:[t('fire_in_your_wake'),t('pyre_three_times_stronger_and_faster')],FROST:[t('frost_slows_enemies'),t('endless_winter_three_times_stronger_an')],LEECH:[t('drinks_blood_with_every_kill'),t('blood_hunger_double_healing')],THORN:[t('touching_you_wounds'),t('armour_of_deadly_thorns')],SOUL:[t('pulls_souls_from_farther'),t('soul_reaper_pulls_in_everything_near_y')],EXEC:[t('finishes_the_weak'),t('death_scythe')],DODGE:[t('chance_to_dodge_a_hit'),t('ghost')],REGEN:[t('your_blood_slowly_returns'),t('moss_heart_fast_regeneration')]};
function gain(k,m){const n=v=>ar((Math.round(v*10)/10).toString());
  const G={DMG:t('g_dmg',{n:n(2.4*m)}),RATE:t('g_rate',{n:num(Math.round(Math.min(.68,.26*m)*100))}),SPD:t('g_spd',{n:n(36*m)}),
  HP:t('g_hp',{n:n(9*m)}),PROJ:'',CRIT:t('g_crit',{n:num(Math.round(.14*m*100))}),COLONY:t('g_colony',{n:num(Math.ceil(m*1.3))}),
  ACID:t('g_acid',{n:n(1.3*m)}),ORBIT:t('g_orbit'),SPARK:t('g_spark',{n:n(1.5*m)}),BOOM:t('g_boom',{n:n(1.6*m)}),
  FROST:t('g_frost'),LEECH:t('g_leech',{n:n(.12*m)}),THORN:t('g_thorn',{n:n(4*m)}),SOUL:t('g_soul',{n:n(45*m)}),
  EXEC:t('g_exec',{n:n(1+.12*m)}),DODGE:t('g_dodge',{n:num(Math.round(Math.min(.4,.05*m)*100))}),
  REGEN:t('g_regen',{n:n(.12*m)})};
  return G[k]||'';}
function evolve(p,k){const w={ACID:'nova',SPARK:'bolt',COLONY:'wasps',ORBIT:'quake',BOOM:'fire',FROST:'ice'};for(const a in p.ab||{})if(a==w[k])(p.evo=p.evo||{})[a]=1;
  ({DMG:()=>p.exec=1.8,RATE:()=>p.n+=2,SPD:()=>p.dodge=.33,HP:()=>p.leech=(p.leech||0)+1,PROJ:()=>p.pierce+=12,CRIT:()=>p.crit=.6,COLONY:()=>p.baby+=4,LEECH:()=>p.leech*=2,THORN:()=>p.thorn*=4,SOUL:()=>p.mag+=600,EXEC:()=>p.exec=2.5,DODGE:()=>p.dodge=.45,REGEN:()=>p.regen+=.6})[k]?.()}
const UPGS={quake:[{id:'qWide',n:'quake_wider',d:'quake_wider_d',a:p=>p.qWide=1},{id:'qStun',n:'quake_stun',d:'quake_stun_d',a:p=>p.qStun=1},{id:'qTwice',n:'quake_twice',d:'quake_twice_d',a:p=>p.qTwice=1}]};
function _pickUpg(i){if(i!==2)return null;const own=Object.keys(R.p.ab||{});const av=[];for(const k of own)for(const u of (UPGS[k]||[]))if(!((R.up=R.up||{})[u.id]))av.push(u);if(!av.length||rnd(1)>.55)return null;return av[Math.floor(rnd(av.length))]}
function pickSkill(isWaveClear){if(R.choosing)return;R.choosing=true;R.lv=(R.lv||0)+1;if(isWaveClear&&R.mode=='journey'){S.jc=Math.max(S.jc||0,R.wave);save()}sfx('skill');
  const _used=new Set();const _usedType=new Set();const _fresh=()=>SKILL_POOL().filter(a=>!((R.sk||{})[a[0]]>=6)&&!_used.has(a[0]));const _abil=()=>ABS.filter(a=>!((R.sk||{})[a[0]]>=6)&&!_used.has(a[0]));const _fill=()=>{R.fill=R.fill||{hp:0,spd:0,mag:0};const hA=3*Math.pow(0.5,R.fill.hp),sA=8*Math.pow(0.5,R.fill.spd),mA=20*Math.pow(0.5,R.fill.mag);const mMax=Math.round(W*0.6),out=[];if(hA>=0.5)out.push({0:t('fill_hp_n',{n:num(Math.round(hA*100)/100)}),2:'FILLHP',3:'#ff7597',4:function(p){p.max+=hA;p.hp=p.max;R.fill.hp++},5:skillIcon('HP','#ff7597'),6:1});if(sA>=0.5)out.push({0:t('fill_spd_n',{n:num(Math.round(sA*100)/100)}),2:'FILLSPD',3:'#ffd27d',4:function(p){p.spd+=sA;R.fill.spd++},5:skillIcon('SPD','#ffd27d'),6:1});const left=mMax-R.p.mag;if(left>=1&&mA>=0.5)out.push({0:t('fill_mag_n',{n:num(Math.round(Math.min(mA,left)*100)/100)})+(left<=mA+0.001?t('fill_max'):''),2:'FILLMAG',3:'#fff3c4',4:function(p){p.mag=Math.min(mMax,p.mag+mA);R.fill.mag++},5:skillIcon('PROJ','#fff3c4'),6:1});return out};if(!isWaveClear){R.sk=R.sk||{};var _any=[...ABS,...SKILLS].some(function(a){return !(R.sk[a[0]]>=6)})||_fill().length>0;if(!_any){R.loot+=10;R.p.hp=R.p.max;say(R.p.x,R.p.y-40,'+10','#ffd700',22);resume();return}}const opts=[0,1,2].map(i=>{R.sk=R.sk||{};const _u=_pickUpg(i);if(_u)return [`<b>${t(_u.n)}</b><br><small>${t(_u.d)}</small>`,()=>{_u.a(R.p);(R.up=R.up||{})[_u.id]=1;say(R.p.x,R.p.y-40,t('evolved'),'#7ad0ff',26);save();fix(R.p);resume()},'#b07a3f',skillIcon('ORBIT','#b07a3f'),'earth'];const own=[...ABS,...SKILLS].filter(a=>R.sk[a[0]]&&R.sk[a[0]]<6&&!_used.has(a[0]));const _raw=(i==0&&_fresh().length)?_fresh():(i==1&&_abil().length)?_abil():(own.length?own:(_fresh().length?_fresh():(_abil().length?_abil():_fill())));let _pool=_raw.filter(a=>!_used.has(a[0])&&!(a[6]&&_usedType.has(a[2])));if(!_pool.length)_pool=_fill().filter(a=>!_usedType.has(a[2]));if(!_pool.length)_pool=_raw.filter(a=>!_used.has(a[0]));let s=_pool.length?pk(_pool):null;if(!s||_used.has(s[0])||(s[6]&&_usedType.has(s[2])))return null;_used.add(s[0]);if(s[6])_usedType.add(s[2]);const r=roll(),m=RAR[r][2];
    const lv=(R.sk[s[0]]||0);
    const _ai=ABS.indexOf(s);const _sn=_ai>=0?(stgName(WP[_ai][0],lv+1)||s[0]):s[0];return[`<div class="skst">${s[0]} · ${lv+1}/6</div><b>${_sn}</b> <small style="color:#e5a93c">${'★'.repeat(Math.min(6,lv+1))}${'☆'.repeat(Math.max(0,5-lv))}</small><br><small style="color:${RAR[r][1]}">${RAR[r][0]}</small><br><small>${s[1]}</small><br><small>${t('skill_level',{n:num(lv+1)})}${lv+1==6?' ← '+(HOW[s[2]]?.[1]||''):''}</small>`,()=>{s[4](R.p,m);R.stgN=(R.stgN||0)+1;if((R.sk[s[0]]=(R.sk[s[0]]||0)+1)==6){evolve(R.p,s[2]);say(R.p.x,R.p.y-40,t('evolved'),'#ffd700',30)}(S.skMax=S.skMax||{})[[...SKILLS,...ABS].indexOf(s)]=Math.max((S.skMax||{})[[...SKILLS,...ABS].indexOf(s)]||0,R.sk[s[0]]);save();fix(R.p);if(isWaveClear)wave();resume()},s[3]||RAR[r][1],(s[5]||skillIcon(s[2],s[3],SKP[[...ABS,...SKILLS].indexOf(s)])),FAMK[s[2]]||'']}).filter(Boolean);
  if(isWaveClear)opts.push([t('bank_n2',{n:num(R.loot)}),()=>end()]);
  modal((isWaveClear?t('stage_complete',{s:R.stageName}):t('level_up'))+' · '+ar(Math.min(14,(R.stgN||0)+1))+' / '+ar(14),opts);document.querySelectorAll('#modal button').forEach(function(b){var bb=b.querySelector('b');if(bb&&/^\+/.test(bb.textContent))b.classList.add('skStat');b.querySelectorAll('small').forEach(function(sm){if(/^[★☆]+$/.test(sm.textContent.trim())||/Level|مستوى/.test(sm.textContent))sm.remove()})})}

function burst(a,b,c,n){for(let i=0;i<n&&R.fx.length<80;i++)R.fx.push({x:a,y:b,vx:rnd(260)-130,vy:rnd(260)-130,l:.35+rnd(.45),c})}
function say(a,b,t,c,s){if(s>=20)R.txt=R.txt.filter(q=>!(q.s>=20&&q.t===t));R.txt.push({x:a,y:b,t,c,s,l:.85})}
function hurt(n,from){const p=R.p;if(p.inv>0)return;if(p.carapace&&!p.caraUsed){p.caraUsed=1;p.hp=Math.min(p.max,p.hp+n);p.inv=.6;say(p.x,p.y-34,t('shell_holds'),'#7dff6b',20);return}if(p.guardCharge&&from){R.cmd='hunt';R.cmdT=3}if(rnd(1)<(p.dodge||0)){p.inv=.5;say(p.x,p.y-30,t('dodge'),'#8ff',16);return}n=Math.min(Math.ceil(n*(1+R.wave*.03)),Math.max(2,Math.ceil(R.p.max/6)));if(p.carap){for(const e of R.e){const _d=Math.hypot(e.x-p.x,e.y-p.y);if(_d<130){const _a=Math.atan2(e.y-p.y,e.x-p.x);e.kx=Math.cos(_a)*420;e.ky=Math.sin(_a)*420;e.slow=Math.max(e.slow||0,.8);burst(e.x,e.y,'#ffd27d',8)}}say(p.x+14,p.y-16,t('shell_slams'),'#ffd27d',14)}if(p.bul>0){p.bul--;p.inv=.45;say(p.x,p.y-30,t('block_hit'),'#9fe8ff',20);burst(p.x,p.y,'#9fe8ff',18);sfx('hurt');return}if(p.hp-n<=0&&p.sw>0){p.sw--;p.hp=1;p.inv=2.6;say(p.x,p.y-42,t('second_wind_save'),'#ffd700',26);burst(p.x,p.y,'#ffd700',42);sfx('skill');return}p.hp-=n;p.inv=.55;if(p.regrow)p.regrowT=2.5;if(S.shake)R.shake=4;
  if(from){const a=Math.atan2(p.y-from.y,p.x-from.x);p.x=cl(p.x+Math.cos(a)*34,20,M-20);p.y=cl(p.y+Math.sin(a)*34,20,M-20);if(p.thorn&&from.hp){from.hp-=p.thorn;from.flash=.13}if(p.tweb&&from){from.root=.7;burst(from.x,from.y,'#b6e85a',12)}}
  burst(p.x,p.y,'#d92626',30);say(p.x,p.y-30,'-'+ar(n),'#ff3b30',26);sfx('hurt')}
const GL=document.createElement('canvas');GL.width=GL.height=128;{const c=GL.getContext('2d'),g=c.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'#000');g.addColorStop(.82,'#000a');g.addColorStop(1,'#0000');c.fillStyle=g;c.fillRect(0,0,128,128)}
function glow(a,b,r){lc.drawImage(GL,a-r,b-r,r*2,r*2)}
function crumb(a,b){tri('#f2b84b',a-7,b+3,a-2,b-6,a+7,b-2,a+4,b+6)}

function loop(now){if(!R||!R.on)return;const dt=Math.max(0,Math.min(.033,(now-last)/1000))*(R.choosing?.12:1),p=R.p;if(R.choosing)p.inv=Math.max(p.inv,.6);last=now;x=mx;mx.setTransform(cv.width/W,0,0,cv.width/W,0,0);if(R.stop>0){R.stop-=dt;requestAnimationFrame(loop);return}R.time+=dt;
  const night=.5+.5*Math.sin(R.time/13),dark=R.mode=='endless'?.85:R.mode=='journey'?[.28,.46,.64][(R.wave-1)%3]:cl(.42+night*.34,0,.78);R.darkNow=dark;
  let dx=mv[0]+(keys.ArrowRight||keys.d?1:0)-(keys.ArrowLeft||keys.a?1:0),dy=mv[1]+(keys.ArrowDown||keys.s?1:0)-(keys.ArrowUp||keys.w?1:0);const l=Math.max(1,Math.hypot(dx,dy));dx/=l;dy/=l;
  if(dx||dy){p.a=Math.atan2(dy,dx);p.walk+=dt*18}
  p.runT=(dx||dy)?((p.runT||0)+dt):0;const _runB=p.runSpd?Math.min(1,p.runT/2)*p.runSpd:0;p.x=cl(p.x+dx*(p.spd+_runB)*(p.web>0?.5:1)*(p.shedT>0?1.25:1)*dt,20,M-20);p.y=cl(p.y+dy*(p.spd+(p.runSpd?Math.min(1,(p.runT||0)/2)*p.runSpd:0))*dt,20,M-20);p.inv-=dt;p.cd-=dt;p.dashCd=Math.max(0,p.dashCd-dt);if(p.frenzyT>0){p.frenzyT-=dt;if(p.frenzyT<=0)p.frenzyN=0}if(p.shedT>0)p.shedT-=dt;if(p.regrowT>0){p.regrowT-=dt;if(p.regrowT<=0&&p.regrow&&p.hp>0){const _h=Math.min(p.max,p.hp+p.regrow*2);say(p.x,p.y-30,'+'+ar(Math.round(_h-p.hp)),'#63d96b',16);p.hp=_h;burst(p.x,p.y,'#63d96b',14)}}p.hp=Math.min(p.max,p.hp+p.regen*dt);if(p.regen>0){p.rt=(p.rt||0)+dt;if(p.rt>3){p.rt=0;if(p.hp<p.max)say(p.x-16,p.y-18,'+'+num(Math.round(p.regen*3*10)/10),'#63d96b',14)}}
  $('#dashBtn').textContent=p.dashCd>0?t('dash_cd',{n:num(Math.ceil(p.dashCd))}):((p.dashN||1)>1?t('dash')+' x'+num(p.dashN):t('dash'));

  events(dt);R.sp-=dt;if((R.mode=='endless'||R.left>0)&&R.e.length<12+R.wave*2&&R.sp<=0){R.sp=R.mode=='endless'?1.5:Math.max(.6,3.9-R.wave*.08);for(let i=0;i<1+((R.wave/8)|0)&&(R.mode=='endless'||R.left>0);i++)spawn()}
  if(R.mode=='endless'){R.endlessTimer+=dt;if(R.endlessTimer>22){R.endlessTimer=0;R.wave++;sfx('boss');say(p.x,p.y-38,t('level_n',{n:num(R.wave)}),'#ff4d4d',20)}}

  let near,best=460;for(const e of R.e){const d=Math.hypot(e.x-p.x,e.y-p.y);if(d<best){best=d;near=e}}
  if(p.adr&&p.hp<p.max*.5){R.vfx.push({x:p.x,y:p.y,r:26,c:'#ff5a4a',l:.14})}if(near&&p.cd<=0){p.cd=p.rate/(p.adr&&p.hp<p.max*.5?1+p.adr:1);const a=Math.atan2(near.y-p.y,near.x-p.x);const _extra=(p.fan&&((p.fc=(p.fc||0)+1)%4===0)?2:0)+(p.dblShot&&((p.dc=(p.dc||0)+1)%5===0)?1:0)+(p.frenzyN>0?(p.frenzyN-=1,1):0);for(let i=0;i<p.n+_extra;i++){const b=a+(i-(p.n+_extra-1)/2)*.17;R.shots.push({x:p.x,y:p.y,vx:Math.cos(b)*450,vy:Math.sin(b)*450,pierce:p.pierce,hit:new Set,l:1.15,kb:p.kb||0,sn:p.snare?((p.sc=(p.sc||0)+1)%5==0):0,wr:p.wrath?((p.wc=(p.wc||0)+1)%10==0):0})}}

  const X=cl(p.x-W/2,0,Math.max(0,M-W)),Y=cl(p.y-H/2,0,Math.max(0,M-H)),see=(o,m=70)=>o.x>X-m&&o.x<X+W+m&&o.y>Y-m&&o.y<Y+H+m;
  x.save();x.fillStyle=(R.mode=='journey'?JOURNEY_STAGES[Math.min(R.wave-1,14)].ground:'#34472e');x.fillRect(0,0,W,H);
  R.shake*=.82;const sx=S.shake?(rnd(R.shake*2)-R.shake):0,sy=S.shake?(rnd(R.shake*2)-R.shake):0;x.translate(sx-X,sy-Y);for(const _c of (R.cracks=R.cracks||[])){if(_c.l<=0)continue;_c.l-=dt/_c.life;x.globalAlpha=Math.min(1,_c.l*2.4);x.beginPath();x.moveTo(_c.pts[0][0],_c.pts[0][1]);for(let i=1;i<_c.pts.length;i++)x.lineTo(_c.pts[i][0],_c.pts[i][1]);x.closePath();x.fillStyle='#08050a';x.fill();x.strokeStyle='#2a1410';x.lineWidth=1.2;x.stroke();x.globalAlpha=1}R.cracks=R.cracks.filter(_c=>_c.l>0);for(const _d of (R.dust=R.dust||[])){_d.l-=dt*.55;if(_d.l<=0)continue;_d.x+=_d.vx*dt;_d.y+=_d.vy*dt;_d.vx*=.94;_d.vy*=.94;_d.r+=44*dt;x.globalAlpha=Math.max(0,_d.l*.85);const _dg=x.createRadialGradient(_d.x,_d.y,0,_d.x,_d.y,_d.r);_dg.addColorStop(0,'#c0ae98');_dg.addColorStop(.55,'#8a7a66');_dg.addColorStop(1,'#6a5a4a00');x.fillStyle=_dg;x.beginPath();x.arc(_d.x,_d.y,_d.r,0,7);x.fill();x.globalAlpha=1}R.dust=R.dust.filter(_d=>_d.l>0);for(const _b of (R.debris=R.debris||[])){_b.l-=dt*.5;if(_b.l<=0)continue;_b.vy+=280*dt;_b.x+=_b.vx*dt;_b.y+=_b.vy*dt;_b.vx*=.99;x.globalAlpha=Math.min(1,_b.l*2);x.fillStyle='#3a2618';x.fillRect(_b.x-_b.sz/2,_b.y-_b.sz/2,_b.sz,_b.sz);x.fillStyle='#7a5a3a';x.fillRect(_b.x-_b.sz/2,_b.y-_b.sz/2,_b.sz*.5,_b.sz*.5);x.globalAlpha=1}R.debris=R.debris.filter(_b=>_b.l>0);for(const _w of (R.waves=R.waves||[])){_w.l-=dt*1.5;if(_w.l<=0)continue;const _wr=_w.max*(1-_w.l*.92);x.globalAlpha=_w.l*.85;x.strokeStyle='#ffb066';x.lineWidth=12*_w.l+2;x.beginPath();x.arc(_w.x,_w.y,_wr,0,7);x.stroke();x.globalAlpha=_w.l*.35;x.fillStyle='#ff7a2a';x.beginPath();x.arc(_w.x,_w.y,_wr*.92,0,7);x.fill();x.globalAlpha=1}R.waves=R.waves.filter(_w=>_w.l>0);
  x.strokeStyle='#14070c';x.lineWidth=2;
  for(const o of P)if(see(o)){const s=Math.sin(now/500+o.x)*4;
    if(o.k<5){x.strokeStyle='#233b22';ln(o.x-7,o.y-10+s/2,o.x,o.y,o.x+s,o.y-17);x.strokeStyle='#14070c'}
    else if(o.k==8){box(o.x-4,o.y-4,8,14,'#d9ccb4');el(o.x,o.y-7,15,9,'#ffd257')}}

  R.nearLamp=null;for(const L of R.lanterns)if(!L.used){drawLanternShop(L);if(Math.hypot(p.x-L.x,p.y-L.y)<72)R.nearLamp=L}
  lampBtn.style.display=R.nearLamp?'block':'none';lampBtn.textContent=R.nearLamp?t('lantern_shrine_n',{n:num(R.loot)}):t('lantern_shrine');
  for(const lm of R.lamps)el(lm.x,lm.y,12,12,'#ffae2b');
  R.pools=R.pools.filter(q=>{q.l-=dt;el(q.x,q.y,36,26,'#0d2b0d99');el(q.x,q.y,32,22,'#7aff26aa');for(const e of R.e)if(Math.hypot(e.x-q.x,e.y-q.y)<e.r+24)e.hp-=p.dmg*1.2*dt;return q.l>0});

  const K=R.kids=R.kids||[];while(K.length<p.baby)K.push({x:p.x,y:p.y,a:0,cd:0,w:0});
  K.forEach((k,i)=>{const a=now/700+i*6.28/K.length;let t,bd=450;if(R.cmd=='hunt')for(const e of R.e){const d=Math.hypot(e.x-p.x,e.y-p.y)+Math.hypot(e.x-k.x,e.y-k.y)*.5;if(e.x>0&&d<bd){bd=d;t=e}}
    k.t=t;const tx=t?t.x:p.x+Math.cos(a)*68,ty=t?t.y:p.y+Math.sin(a)*68,d=Math.hypot(tx-k.x,ty-k.y),stop=t?t.r+8:2;k.cd-=dt;
    if(d>stop){const v=Math.min(d-stop,(p.spd+75)*dt);k.a=Math.atan2(ty-k.y,tx-k.x);k.x+=Math.cos(k.a)*v;k.y+=Math.sin(k.a)*v;k.w+=dt*30}});
R.slash=R.slash||[];R.splats=R.splats||[];
  R.splats=R.splats.filter(q=>{q.l-=dt;x.globalAlpha=Math.min(.6,q.l/4);x.fillStyle=q.c;for(const[dx,dy,rr]of q.d){x.beginPath();x.ellipse(q.x+dx,q.y+dy,rr,rr*.65,0,0,7);x.fill()}x.globalAlpha=1;return q.l>0});
  const hit=(e,d,fx=p.x,fy=p.y,fc)=>{window.__hit=hit;if(p.bslayer&&(e.boss||e.elite)){d*=1+p.bslayer;if(rnd(1)<.4)say(e.x,e.y-e.r-8,'x'+(1+p.bslayer).toFixed(2),'#ff8a8a',12)}if(p.rupt&&e.slow>0){d*=1+.5*p.rupt;burst(e.x,e.y,'#bff3ff',9)}if(p.ramp&&R.rampN)d*=1+p.ramp*R.rampN;if(p.frenzy&&p.frenzyT>0)d*=1+.1*Math.min(5,p.frenzyN||0);const c=fc||rnd(1)<p.crit;if(c){d*=2;burst(e.x,e.y,'#ffe23a',24);R.txt=R.txt.filter(q=>String(q.t)!==t('lethal_bite'));if(fc)say(e.x,e.y-30,t('queen_s_wrath'),'#ffe23a',24);else say(e.x,e.y-30,t('lethal_bite'),'#ffe23a',24);sfx('chomp')}else{burst(e.x,e.y,BCOL[BUG[e.k]?.body]||'#700',7);thwack()}
    if(BUG[e.k]?.ab=='g')d*=.6;if(p.exec&&!e.boss&&e.hp<d*p.exec){d=e.hp;R.txt=R.txt.filter(q=>String(q.t)!==t('reaper_jaw'));say(e.x,e.y-e.r-12,t('reaper_jaw'),'#e8e0d0',20);burst(e.x,e.y,'#e8e0d0',16)}const tr=e.k%12;e.max=e.max||e.hp;if(tr==5&&rnd(1)<.25){say(e.x,e.y-20,t('dodge'),'#9cf',12);return}if(tr==10&&(e.hits=(e.hits||0)+1)<4)d*=.5;if(tr==3&&rnd(1)<.08)R.es.push({x:e.x,y:e.y,vx:(p.x-e.x)*1.2,vy:(p.y-e.y)*1.2,l:1.5,n:1});e.hp-=d;e.flash=.13;if(p.pstack)e.pz=Math.min(8,(e.pz||0)+p.pstack);for(let i=0;i<7;i++){const q=Math.atan2(e.y-fy,e.x-fx)+rnd(1)-.5,v=200+rnd(260);R.fx.push({x:e.x,y:e.y,vx:Math.cos(q)*v,vy:Math.sin(q)*v,l:.2+rnd(.2),c:BCOL[BUG[e.k]?.body]||'#700'})}const an=Math.atan2(e.y-fy,e.x-fx),kb=(c?420:210)*(e.boss?.08:e.big?.35:1);e.kx=Math.cos(an)*kb;e.ky=Math.sin(an)*kb;if(tr==4)e.kx=e.ky=0;if(tr==11){e.kx=-Math.sin(an)*kb;e.ky=Math.cos(an)*kb}R.slash.push({x:e.x,y:e.y,a:an,l:.12,r:e.r*(c?2:1.3)});if(p.frost)e.slow=1.8;
    if(p.acid&&rnd(1)<.28)R.pools.push({x:e.x,y:e.y,l:3.5});if(p.boom)for(const o of R.e)if(o!=e&&Math.hypot(o.x-e.x,o.y-e.y)<72)o.hp-=d*.55;
    if(p.spark)for(const o of R.e)if(o!=e&&Math.hypot(o.x-e.x,o.y-e.y)<120){o.hp-=d*.4;x.strokeStyle='#66d9ff';ln(e.x,e.y,o.x,o.y);break}
    say(e.x+rnd(20)-10,e.y-e.r,ar(Math.round(d*10)/10),'#fff',14)};

  R.lbl=[];for(const e of R.e){e.flash-=dt;e.slow=Math.max(0,e.slow-dt);e.root=Math.max(0,(e.root||0)-dt);e.fear=Math.max(0,(e.fear||0)-dt);if(e.pz>0){e.pz-=dt;e.hp-=p.dmg*.3*dt;if(rnd(1)<dt*7)burst(e.x+(rnd(20)-10),e.y+(rnd(20)-10),'#7dff6b',2)}if(p.lburn&&Math.hypot(e.x-p.x,e.y-p.y)<p.light){e.hp-=p.dmg*p.lburn*dt;if(rnd(1)<dt*5)burst(e.x,e.y-6,'#ff8a3c',2)}const d=Math.hypot(p.x-e.x,p.y-e.y);
    if(p.burn&&d<105)e.hp-=p.dmg*1.1*dt;
    if(e.boss){e.t-=dt;if(e.tx==null){e.tx=p.x;e.ty=p.y}el(e.tx,e.ty,84*cl(1.6-e.t,.05,1),52*cl(1.6-e.t,.05,1),'#0008');if(e.t<=0){e.x=e.tx;e.y=e.ty;e.tx=null;e.t=1.7;if(S.shake)R.shake=4;burst(e.x,e.y,'#b98a5a',30);sfx('boss');if(Math.hypot(p.x-e.x,p.y-e.y)<84)hurt(4)}}
    else{if(e.elite)eliteSkill(e,dt);const u=BUG[e.k],a=u.ab,pa=Math.atan2(p.y-e.y,p.x-e.x);e.at-=dt;e.face=pa+(a=='z'?Math.sin(now/130+e.k)*1.1:Math.sin(now/600+e.k)*.3);if(p.wglow&&Math.hypot(e.x-p.x,e.y-p.y)<p.light)e.slow=Math.max(e.slow||0,.3);let v=Math.min(e.v,215)*(e.root>0?0:e.slow>0?.42:1);if(e.fear>0){e.kx=Math.cos(pa)*-230;e.ky=Math.sin(pa)*-230}
      if(a=='b')v*=Math.sin(now/220+e.k)>0?1.8:.15;if(a=='c'&&e.at<.5)v*=e.at>.15?0:3.2;if(a=='r')e.hp+=dt*.5;if(a=='s'&&d<220)v*=.2;
      if(e.at<=0){e.at=2.5;if(a=='l'&&d<260&&d>150){e.x+=Math.cos(pa)*80;e.y+=Math.sin(pa)*80;burst(e.x,e.y,'#b98a5a',8)}
        if((a=='s'||a=='w')&&d<320)R.es.push({x:e.x,y:e.y,vx:Math.cos(pa)*190,vy:Math.sin(pa)*190,l:2,web:a=='w',n:u.dmg});
        if(a=='h')for(const o of R.e)if(o!=e&&!o.boss&&Math.hypot(o.x-e.x,o.y-e.y)<130){o.hp+=2;say(o.x,o.y,'+'+ar(2),'#7dff6b',18)}}
      if(!e.boss){const tr=e.k%12;e.max=e.max||e.hp;e.tt=(e.tt||rnd(4))+dt;if(tr==0&&e.hp<e.max/2)v*=1.5;if(tr==6&&e.tt>1.5){e.tt=0;R.es.push({x:e.x,y:e.y,vx:0,vy:0,l:2.5,n:1})}if(tr==7&&d<150&&d>40){p.x-=Math.cos(pa)*35*dt;p.y-=Math.sin(pa)*35*dt}if(tr==8&&e.tt>5&&!e.kid&&R.e.length<60){e.tt=0;R.e.push({...e,x:e.x+20,hp:e.max*.3,max:e.max*.3,r:e.r*.6,kid:1,elite:0,big:0,hat:0})}}
      if(e.wind>0||d<e.r+14)v=0;e.x+=Math.cos(e.face)*v*dt;e.y+=Math.sin(e.face)*v*dt;
      for(const o of R.e){if(o==e||o.boss)continue;const ox=e.x-o.x,oy=e.y-o.y,q=Math.hypot(ox,oy),m=(e.r+o.r)*.8;if(q<m&&q>0){e.x+=ox/q*(m-q)*.2;e.y+=oy/q*(m-q)*.2}}e.cool=(e.cool||0)-dt;if(e.wind>0){e.wind-=dt;x.strokeStyle='#ff2a2a';x.lineWidth=3;x.beginPath();x.arc(e.x,e.y,e.r+18,0,6.28*(1-e.wind/.3));x.stroke();x.lineWidth=2;
        if(e.wind<=0){e.cool=.7;if(Math.hypot(p.x-e.x,p.y-e.y)<e.r+32){if(a=='p'&&p.inv<=0)p.poison=3;hurt(u.dmg+(e.big?1:0),e);if(e.k%12==2)e.hp+=(e.max||9)*.3}e.kx=-Math.cos(pa)*260;e.ky=-Math.sin(pa)*260}}else if(d<e.r+22&&e.cool<=0)e.wind=.3;
      if(a=='c'&&e.at<.5&&e.at>0){x.strokeStyle='#ff2a2a88';ln(e.x,e.y,e.x+Math.cos(pa)*130,e.y+Math.sin(pa)*130)}}
    for(const k of K)if(k.cd<=0&&Math.hypot(k.x-e.x,k.y-e.y)<e.r+14){k.cd=.9;k.bite=.22;const _gd=p.dmg*((p.docWar?.3:.2)+(p.gf||0));e.hp-=_gd;if(p.gf)e.slow=Math.max(e.slow||0,1.3);if(p.gf&&rnd(1)<.5)say(e.x,e.y-e.r,'-'+ar(Math.round(_gd)),'#ffd9a0',11);e.flash=.08;burst(e.x,e.y,'#e8d8b0',3)}
    if(e.kx){e.x+=e.kx*dt;e.y+=e.ky*dt;e.kx*=.82;e.ky*=.82}
    if(see(e,0)&&!S.seen2?.[e.k]){(S.seen2=S.seen2||{})[e.k]=1;save()}
    if(see(e,110))bug(e,now)}

  R.es=(R.es||[]).filter(q=>{q.l-=dt;q.x+=q.vx*dt;q.y+=q.vy*dt;el(q.x,q.y,7,7,q.web?'#ddd':'#7aff26');if(Math.hypot(q.x-p.x,q.y-p.y)<17){if(q.web)p.web=2;hurt(q.n,q);return false}return q.l>0});
  if(p.lightBurn)for(const e of R.e)if(Math.hypot(e.x-p.x,e.y-p.y)<p.light*.8){e.hp-=p.dmg*.35*dt;if(e.flash<=0)e.flash=.05}if(p.poison>0){p.poison-=dt;p.hp-=dt*.8}p.web=(p.web||0)-dt;
  powers(dt);
  for(const s of R.shots){if(s.seek){const t=R.e.find(e=>!e.boss&&!s.hit.has(e));if(t){const d=Math.hypot(t.x-s.x,t.y-s.y)||1;s.vx+=(t.x-s.x)/d*1600*dt;s.vy+=(t.y-s.y)/d*1600*dt;s.vx*=.94;s.vy*=.94}}s.x+=s.vx*dt;s.y+=s.vy*dt;s.l-=dt;for(const e of R.e)if(s.l>0&&!s.hit.has(e)&&Math.hypot(s.x-e.x,s.y-e.y)<e.r+7){s.hit.add(e);hit(e,p.dmg*(s.dm||1),p.x,p.y,s.wr);const _a=Math.atan2(e.y-p.y,e.x-p.x);if(s.kb){e.kx=Math.cos(_a)*s.kb;e.ky=Math.sin(_a)*s.kb}if(s.sn){e.root=1.2;e.slow=Math.max(e.slow,1.2);burst(e.x,e.y,'#fff',10)}if(p.ric&&!s.ric){s.ric=1;const _o=R.e.find(q=>q!==e&&!s.hit.has(q));if(_o){const _b=Math.atan2(_o.y-s.y,_o.x-s.x);R.shots.push({x:s.x,y:s.y,vx:Math.cos(_b)*450,vy:Math.sin(_b)*450,pierce:0,hit:new Set([e]),l:.8,ric:1,dm:s.dm})}}if(p.split&&!s.sh){s.sh=1;for(const _q of[-.6,.6]){const _b=_a+_q;R.shots.push({x:e.x,y:e.y,vx:Math.cos(_b)*400,vy:Math.sin(_b)*400,pierce:0,hit:new Set([e]),l:.45,dm:.5,sh:1})}}if(s.pierce--<=0)s.l=0}if(s.sh){const _an=Math.atan2(s.vy,s.vx),_cl=p.acid?'#9aff3f':'#ffe259';x.save();x.translate(s.x,s.y);x.rotate(_an);x.fillStyle=_cl;x.strokeStyle='#3a1a06';x.lineWidth=1;x.beginPath();x.moveTo(11,0);x.lineTo(-2,5);x.lineTo(-5,0);x.lineTo(-2,-5);x.closePath();x.fill();x.stroke();x.restore()}else el(s.x,s.y,6,6,p.acid?'#9aff3f':'#ffe259')}
  R.shots=R.shots.filter(s=>s.l>0);
  if(p.orbit)for(let i=0;i<p.orbit;i++){const a=now/240+i*6.28/p.orbit,ox=p.x+Math.cos(a)*58,oy=p.y+Math.sin(a)*58;el(ox,oy,14,6,'#efe6ccff');el(ox-8,oy,7,7,'#fff8e6ff');el(ox+8,oy,7,7,'#fff8e6ff');for(const e of R.e)if(Math.hypot(e.x-ox,e.y-oy)<e.r+9){e.hp-=p.dmg*2.6*dt;if(p.orbitKnock){const _a2=Math.atan2(e.y-p.y,e.x-p.x);e.kx=Math.cos(_a2)*180;e.ky=Math.sin(_a2)*180}}}

  const born=[];R.e=R.e.filter(e=>{if(e.hp>0)return true;R.xp+=(e.boss?30:e.big?8:3);R.rampN=(R.rampN||0)+1;if(p.fangStep&&(p.fangGain||0)<p.fangMax){p.dmg+=p.fangStep;p.fangGain=(p.fangGain||0)+p.fangStep}if(p.killHeal){p.hp=Math.min(p.max,p.hp+p.killHeal);say(p.x,p.y-24,'+'+ar(p.killHeal),'#63d96b',14)}if(p.ramp&&R.rampN%5===0)say(p.x,p.y-52,'x'+(1+p.ramp*R.rampN).toFixed(2),'#ff4d4d',15);if(p.corpse){for(const q of R.e)if(q!==e&&Math.hypot(q.x-e.x,q.y-e.y)<72)q.hp-=p.dmg*.6;burst(e.x,e.y,'#ff6a1a',26)}if(p.molt&&R.rampN%15===0){p.poison=0;p.web=0;p.shedT=2;p.hp=Math.min(p.max,p.hp+2);burst(p.x,p.y,'#ffb3c1',26);for(let _i=0;_i<12;_i++){const _a=_i*.523;burst(p.x+Math.cos(_a)*26,p.y+Math.sin(_a)*26,'#f0e0d0',4)}say(p.x,p.y-34,t('molting'),'#ffb3c1',20)}if(p.leech){const _b=p.hp;p.hp=Math.min(p.max,p.hp+p.leech);if(p.hp-_b>=1)say(p.x,p.y-24,'+'+ar(Math.round(p.hp-_b)),'#ff3355',14)}const a=BUG[e.k]?.ab;if(a=='x'&&Math.hypot(p.x-e.x,p.y-e.y)<80){hurt(2,e);burst(e.x,e.y,'#ff7a1a',40)}if(a=='d'&&!e.kid)for(const q of[-18,18])born.push({...e,x:e.x+q,hp:1,r:e.r*.65,kid:1,big:0,hat:0});if(e.k%12==9&&!e.kid)for(let i=0;i<6;i++)R.es.push({x:e.x,y:e.y,vx:Math.cos(i)*150,vy:Math.sin(i)*150,l:1.3,n:1});const bc=BCOL[BUG[e.k]?.body]||'#5a0a0a';burst(e.x,e.y,bc,26);R.splats.push({x:e.x,y:e.y,c:bc,l:14,d:[...Array(11)].map((_,i)=>[rnd(i*8)-i*4,rnd(i*8)-i*4,i?2+rnd(5):e.r*.8])});if(R.splats.length>20)R.splats.shift();thwack();for(let i=(e.boss?26:e.big?9:1)*(night>.35?2:1);i>0;i--)R.drops.push({x:e.x,y:e.y,vx:rnd(300)-150,vy:rnd(300)-150,t:0});return false});
  R.e.push(...born);const over=R.mode!='endless'&&!R.e.length&&R.left<=0;
  R.drops=R.drops.filter(d=>{d.t+=dt;const q=Math.hypot(d.x-p.x,d.y-p.y)||1;if(d.t>.35&&(over||p.magAll||q<p.mag+40))d.go=1;if(d.go){d.vx+=(p.x-d.x)/q*2600*dt;d.vy+=(p.y-d.y)/q*2600*dt;d.vx*=.9;d.vy*=.9}else{d.vx*=.92;d.vy*=.92}d.x+=d.vx*dt;d.y+=d.vy*dt;
    if(d.t>.35&&q<26){const _g=((p.docHarv&&rnd(1)<.35)?2:1);let _y=0;if(p.greed){const _r=300+30*Math.min(6,(p.greed||1)-1);for(const _d of R.drops){if(_d!==d&&!_d.go&&Math.hypot(_d.x-p.x,_d.y-p.y)<_r){_d.go=1;_y++}}}R.loot+=_g;if(p.frenzy){p.frenzyN=Math.min(5,(p.frenzyN||0)+1);say(d.x,d.y-26,'+'+ar(p.frenzyN)+' '+t('extra_shot'),'#ff8a4a',13)}if(p.greed&&_y)say(d.x,d.y-14,'+'+ar(_y),'#ffd700',13);sfx('pickup');burst(d.x,d.y,'#ff5040',3);return false}
    x.lineCap='round';x.strokeStyle='#ff2a1a88';x.lineWidth=5;ln(d.x,d.y,d.x-d.vx*.06,d.y-d.vy*.06);x.fillStyle='#ff2a1a55';x.beginPath();x.arc(d.x,d.y,9+Math.sin(d.t*12)*2,0,7);x.fill();x.fillStyle='#ffd0b0';x.beginPath();x.arc(d.x,d.y,3.5,0,7);x.fill();x.lineWidth=2;x.strokeStyle='#14070c';return true});

  for(const k of K){k.bite=Math.max(0,(k.bite||0)-dt);const j=Math.sin(k.bite*14)*9,a=k.x+Math.cos(k.a)*j,b=k.y+Math.sin(k.a)*j;ant(a,b,.62,k.a,k.w,R.cmd=='hunt'?'#7be0ff':'#8fd6ff');if(k.bite){x.strokeStyle='#fff';ln(a+Math.cos(k.a-.6)*24,b+Math.sin(k.a-.6)*24,a+Math.cos(k.a)*32,b+Math.sin(k.a)*32,a+Math.cos(k.a+.6)*24,b+Math.sin(k.a+.6)*24)}}
  x.globalAlpha=p.inv>0&&now%200<100?.55:1;ant(p.x,p.y,1.12,p.a,p.walk,p.col,true);x.globalAlpha=1;if(p.poison>0){x.save();x.globalAlpha=.30;x.fillStyle='#6bff2e';x.beginPath();x.arc(p.x,p.y,27+Math.sin(now/120)*2.5,0,7);x.fill();for(let bi=0;bi<4;bi++){const ph=(now/460+bi*.25)%1;x.globalAlpha=.95-ph*.5;x.fillStyle='#c8ff6b';x.beginPath();x.arc(p.x+Math.cos(bi*1.9+now/340)*21,p.y-16-ph*38,2.6+ph*2.6,0,7);x.fill()}x.restore()}if(p.web>0){x.save();x.strokeStyle='#ffffff';x.globalAlpha=Math.min(.85,p.web*.45);x.lineWidth=2.2;for(let wi=0;wi<3;wi++){const aa=now/900+wi*1.05;x.beginPath();x.moveTo(p.x+Math.cos(aa)*36,p.y+Math.sin(aa)*36);x.lineTo(p.x+Math.cos(aa+2.6)*36,p.y+Math.sin(aa+2.6)*36);x.stroke();x.beginPath();x.moveTo(p.x+Math.cos(aa+1.1)*36,p.y+Math.sin(aa+1.1)*36);x.lineTo(p.x+Math.cos(aa+3.4)*36,p.y+Math.sin(aa+3.4)*36);x.stroke()}x.restore()}
  for(const q of R.slash){q.l-=dt;x.strokeStyle='#fff';x.lineWidth=q.l*45;x.beginPath();x.arc(q.x,q.y,q.r,q.a+2.1,q.a+4.2);x.stroke()}R.slash=R.slash.filter(q=>q.l>0);x.lineWidth=2;
  for(const f of R.fx){f.vx*=.9;f.vy*=.9;f.x+=f.vx*dt;f.y+=f.vy*dt;f.l-=dt;x.fillStyle=f.c;x.fillRect(f.x,f.y,5,5)}R.fx=R.fx.filter(f=>f.l>0);
  x.restore();

  lc.globalCompositeOperation='source-over';lc.clearRect(0,0,W,H);lc.fillStyle=`rgba(7,3,11,${dark})`;lc.fillRect(0,0,W,H);lc.globalCompositeOperation='destination-out';
  glow(p.x-X,p.y-Y,p.light+Math.sin(now/130)*8-(Math.sin(now/1700)>.96?rnd(90):0));
  for(const L of R.lanterns)if(!L.used&&see(L,180))glow(L.x-X,L.y-Y,150);
  for(const lm of R.lamps)if(see(lm,220))glow(lm.x-X,lm.y-Y,lm.r);
  for(const o of P)if(o.k==8&&see(o))glow(o.x-X,o.y-Y,75);
  for(const s of R.shots.slice(0,25))glow(s.x-X,s.y-Y,38);
  for(const d of R.drops.slice(0,30))glow(d.x-X,d.y-Y,26);
  const F=FF.filter(f=>see(f));for(const f of F)glow(f.x-X,f.y-Y,28);
  x.drawImage(L,0,0,W,H);
  x.fillStyle='#ff1808';for(const e of R.e)if(!e.boss&&see(e,0)){const c=Math.cos(e.face||0),q=Math.sin(e.face||0),a=e.x-X+c*e.r*.85,b=e.y-Y+q*e.r*.85;for(const m of[-4,4]){x.beginPath();x.arc(a-q*m,b+c*m,2.2,0,7);x.fill()}}
  x.fillStyle='rgba(255,205,110,.65)';for(const f of F)x.fillRect(f.x-X,f.y-Y,3,3);
  R.marks=0;const pcx=p.x-X,pcy=p.y-Y;
  for(const e of R.e){if(e.boss)continue;const ddx=e.x-p.x,ddy=e.y-p.y,dist=Math.hypot(ddx,ddy)||1,spd=Math.max(60,e.v||100),tti=dist/spd;
    if(tti>1.5)continue;R.marks++;const aa=Math.atan2(ddy,ddx),rr=p.light*.9,k=1-tti/1.5;
    const mmx=pcx+Math.cos(aa)*rr,mmy=pcy+Math.sin(aa)*rr,rad=5+9*k+Math.sin(now/110)*2*k;
    x.fillStyle='rgba(255,45,32,'+(0.5+0.45*k).toFixed(2)+')';x.beginPath();x.arc(mmx,mmy,rad,0,7);x.fill();
    x.strokeStyle='rgba(255,140,110,.85)';x.lineWidth=2;x.beginPath();x.arc(mmx,mmy,rad+4,0,7);x.stroke();}

  if(p.inv>.45){const _a=Math.min(.32,p.inv-.3);const _g=x.createRadialGradient(W/2,H/2,Math.min(W,H)*.34,W/2,H/2,Math.max(W,H)*.72);_g.addColorStop(0,'rgba(190,10,10,0)');_g.addColorStop(.55,'rgba(190,10,10,'+(_a*.45).toFixed(3)+')');_g.addColorStop(1,'rgba(190,10,10,'+_a.toFixed(3)+')');x.fillStyle=_g;x.fillRect(0,0,W,H)}
  x.textAlign='center';for(const t of R.txt){t.l-=dt;t.y-=42*dt;x.font=`700 ${t.s}px Fredoka,sans-serif`;x.fillStyle=t.c;x.strokeStyle='#000';x.lineWidth=4;const _ty=t.s>=20?Math.max(t.y-Y,150):t.y-Y;x.strokeText(t.t,t.x-X,_ty);x.fillText(t.t,t.x-X,_ty)}R.txt=R.txt.filter(t=>t.l>0).slice(-16);for(const L of(R.lbl||[])){if(L.b){const bw=W-110,bx=10,by=84,lab=L.n+' '+ar(Math.max(0,Math.round(L.hp)))+'/'+ar(Math.round(L.mx));x.font='700 15px Fredoka,sans-serif';x.textAlign='center';x.fillStyle='#0b0408ee';x.beginPath();x.roundRect(bx,by,bw,42,10);x.fill();x.lineWidth=1.5;x.strokeStyle='#ff6b6baa';x.stroke();x.fillStyle='#ffe2e2';x.fillText(lab,bx+bw/2,by+19);const r=Math.max(0,Math.min(1,L.hp/L.mx));x.fillStyle='#3a0d0d';x.fillRect(bx+10,by+27,bw-20,8);x.fillStyle='#e5322b';x.fillRect(bx+10,by+27,(bw-20)*r,8)}else{const lab=L.n;x.font='700 13px Fredoka,sans-serif';x.textAlign='center';const tw=x.measureText(lab).width;const lx=cl(L.x-X,tw/2+10,W-tw/2-10),ly=cl(L.y-Y+L.r+20,22,H-10);x.beginPath();x.roundRect(lx-tw/2-10,ly-15,tw+20,23,8);x.fillStyle='#0b0408ee';x.fill();x.lineWidth=1.5;x.strokeStyle='#ffc40077';x.stroke();x.fillStyle='#fff';x.fillText(lab,lx,ly)}}
  x.fillStyle='#1b0b12ee';x.fillRect(10,10,W-120,58);x.fillStyle='#c92a22';x.fillRect(14,16,(W-128)*cl(p.hp/p.max,0,1),14);
  x.fillStyle='#ffe9a8';x.font='700 13px Fredoka,sans-serif';x.fillText(t('hud2',{s:R.stageName,n:num(R.loot)}),(W-100)/2,54);
  x.fillStyle='#000a';x.fillRect(W-90,62,80,80);x.fillStyle='#e54b4b';for(const e of R.e)x.fillRect(W-90+e.x/M*78,62+e.y/M*78,e.boss?7:2,e.boss?7:2);
  for(const Lt of R.lanterns)if(!Lt.used){x.fillStyle='#ffae2b';x.fillRect(W-92+Lt.x/M*78,60+Lt.y/M*78,5,5)}
  x.fillStyle='#fff';x.fillRect(W-92+p.x/M*78,60+p.y/M*78,5,5);

  if(stick){x.strokeStyle='#ffe9a888';x.beginPath();x.arc(stick[0],stick[1],35,0,7);x.stroke()}
  if(R.tm>=120&&over&&!R.drops.length&&R.xp<R.nextXp&&!R.choosing){merchant();return}
  if(!R.choosing&&R.xp>=R.nextXp){R.xp-=R.nextXp;R.nextXp=Math.floor(R.nextXp*1.5);pickSkill(false);R.raf=requestAnimationFrame(loop);return}
  if(p.hp<=0)end(true);
  else if(!R.choosing&&over&&!R.drops.length){if(R.mode=='journey'&&R.wave>=15)S.jc=15;if(R.mode=='journey'&&R.wave>=15)end(false,true);else{pickSkill(true);R.raf=requestAnimationFrame(loop)}}
  else R.raf=requestAnimationFrame(loop)}

cv.onpointerdown=e=>{stick=[e.offsetX,e.offsetY];cv.setPointerCapture(e.pointerId)};cv.onpointermove=e=>{if(stick)mv=[(e.offsetX-stick[0])/35,(e.offsetY-stick[1])/35]};cv.onpointerup=cv.onpointercancel=()=>{stick=null;mv=[0,0]};
onkeydown=e=>{keys[e.key]=1;if(e.key==' ')doDash()};onkeyup=e=>keys[e.key]=0;

/* ===== THE LIVING BOOK ===== */
const BK={tab:'bugs',i:0,busy:false};
function bkList(){return BK.tab=='bugs'?BUG.map((u,k)=>({id:k,seen:!!(S.seen2||{})[k]})):SKILLS.map((s,k)=>({id:k,seen:!!(S.skMax||{})[k],lv:(S.skMax||{})[k]||0}))}
function bkPic(fn){const old=x,c=document.createElement('canvas');c.width=c.height=256;x=c.getContext('2d');x.scale(4,4);x.strokeStyle='#190b12';x.lineWidth=2.5;fn();x=old;return c}

const GLYPHS=['fang','drop','legs','shell','volley','spear','chomp','guard','gland','orbit','bolt','burst','frost','leech','thorn','soul','exec','wing','moss',
'bounce','shards','poison','crack','shield','wind','dash','strike','magnet','coin','crown','fury','burn','glow','fear','push','ring','thread','corpse','rage','flame','plate','clock','wrath','web','molt'];
function bkGlyph(i,c){const cv=document.createElement('canvas');cv.width=cv.height=128;cv.className='rune';
 const g=cv.getContext('2d');g.scale(2,2);
 const k=GLYPHS[i]||'rune',L=(...p)=>{g.beginPath();g.moveTo(p[0],p[1]);for(let j=2;j<p.length;j+=2)g.lineTo(p[j],p[j+1]);g.stroke()};
 g.lineCap='round';g.lineJoin='round';
 const draw=()=>{
 if(k=='fang'){g.beginPath();g.moveTo(20,14);g.lineTo(30,14);g.lineTo(26,44);g.closePath();g.fill();g.beginPath();g.moveTo(34,14);g.lineTo(44,14);g.lineTo(38,44);g.closePath();g.fill();g.beginPath();g.arc(32,52,3.5,0,7);g.fill()}
 else if(k=='drop'){g.beginPath();g.moveTo(32,12);g.bezierCurveTo(48,32,44,50,32,50);g.bezierCurveTo(20,50,16,32,32,12);g.fill()}
 else if(k=='legs'){for(const y of[20,34,48])L(16,y,32,y-9,48,y)}
 else if(k=='shell'){L(32,12,50,20,46,44,32,52,18,44,14,20,32,12);L(32,12,32,52)}
 else if(k=='volley'){for(const a of[-.5,0,.5]){const x=32+Math.sin(a)*26,y=44-Math.cos(a)*26;L(32,50,x,y);g.beginPath();g.arc(x,y,3,0,7);g.fill()}}
 else if(k=='spear'){L(14,50,46,18);L(46,18,40,26);L(46,18,38,18)}
 else if(k=='chomp'){g.beginPath();g.arc(32,26,18,.25,2.9);g.stroke();g.beginPath();g.arc(32,44,18,3.4,6.0);g.stroke();for(const x of[20,32,44])L(x,20,x,27)}
 else if(k=='guard'){g.beginPath();g.arc(32,20,7,0,7);g.fill();g.beginPath();g.arc(32,32,6,0,7);g.fill();g.beginPath();g.arc(32,45,8,0,7);g.fill();L(25,24,14,30);L(39,24,50,30);L(26,40,16,50);L(38,40,48,50)}
 else if(k=='gland'){g.beginPath();g.arc(30,34,16,0,7);g.stroke();g.beginPath();g.arc(44,22,5,0,7);g.fill();g.beginPath();g.arc(48,34,3,0,7);g.fill();g.beginPath();g.arc(24,16,2.5,0,7);g.fill()}
 else if(k=='orbit'){g.beginPath();g.arc(32,32,18,0,7);g.stroke();for(const a of[0,2.09,4.19]){g.beginPath();g.arc(32+Math.cos(a)*18,32+Math.sin(a)*18,4,0,7);g.fill()}}
 else if(k=='bolt'){L(38,10,24,34,34,34,26,54);L(34,34,44,34)}
 else if(k=='burst'){for(let j=0;j<8;j++){const a=j*.785;L(32+Math.cos(a)*8,32+Math.sin(a)*8,32+Math.cos(a)*24,32+Math.sin(a)*24)}g.beginPath();g.arc(32,32,6,0,7);g.fill()}
 else if(k=='frost'){for(const a of[0,1.047,2.094]){const dx=Math.cos(a)*22,dy=Math.sin(a)*22;L(32-dx,32-dy,32+dx,32+dy)}for(const a of[.5,1.5,2.5,3.5,4.5,5.5])L(32+Math.cos(a)*22,32+Math.sin(a)*22,32+Math.cos(a)*13,32+Math.sin(a)*13)}
 else if(k=='leech'){g.beginPath();g.moveTo(32,14);g.bezierCurveTo(46,32,42,48,32,48);g.bezierCurveTo(22,48,18,32,32,14);g.stroke();L(26,30,26,40);L(38,30,38,40)}
 else if(k=='thorn'){for(let j=0;j<6;j++){const a=j*1.047;L(32,32,32+Math.cos(a)*22,32+Math.sin(a)*22)}g.beginPath();g.arc(32,32,6,0,7);g.fill()}
 else if(k=='soul'){g.beginPath();for(let a=0;a<6.2;a+=.2){const r=4+a*3.2,x=32+Math.cos(a)*r,y=32+Math.sin(a)*r;a?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()}
 else if(k=='exec'){L(16,16,48,48);L(48,16,16,48);L(16,16,22,22)}
 else if(k=='wing'){g.beginPath();g.moveTo(32,46);g.bezierCurveTo(10,40,12,14,32,18);g.bezierCurveTo(52,14,54,40,32,46);g.stroke();L(32,20,32,46)}
 else if(k=='moss'){for(const p of[[24,26],[40,24],[32,40]]){g.save();g.translate(p[0],p[1]);g.rotate(.5);g.beginPath();g.ellipse(0,0,7,12,0,0,7);g.stroke();g.restore()}}
 else if(k=='bounce'){L(14,44,26,20,38,44);g.beginPath();g.arc(46,30,4,0,7);g.fill()}
 else if(k=='shards'){for(const a of[-.4,.4])L(32,42,32+Math.sin(a)*24,42-Math.cos(a)*24)}
 else if(k=='poison'){g.beginPath();g.arc(32,36,12,0,7);g.stroke();for(const p of[[26,22],[38,20],[44,32]]){g.beginPath();g.arc(p[0],p[1],3.4,0,7);g.fill()}}
 else if(k=='crack'){L(20,14,30,30,24,34,34,50);L(40,14,36,28,44,34)}
 else if(k=='shield'){L(32,12,48,20,44,42,32,52,20,42,16,20,32,12);L(32,22,32,44)}
 else if(k=='wind'){for(const y of[22,34,46])L(14,y,38,y);L(38,22,32,17);L(38,46,32,51)}
 else if(k=='dash'){L(14,32,46,32);L(46,32,36,24);L(46,32,36,40);L(22,18,34,18);L(18,46,30,46)}
 else if(k=='strike'){L(16,48,44,16);L(44,16,36,20);L(44,16,42,26);for(const x of[22,30,38])L(x,40,x+6,46)}
 else if(k=='magnet'){g.beginPath();g.arc(32,30,15,3.14,0);g.stroke();L(17,30,17,46);L(47,30,47,46);L(17,46,24,46);L(47,46,40,46)}
 else if(k=='coin'){g.beginPath();g.arc(32,32,17,0,7);g.stroke();L(32,22,32,42);L(24,32,40,32)}
 else if(k=='crown'){L(14,44,14,22,24,34,32,18,40,34,50,22,50,44,14,44)}
 else if(k=='fury'){for(const x of[18,32,46]){L(x,48,x-6,20);L(x-6,20,x,26)}}
 else if(k=='burn'){g.beginPath();g.moveTo(32,52);g.bezierCurveTo(16,42,22,24,32,14);g.bezierCurveTo(42,24,48,42,32,52);g.fill()}
 else if(k=='glow'){g.beginPath();g.arc(32,32,10,0,7);g.fill();for(let j=0;j<8;j++){const a=j*.785;L(32+Math.cos(a)*15,32+Math.sin(a)*15,32+Math.cos(a)*24,32+Math.sin(a)*24)}}
 else if(k=='fear'){g.beginPath();g.arc(32,34,16,0,7);g.stroke();g.beginPath();g.arc(26,30,2.5,0,7);g.fill();g.beginPath();g.arc(38,30,2.5,0,7);g.fill();L(32,36,32,42)}
 else if(k=='push'){L(12,32,40,32);L(40,32,30,24);L(40,32,30,40);g.beginPath();g.arc(46,32,8,0,7);g.stroke()}
 else if(k=='ring'){for(const r of[10,17,24]){g.beginPath();g.arc(32,32,r,0,7);g.stroke()}}
 else if(k=='thread'){g.beginPath();for(let a=0;a<9;a+=.25){const r=3+a*2.6,x=32+Math.cos(a)*r,y=32+Math.sin(a)*r;a?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()}
 else if(k=='corpse'){g.beginPath();g.arc(32,26,12,0,7);g.stroke();for(let j=0;j<6;j++){const a=j*1.047;L(32+Math.cos(a)*16,32+Math.sin(a)*16,32+Math.cos(a)*26,32+Math.sin(a)*26)}}
 else if(k=='rage'){g.beginPath();g.moveTo(32,12);g.lineTo(44,30);g.lineTo(36,30);g.lineTo(46,50);g.lineTo(20,34);g.lineTo(30,34);g.closePath();g.fill()}
 else if(k=='flame'){g.beginPath();g.moveTo(32,50);g.bezierCurveTo(18,44,24,30,32,18);g.bezierCurveTo(30,32,40,34,40,42);g.bezierCurveTo(40,48,36,50,32,50);g.fill()}
 else if(k=='plate'){L(16,20,32,14,48,20,48,40,32,50,16,40,16,20);L(24,30,30,38,42,24)}
 else if(k=='clock'){g.beginPath();g.arc(32,32,18,0,7);g.stroke();L(32,32,32,20);L(32,32,42,38)}
 else if(k=='wrath'){for(let j=0;j<10;j++){const a=j*.628;L(32+Math.cos(a)*10,32+Math.sin(a)*10,32+Math.cos(a)*24,32+Math.sin(a)*24)}g.beginPath();g.arc(32,32,7,0,7);g.fill()}
 else if(k=='web'){for(let j=0;j<6;j++){const a=j*1.047;L(32,32,32+Math.cos(a)*24,32+Math.sin(a)*24)}for(const r of[10,17,24]){g.beginPath();for(let j=0;j<=6;j++){const a=j*1.047,x=32+Math.cos(a)*r,y=32+Math.sin(a)*r;j?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()}}
 else if(k=='molt'){g.beginPath();g.arc(32,34,14,2.6,6.2);g.stroke();L(20,20,26,14);L(44,20,38,14)}
 else{g.beginPath();g.arc(32,32,18,0,7);g.stroke();g.beginPath();g.arc(32,32,5,0,7);g.fill()}
 };
 g.fillStyle='#0b0408';g.strokeStyle='#0b0408';g.lineWidth=9;draw();
 const grd=g.createLinearGradient(0,4,0,60);grd.addColorStop(0,'#ffffff');grd.addColorStop(.42,c);grd.addColorStop(1,c);
 g.fillStyle=grd;g.strokeStyle=c;g.lineWidth=3.4;g.shadowColor=c;g.shadowBlur=20;draw();g.shadowBlur=0;
 g.globalCompositeOperation='source-atop';
 const sh=g.createLinearGradient(0,2,0,62);sh.addColorStop(0,'#ffffff70');sh.addColorStop(.42,'#ffffff00');sh.addColorStop(1,'#00000077');
 g.fillStyle=sh;g.fillRect(0,0,64,64);
 g.globalCompositeOperation='source-over';
 return cv}
function bkBar(lbl,v){const d=document.createElement('div');d.className='bar';const a=document.createElement('span');a.textContent=lbl;const i=document.createElement('i');const b=document.createElement('b');b.style.width=Math.max(2,Math.min(100,v*100))+'%';i.appendChild(b);d.append(a,i);return d}
function bkSprite(k){const sp=sprite(k,0),t2=document.createElement('canvas');t2.width=t2.height=sp.width;const g2=t2.getContext('2d');g2.drawImage(sp,0,0);const d2=g2.getImageData(0,0,sp.width,sp.height).data;let x0=1e9,y0=1e9,x1=-1,y1=-1;for(let y=0;y<sp.height;y++)for(let x=0;x<sp.width;x++){if(d2[(y*sp.width+x)*4+3]>12){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}}if(x1<0){x0=0;y0=0;x1=sp.width-1;y1=sp.height-1}const pd=4;x0=Math.max(0,x0-pd);y0=Math.max(0,y0-pd);x1=Math.min(sp.width-1,x1+pd);y1=Math.min(sp.height-1,y1+pd);const w2=x1-x0+1,h2=y1-y0+1,sc=Math.max(1,Math.floor(340/Math.max(w2,h2)));const c=document.createElement('canvas');c.width=w2*sc;c.height=h2*sc;const g=c.getContext('2d');g.imageSmoothingEnabled=false;g.drawImage(sp,x0,y0,w2,h2,0,0,c.width,c.height);return c}
function bkRender(){
  const list=bkList(),n=list.length;BK.i=Math.max(0,Math.min(n-1,BK.i));
  const it=list[BK.i];
  const art=$('#bkArt');art.replaceChildren();
  const T=$('#bkTxt');T.replaceChildren();
  const h=document.createElement('h3'),tag=document.createElement('div');tag.className='bkTag';
  T.append(h,tag);
  if(BK.tab=='bugs'){
    const u=BUG[it.id];
    const c=bkSprite(it.id);
    if(!it.seen){const g=c.getContext('2d');g.globalCompositeOperation='source-in';g.fillStyle='#0a0408';g.fillRect(0,0,256,256)}
    art.appendChild(c);
    h.textContent=it.seen?u.n:'???';
    tag.textContent=it.seen?(AB[u.ab]+' · '+TR[it.id%12]):t('not_yet_met');
    if(it.seen){
      T.append(bkBar(t('health'),u.hp/32),bkBar(t('speed'),u.v/140),bkBar(t('danger'),u.dmg/4));
      const p=document.createElement('p');p.textContent=u.story+'.';T.appendChild(p);
      if(u.how){const hb=document.createElement('div');hb.className='bkHow';const hl=document.createElement('b');hl.textContent=t('how_to_beat_it');const ht=document.createElement('span');ht.textContent=u.how;hb.append(hl,ht);T.appendChild(hb)}
      const q=document.createElement('q');q.textContent=u.wis;T.appendChild(q);
    }
  }else{
    const s=SKILLS[it.id];
    art.appendChild(bkGlyph(it.id,s[3]));
    h.textContent=s[0];
    tag.textContent=(LANG==='ar'&&({DMG:'ضرر',RATE:'معدل',SPD:'سرعة',HP:'صحة',PROJ:'قذائف',CRIT:'ضربة',COLONY:'مستعمرة',ACID:'حمض',ORBIT:'مدار',SPARK:'شرارة',BOOM:'انفجار',FROST:'صقيع',LEECH:'مص دم',THORN:'شوك',SOUL:'روح',EXEC:'إعدام',DODGE:'مراوغة',REGEN:'تجدد',VOLLEY:'وابل',MAGNET:'مغناطيس'})[s[2]])||s[2];
    const p=document.createElement('p');p.textContent=s[1];T.appendChild(p);
    const lvn=document.createElement('div');lvn.className='bkUnlock';lvn.textContent=t('each_level_adds_this_amount');T.appendChild(lvn);const rar=(TIERS[it.id]==='l'?3:TIERS[it.id]==='r'?2:0);
    const un=document.createElement('div');un.className='bkUnlock';
    un.textContent=t('unlocks_from_the_level_up_pick_r',{r:RAR[rar][0]});
    un.style.color=RAR[rar][1];
    T.appendChild(un);
    const lv=document.createElement('div');lv.className='bkLvl'+(it.lv?' on':'');
    lv.textContent=it.lv?t('skill_level',{n:num(it.lv)}):t('not_taken_yet');
    T.appendChild(lv);
    const pip=document.createElement('div');pip.className='bkPips';for(let _j=1;_j<=6;_j++){const _d=document.createElement('i');if(it.lv>=_j)_d.className='on';pip.appendChild(_d)}T.appendChild(pip);
    if(HOW[s[2]]){const mh=document.createElement('div');mh.className='bkHow';const mb=document.createElement('b');mb.textContent=t('mechanic');const ms=document.createElement('span');ms.textContent=HOW[s[2]][0];mh.append(mb,ms);T.appendChild(mh)}
  }
  $('#bkNum').textContent=t('page_a_of_b',{a:num(BK.i+1),b:num(n)});
  $('#bkPrev').disabled=BK.i<=0;$('#bkNext').disabled=BK.i>=n-1;
}
function bkGo(d){
  const list=bkList(),nx=BK.i+d;if(BK.busy||nx<0||nx>=list.length)return;
  const leaf=$('#bkLeaf'),f=$('#bkF'),b=$('#bkB');
  f.replaceChildren($('#bkTxt').cloneNode(true));
  BK.i=nx;bkRender();requestAnimationFrame(function(){requestAnimationFrame(bkFit)});
  b.replaceChildren($('#bkTxt').cloneNode(true));
  leaf.style.transition='none';leaf.style.transform='rotateY(0deg)';leaf.style.opacity='1';
  void leaf.offsetWidth;BK.busy=true;
  leaf.style.transition='transform .55s cubic-bezier(.3,.02,.4,1),opacity .12s .45s';
  requestAnimationFrame(()=>{leaf.style.transform='rotateY('+(d>0?-180:180)+'deg)';leaf.style.opacity='0'});
  setTimeout(()=>{BK.busy=false},580);
}
function bkFit(){var pane=document.querySelector('.bkTxtP'),T=$('#bkTxt');if(!pane||!T||!pane.clientHeight)return;T.style.removeProperty('--bkf');var f=1,lim=pane.clientHeight-48;for(var i=0;i<20;i++){if(T.getBoundingClientRect().height<=lim)break;f=Math.round((f-0.03)*100)/100;if(f<0.62)break;T.style.setProperty('--bkf',String(f))}T.dataset.fit=String(f)}
function openBook(){BK.i=0;bkRender();$('#bkLayer').classList.add('on');requestAnimationFrame(function(){requestAnimationFrame(bkFit)})}
function closeBook(){$('#bkLayer').classList.remove('on')}
function bkTab(tb){BK.tab=tb;BK.i=0;document.querySelectorAll('#bkLayer [data-b]').forEach(function(b){b.classList.toggle('sel',b.dataset.b===tb)});bkRender()}
(function(){var L=$('#bkLayer');if(!L)return;
 $('#bkClose').onclick=closeBook;
 L.onclick=function(e){if(e.target===L)closeBook()};
 $('#bkPrev').onclick=function(){bkGo(-1)};$('#bkNext').onclick=function(){bkGo(1)};
 document.querySelectorAll('#bkLayer [data-b]').forEach(function(b){b.onclick=function(){bkTab(b.dataset.b)}});
})();
nest();document.documentElement.lang=LANG;document.documentElement.dir=LANG==='ar'?'rtl':'ltr';document.body.dir=document.documentElement.dir;applyLang();requestAnimationFrame(idle);if(location.protocol.startsWith('http')){const _m=document.createElement('link');_m.rel='manifest';_m.href='manifest.webmanifest';document.head.append(_m);if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});}
