import{b4 as Sa,b5 as wt,b6 as It,b7 as Mt,b1 as lt,b8 as Ta,b9 as jn,ba as wn,bb as aa,bc as Gn,bd as Hn,be as Vn,b2 as fa,a9 as Wn}from"./index-ibBq9ry7.js";import{a1 as $n,V as ee,a2 as kt,a3 as _t,a4 as Va,Q as na,s as le,a5 as Bn,a6 as Yn,a7 as Zn,B as ra,Z as bn,g as ve,c as la,a8 as _a,a9 as xn,aa as Wa,u as Da,z as Ot,k as Ht,ab as Xn,F as Tt,G as $a,v as Mn,b as Kn,M as ke,a0 as qn,x as Qn,ac as Jn,ad as eo,e as to,m as Vt,I as jt,ae as ao,d as Gt,h as no,C as oo,O as so,af as yt,ag as St,ah as oa,ai as sa,aj as it,ak as io,al as ro,am as $t,an as Bt,ao as Ba,ap as Ya,aq as lo,ar as co,as as uo,at as fo,au as Za,av as ho,aw as po,ax as mo,ay as go,az as vo,aA as yo,aB as wo,A as En,aC as bo,l as Xa,aD as xo,S as Mo,aE as Eo,a as Ka,n as So}from"./three.module-DvgTLnYV.js";const To=1,Yt=1e6;function qa(n,e,a){const t=o=>{const i=[];let r=0,f=0;for(let h=0;h+1<o.length;h+=2)r+=o[h],f+=o[h+1],i.push({lat:e+r/Yt,lon:a+f/Yt});return i},s=[];for(const o of n||[]){const i=o[0];if(i==="b")s.push({type:"way",id:o[1],tags:{building:"yes"},geometry:t(o[2])});else if(i==="w"){const r={type:"way",id:o[1],tags:o[2]||{},geometry:t(o[3])};o[4]&&(r.nodes=o[4]),s.push(r)}else i==="r"?s.push({type:"relation",id:o[1],tags:o[2]||{},members:(o[3]||[]).map(([r,f])=>({type:"way",role:r?"inner":"outer",geometry:t(f)}))}):i==="n"&&s.push({type:"node",id:o[1],tags:o[2]||{},lat:e+o[3][0]/Yt,lon:a+o[3][1]/Yt})}return s}function Po(n){return!n||n.v!==To||!isFinite(n.lat)||!isFinite(n.lng)?null:{feat:{elements:qa(n.feat,n.lat,n.lng)},bldg:{elements:qa(n.bldg,n.lat,n.lng)},at:n.at||"",lat:n.lat,lng:n.lng}}const Rs="지도 © OpenStreetMap contributors",ha=["https://overpass-api.de/api/interpreter","https://overpass.private.coffee/api/interpreter","https://overpass.kumi.systems/api/interpreter","https://maps.mail.ru/osm/tools/overpass/api/interpreter"],Co="v3",Sn={bldg:450,major:900,minor:650,area:900,rail:900};function ko(n,e,a=Sn){const t=s=>`(around:${s},${n.toFixed(6)},${e.toFixed(6)})`;return`[out:json][timeout:40];(
way["building"]${t(a.bldg)};relation["building"]${t(a.bldg)};
way["highway"~"^(motorway|trunk|primary|secondary|tertiary|motorway_link|trunk_link|primary_link|secondary_link|tertiary_link)$"]${t(a.major)};
way["highway"~"^(unclassified|residential|living_street|pedestrian|service)$"]${t(a.minor)};
way["railway"~"^(rail|light_rail|subway)$"]${t(a.rail)};
way["natural"="water"]${t(a.area)};relation["natural"="water"]${t(a.area)};
way["waterway"="riverbank"]${t(a.area)};way["waterway"~"^(stream|canal)$"]${t(a.area)};
way["leisure"~"^(park|garden|golf_course|pitch|playground)$"]${t(a.area)};
way["landuse"~"^(forest|grass|recreation_ground|meadow|cemetery|village_green)$"]${t(a.area)};
way["natural"~"^(wood|scrub|grassland)$"]${t(a.area)};
);out geom qt;`}function _o(n,e,a={}){const t={bldg:1e3,major:2300,minor:1200,area:2700,rail:2300,peak:8e3,coast:5200,...a},s=r=>`(around:${r},${n.toFixed(6)},${e.toFixed(6)})`,o=`[out:json][timeout:90];(
way["highway"~"^(motorway|trunk|primary|secondary|tertiary|motorway_link|trunk_link|primary_link|secondary_link|tertiary_link)$"]${s(t.major)};
way["highway"~"^(unclassified|residential|living_street|pedestrian|service)$"]${s(t.minor)};
way["railway"~"^(rail|light_rail|subway)$"]${s(t.rail)};
way["natural"="water"]${s(t.area)};relation["natural"="water"]${s(t.area)};
way["waterway"="riverbank"]${s(t.area)};relation["waterway"="riverbank"]${s(t.area)};
way["waterway"~"^(stream|canal)$"]${s(t.area)};
way["leisure"~"^(park|garden|golf_course|pitch|playground)$"]${s(t.area)};relation["leisure"~"^(park|golf_course)$"]${s(t.area)};
way["landuse"~"^(forest|grass|recreation_ground|meadow|cemetery|village_green)$"]${s(t.area)};relation["landuse"~"^(forest|grass)$"]${s(t.area)};
way["natural"~"^(wood|scrub|grassland)$"]${s(t.area)};relation["natural"="wood"]${s(t.area)};
node["natural"="peak"]${s(t.peak)};
way["natural"="coastline"]${s(t.coast)};
);out geom qt;`,i=`[out:json][timeout:90];(way["building"]${s(t.bldg)};relation["building"]${s(t.bldg)};);out geom qt;`;return{feat:o,bldg:i}}function Tn(){return new Promise((n,e)=>{try{const a=indexedDB.open("bim-sim-osm",1);a.onupgradeneeded=()=>a.result.createObjectStore("q"),a.onsuccess=()=>n(a.result),a.onerror=()=>e(a.error)}catch(a){e(a)}})}async function da(n){try{const e=await Tn();return await new Promise(a=>{const t=e.transaction("q").objectStore("q").get(n);t.onsuccess=()=>a(t.result||null),t.onerror=()=>a(null)})}catch{return null}}async function pa(n,e){try{const a=await Tn();await new Promise(t=>{const s=a.transaction("q","readwrite");s.objectStore("q").put(e,n),s.oncomplete=t,s.onerror=t})}catch{}}async function ma(n,e,a,t){const s=new AbortController,o=setTimeout(()=>s.abort(),t),i=()=>s.abort();a&&a.addEventListener("abort",i,{once:!0});try{const r=await fetch(n,{method:"POST",body:"data="+encodeURIComponent(e),headers:{"Content-Type":"application/x-www-form-urlencoded"},signal:s.signal});if(!r.ok)throw new Error("HTTP "+r.status);const f=await r.json();if(!f||!Array.isArray(f.elements))throw new Error("형식 오류");return f}finally{clearTimeout(o),a&&a.removeEventListener("abort",i)}}async function ga(n,e,{race:a=!1,ms:t=95e3}={}){let s=null;if(a&&typeof Promise.any=="function"){try{return await Promise.any(ha.slice(0,2).map(o=>ma(o,n,e,t)))}catch(o){if(s=o&&o.errors&&o.errors[0]||o,e&&e.aborted)throw s}for(const o of ha.slice(2))try{return await ma(o,n,e,t)}catch(i){if(s=i,e&&e.aborted)throw i}throw s||new Error("지도 서버에 연결하지 못했습니다")}for(const o of ha)try{return await ma(o,n,e,t)}catch(i){if(s=i,e&&e.aborted)throw i}throw s||new Error("지도 서버에 연결하지 못했습니다")}let va=null;const Pn=n=>new URL("ctx/"+n,document.baseURI).href;function Do(){return va||(va=typeof document>"u"||typeof fetch!="function"?Promise.resolve(null):fetch(Pn("index.json")).then(n=>n.ok?n.json():null).then(n=>n&&Array.isArray(n.ids)?new Set(n.ids):null).catch(()=>null)),va}async function Ao(n,e){if(!n||!n.id)return null;const a=await Do();if(!a||!a.has(n.id))return null;try{const t=await fetch(Pn(encodeURIComponent(n.id)+".json"),{signal:e});if(!t.ok)return null;const s=Po(await t.json());return!s||Math.abs(s.lat-n.lat)>2e-4||Math.abs(s.lng-n.lng)>2e-4?null:s}catch(t){if(e&&e.aborted)throw t;return null}}async function Ro(n,{onStep:e,signal:a,cacheOnly:t=!1,onNear:s}={}){const{feat:o,bldg:i}=_o(n.lat,n.lng),r=x=>`${Co}:${n.lat.toFixed(5)},${n.lng.toFixed(5)}:${x}`;let f=await da(r("feat")),h=await da(r("bldg"));if(!!(f&&h)){e&&e("3D로 바꾸는 중");const x=Zt([...f.elements||[],...h.elements||[]],n);return x.cached=!0,x}const M=await Ao(n,a);if(M){e&&e("3D로 바꾸는 중");const x=Zt([...M.feat.elements,...M.bldg.elements],n);return x.bundled=!0,x.at=M.at,x}let T=await da(r("near"));if(t&&!T)throw new Error("저장된 지도 없음");let m=null;try{T||(e&&e("대지 둘레 지도 받는 중"),T=await ga(ko(n.lat,n.lng),a,{race:!0,ms:45e3}),pa(r("near"),T)),m=Zt(T.elements||[],n),m.partial=!0,m.radius=Sn.bldg,s&&s(m)}catch(x){if(a&&a.aborted)throw x}if(t){if(m)return m;throw new Error("저장된 지도 없음")}try{f||(e&&e("넓은 주변(도로·하천·녹지) 받는 중"),f=await ga(o,a),pa(r("feat"),f)),h||(e&&e("넓은 주변 건물 받는 중"),h=await ga(i,a),pa(r("bldg"),h))}catch(x){if(a&&a.aborted||!m)throw x;return m}e&&e("3D로 바꾸는 중");const c=Zt([...f.elements||[],...h.elements||[]],n);return c.cached=!1,c}const Et=n=>{if(n==null)return NaN;const e=String(n).replace(",",".").match(/-?\d+(\.\d+)?/);return e?parseFloat(e[0]):NaN},Pa=n=>n.bridge&&n.bridge!=="no",ya=n=>n.tunnel&&n.tunnel!=="no"||n.covered==="yes"||Et(n.layer)<0&&!Pa(n);function Qa(n){const e=s=>s[0].toFixed(2)+","+s[1].toFixed(2),a=n.filter(s=>s.length>1).map(s=>s.slice()),t=[];for(;a.length;){let s=a.shift(),o=0;for(;e(s[0])!==e(s[s.length-1])&&o++<5e3;){const i=e(s[s.length-1]);let r=a.findIndex(d=>e(d[0])===i),f=!1;if(r<0&&(r=a.findIndex(d=>e(d[d.length-1])===i),f=!0),r<0)break;const h=a.splice(r,1)[0];s=s.concat((f?h.slice().reverse():h).slice(1))}s.length>=4&&(e(s[0])===e(s[s.length-1])&&s.pop(),t.push(s))}return t}function Ja(n,e){let a=n;const t=[[s=>s[0]>=-e,(s,o)=>{const i=(-e-s[0])/(o[0]-s[0]);return[-e,s[1]+i*(o[1]-s[1])]}],[s=>s[0]<=e,(s,o)=>{const i=(e-s[0])/(o[0]-s[0]);return[e,s[1]+i*(o[1]-s[1])]}],[s=>s[1]>=-e,(s,o)=>{const i=(-e-s[1])/(o[1]-s[1]);return[s[0]+i*(o[0]-s[0]),-e]}],[s=>s[1]<=e,(s,o)=>{const i=(e-s[1])/(o[1]-s[1]);return[s[0]+i*(o[0]-s[0]),e]}]];for(const[s,o]of t){const i=a;a=[];for(let r=0;r<i.length;r++){const f=i[r],h=i[(r+1)%i.length];s(f)?(a.push(f),s(h)||a.push(o(f,h))):s(h)&&a.push(o(f,h))}if(a.length<3)return[]}return a}function zo(n,e){const a=p=>p[0].toFixed(1)+","+p[1].toFixed(1),t=n.filter(p=>p.length>1).map(p=>p.map(([y,P])=>[y,-P])),s=new Map;t.forEach((p,y)=>{const P=a(p[0]);s.has(P)||s.set(P,y)});const o=new Set(t.map(p=>a(p[p.length-1]))),i=new Uint8Array(t.length),r=[],f=[...t.keys()].sort((p,y)=>(o.has(a(t[p][0]))?1:0)-(o.has(a(t[y][0]))?1:0));for(const p of f){if(i[p])continue;i[p]=1;let y=t[p].slice(),P=0;for(;P++<1e5;){const w=s.get(a(y[y.length-1]));if(w==null||i[w])break;i[w]=1,y=y.concat(t[w].slice(1))}r.push(y)}const h=p=>Math.abs(p[0])<=e&&Math.abs(p[1])<=e,d=p=>{let y=0;for(let P=0;P<p.length;P++){const w=p[P],D=p[(P+1)%p.length];y+=w[0]*D[1]-D[0]*w[1]}return y/2},M=([p,y])=>{const P=[Math.abs(y-e),Math.abs(p-e),Math.abs(y+e),Math.abs(p+e)],w=P.indexOf(Math.min(...P));return w===0?p+e:w===1?3*e-y:w===2?5*e-p:7*e+y},T=[[0,[-e,e]],[2*e,[e,e]],[4*e,[e,-e]],[6*e,[-e,-e]]],m=(p,y)=>{let P=0,w=1;const D=y[0]-p[0],U=y[1]-p[1];for(const[j,$]of[[-D,p[0]+e],[D,e-p[0]],[-U,p[1]+e],[U,e-p[1]]]){if(j===0){if($<0)return null;continue}const Z=$/j;if(j<0){if(Z>w)return null;Z>P&&(P=Z)}else{if(Z<P)return null;Z<w&&(w=Z)}}return[P,w]},c=(p,y,P)=>[p[0]+(y[0]-p[0])*P,p[1]+(y[1]-p[1])*P],x=[],C=[],N=[];r.forEach(p=>{let y=p;if(y.length>3&&a(y[0])===a(y[y.length-1])){const D=y.slice(0,-1);if(D.every(h)){(d(D)>0?C:N).push(D);return}const U=D.findIndex(j=>!h(j));y=[...D.slice(U),...D.slice(0,U),D[U]]}let w=null;for(let D=0;D+1<y.length;D++){const U=y[D],j=y[D+1],$=m(U,j);if(!$){w=null;continue}$[0]>0?w={pts:[c(U,j,$[0])],sIn:M(c(U,j,$[0]))}:w||(w={pts:[U],sIn:null}),w.pts.push(c(U,j,$[1])),$[1]<1&&(w.sOut=M(c(U,j,$[1])),w.sIn!=null&&x.push(w),w=null)}});const z=8*e,L=(p,y)=>((y-p)%z+z)%z,E=[],R=new Set;x.forEach(p=>{if(R.has(p))return;const y=[];let P=p,w=0;for(;w++<x.length+2;){R.add(P),y.push(...P.pts);let D=null,U=1/0;if(x.forEach(j=>{if(R.has(j)&&j!==p)return;const $=L(P.sOut,j.sIn);$<U&&(U=$,D=j)}),T.map(([j,$])=>[L(P.sOut,j),$]).filter(([j])=>j>0&&j<U).sort((j,$)=>j[0]-$[0]).forEach(([,j])=>y.push(j)),!D||D===p)break;P=D}y.length>=3&&d(y)<0&&E.push({outer:y,holes:[]})}),N.forEach(p=>E.push({outer:p,holes:[]})),!x.length&&C.length&&E.push({outer:[[-e,e],[e,e],[e,-e],[-e,-e]],holes:[]}),C.forEach(p=>{const y=E.find(P=>lt(p[0][0],p[0][1],P.outer));y&&y.holes.push(p)});const I=p=>p.map(([y,P])=>[y,-P]);return E.map(p=>({outer:I(p.outer),holes:p.holes.map(I)}))}const en=(n,e,a)=>{const t=n.building;return/^(apartments|dormitory)$/.test(t)?e>=5||a>=15?"res":"house":/^(house|detached|semidetached_house|terrace|residential|bungalow|hut|cabin)$/.test(t)?e>=6||a>=18?"res":"house":/^(industrial|warehouse|factory|manufacture|shed|garage|garages|hangar|storage_tank)$/.test(t)?"ind":/^(school|university|college|kindergarten|hospital|public|government|civic|church|temple|cathedral|mosque|train_station|transportation|stadium|sports_hall)$/.test(t)?"civic":a>=90?"tower":/^(commercial|office|retail|hotel|mall|supermarket)$/.test(t)||e>=5||a>=15?"com":"house"};function No(n,e,a){const t=n.building;return/^(apartments)$/.test(t)?Math.round(12+a()*12):/^(house|detached|semidetached_house|terrace|bungalow|hut|cabin|shed|garage|garages)$/.test(t)?Math.round(1+a()*2):/^(residential)$/.test(t)?e>500?Math.round(10+a()*12):Math.round(2+a()*3):/^(industrial|warehouse|factory|manufacture|hangar)$/.test(t)?Math.round(1+a()*3):/^(school|university|college|kindergarten)$/.test(t)?Math.round(3+a()*2):/^(church|temple|cathedral)$/.test(t)?2:e<150?Math.round(2+a()*2):e<500?Math.round(3+a()*4):e<1500?Math.round(5+a()*7):Math.round(8+a()*12)}const Io=n=>n.landuse==="forest"||n.natural==="wood"||n.natural==="scrub"?"forest":n.leisure==="golf_course"?"golf":n.leisure==="park"||n.leisure==="garden"?"park":n.leisure==="pitch"||n.leisure==="playground"?"pitch":"grass";function Zt(n,e){const a=wn("osm"),t=e.lat,s=e.lng,o=e.ground||15,i=m=>jn(t,s,m.lat,m.lon),r=3600,f=new Map,h=[],d=[];for(const m of n){const c=m.tags||{};if(m.type==="node"){if(c.natural==="peak"&&c.ele){const E=Et(c.ele),[R,I]=i(m),p=E-o;p>60&&a.peaks.push({x:R,z:I,h:p,r:Math.max(300,p*2.5),name:c["name:ko"]||c.name||""})}continue}let x=null;const C=m.type==="way"&&m.geometry?m.geometry.filter(Boolean).map(i):null,N=()=>{if(x)return x;if(m.type==="way")return!C||C.length<4?x={outer:[],inner:[]}:(m.nodes?m.nodes[0]===m.nodes[m.nodes.length-1]:Math.hypot(C[0][0]-C[C.length-1][0],C[0][1]-C[C.length-1][1])<.05)?x={outer:[C.slice(0,-1)],inner:[]}:x={outer:[],inner:[]};const E=(m.members||[]).filter(p=>p.type==="way"&&p.geometry),R=Qa(E.filter(p=>p.role!=="inner").map(p=>p.geometry.filter(Boolean).map(i))),I=Qa(E.filter(p=>p.role==="inner").map(p=>p.geometry.filter(Boolean).map(i)));return x={outer:R,inner:I}};if(c.building&&c.building!=="no"){const{outer:E,inner:R}=N();E.forEach(I=>{const p=Math.abs(Sa(I));if(p<12)return;const y=wt(I);if(Math.hypot(y[0],y[1])>r)return;const P=It(Mt(String(m.id)));let w=Et(c.height),D=Et(c["building:levels"]);!isFinite(D)&&isFinite(w)&&(D=Math.max(1,Math.round(w/3.2))),isFinite(D)||(D=No(c,p,P));const U=en(c,D,isFinite(w)?w:0);isFinite(w)||(w=D*(U==="res"||U==="house"?2.95:3.8)+(U==="house"?1.2:.6));const j=en(c,D,w),$=R.filter(Z=>lt(Z[0][0],Z[0][1],I));a.buildings.push({ring:I,holes:$,h:Math.min(w,620),base:0,kind:j,levels:D,name:c["name:ko"]||c.name||"",id:m.id})});continue}if(c.highway&&m.type==="way"&&C&&C.length>1){if(ya(c)||c.area==="yes"||c.highway==="service"&&/^(parking_aisle|driveway|drive-through)$/.test(c.service||""))continue;let E=c.highway.endsWith("_link")?"link":c.highway;const R=Ta[E];if(!R)continue;const I=c.oneway==="yes"||c.oneway==="1"||E==="motorway"||c.junction==="roundabout";let p=parseInt(c.lanes,10);p>0||(p=I&&R.lanes>=4?Math.round(R.lanes/2):R.lanes);let y=Et(c.width);y>=3&&y<=70||(y=p*R.lw);const P={pts:C,w:y,lanes:p,kind:E,oneway:I,sw:R.sw,bridge:Pa(c),name:c["name:ko"]||c.name||"",nodes:m.nodes||null,rank:R.rank,layer:Et(c.layer)||0};h.push(P),m.nodes&&R.rank>=2&&m.nodes.forEach((w,D)=>{const U=f.get(w)||[];U.push([h.length-1,D]),f.set(w,U)});continue}if(c.railway&&m.type==="way"&&C&&C.length>1){if(ya(c))continue;a.rails.push({pts:C,bridge:Pa(c),kind:c.railway});continue}if(c.natural==="coastline"&&m.type==="way"&&C&&C.length>1){d.push(C);continue}if((c.waterway==="stream"||c.waterway==="canal")&&m.type==="way"&&C&&!ya(c)){a.streams.push({pts:C,w:Math.min(30,Et(c.width)||(c.waterway==="canal"?10:6)),name:c.name||""});continue}const z=c.natural==="water"||c.waterway==="riverbank",L=/^(park|garden|golf_course|pitch|playground)$/.test(c.leisure||"")||/^(forest|grass|recreation_ground|meadow|cemetery|village_green)$/.test(c.landuse||"")||/^(wood|scrub|grassland)$/.test(c.natural||"");if(z||L){const{outer:E,inner:R}=N();E.forEach(I=>{const p=Ja(I,r);if(p.length<3)return;const y=R.filter(P=>lt(P[0][0],P[0][1],I)).map(P=>Ja(P,r)).filter(P=>P.length>=3);z?a.water.push({outer:p,holes:y,name:c["name:ko"]||c.name||""}):a.green.push({outer:p,holes:y,kind:Io(c),name:c["name:ko"]||c.name||""})})}}const M=m=>m.map(([c,x])=>[Math.abs(c)>r-.01?Math.sign(c)*24e3:c,Math.abs(x)>r-.01?Math.sign(x)*24e3:x]);d.length&&zo(d,r).forEach(m=>a.water.push({outer:M(m.outer),holes:m.holes,name:"바다",sea:!0})),a.roads=h;const T=[];return f.forEach(m=>{if(m.length<2)return;const c=[];let x=null;m.forEach(([C,N])=>{const z=h[C];x=z.pts[N],[N-1,N+1].forEach(L=>{if(L<0||L>=z.pts.length)return;const E=z.pts[L],R=Math.hypot(E[0]-x[0],E[1]-x[1])||1;c.push({dx:(E[0]-x[0])/R,dz:(E[1]-x[1])/R,w:z.w,rank:z.rank,len:R,bridge:z.bridge})})}),c.length>=3&&!c.some(C=>C.bridge)&&T.push({x:x[0],z:x[1],arms:c})}),a.crossings=T,Oo(a),a}function Oo(n){const e=[],a=n.water.filter(o=>o.name).map(o=>({w:o,a:Math.abs(Sa(o.outer))})).sort((o,i)=>i.a-o.a),t=new Set;a.slice(0,4).forEach(({w:o})=>{if(t.has(o.name))return;t.add(o.name);const i=o.outer.filter(f=>Math.hypot(f[0],f[1])<1500),r=i.length>3?wt(i):wt(o.outer);lt(r[0],r[1],o.outer)&&e.push({x:r[0],y:0,z:r[1],text:o.name,cls:"water"})});const s=new Set;n.roads.filter(o=>o.name&&o.rank>=6&&!o.bridge).map(o=>{const i=o.pts[Math.floor(o.pts.length/2)];return{r:o,m:i,d:Math.hypot(i[0],i[1])}}).sort((o,i)=>o.d-i.d).forEach(({r:o,m:i,d:r})=>{s.has(o.name)||r>1300||s.size>=6||(s.add(o.name),e.push({x:i[0],y:2,z:i[1],text:o.name,cls:"far"}))}),n.roads.filter(o=>o.name&&o.bridge&&o.rank>=6).forEach(o=>{if(s.has(o.name))return;s.add(o.name);const i=o.pts[Math.floor(o.pts.length/2)];Math.hypot(i[0],i[1])<2400&&e.push({x:i[0],y:12,z:i[1],text:o.name,cls:"far"})}),n.green.filter(o=>o.name&&o.kind!=="pitch").map(o=>({g:o,a:Math.abs(Sa(o.outer)),c:wt(o.outer)})).filter(o=>o.a>4e4&&Math.hypot(o.c[0],o.c[1])<1800).sort((o,i)=>i.a-o.a).slice(0,4).forEach(({g:o,c:i})=>e.push({x:i[0],y:4,z:i[1],text:o.name,cls:"far"})),n.peaks.filter(o=>o.name).forEach(o=>e.push({x:o.x,y:o.h,z:o.z,text:o.name,cls:"far"})),n.buildings.filter(o=>o.name&&o.h>110).sort((o,i)=>i.h-o.h).slice(0,4).forEach(o=>{const i=wt(o.ring);e.push({x:i[0],y:o.h,z:i[1],text:o.name,cls:"far"})}),n.labels=e}const ct=new Map,Nt=new Map,Dt=new Map,tn=new WeakMap,ca=n=>n.lat.toFixed(5)+","+n.lng.toFixed(5),Aa=n=>[n.SITE.u0,n.SITE.u1,n.SITE.v0,n.SITE.v1].map(Math.round).join(",")+":"+n.rotDeg+":"+(n.off?n.off.map(Math.round).join(","):"0,0");function zs(n){const e="fb:"+n.key+":"+Aa(n);return ct.has(e)||ct.set(e,aa(n.key==="yongsan"?Gn(n):wn("none"),n)),ct.get(e)}function Fo(n,e={}){const a=ca(n),t=Nt.get(a)||{};if(t.full)return Promise.resolve(t.full);if(t.near&&e.onNear&&e.onNear(t.near),e.cacheOnly&&t.near)return Promise.resolve(t.near);const s=!e.signal&&!e.cacheOnly;if(s&&Dt.has(a)){const r=Dt.get(a);return e.onNear&&r.nearCbs.push(e.onNear),r.promise}const o=e.onNear&&!t.near?[e.onNear]:[],i=Ro(n,{onStep:e.onStep,signal:e.signal,cacheOnly:e.cacheOnly,onNear:r=>{const f=Nt.get(a)||{};f.near||(f.near=r,Nt.set(a,f),o.forEach(h=>{try{h(r)}catch{}}))}}).then(r=>{const f=Nt.get(a)||{};return r.partial?f.near=f.near||r:f.full=r,Nt.set(a,f),r}).finally(()=>{Dt.get(a)&&Dt.get(a).promise===i&&Dt.delete(a)});return s&&Dt.set(a,{promise:i,nearCbs:o}),i}const Uo=n=>{const e=Nt.get(ca(n));return e&&(e.full||e.near)||null};async function Ns(n,e={}){const a=n.site,t="osm:"+ca(a)+":"+Aa(n);if(ct.has(t)&&!ct.get(t).partial)return ct.get(t);const s=await Fo(a,{...e,onNear:e.onNear?i=>e.onNear(aa({...i},n),i):null}),o=aa({...s},n);return ct.set(t,o),o}const Is=n=>{const e="osm:"+ca(n.site)+":"+Aa(n),a=ct.get(e),t=Uo(n.site);if(a&&(!a.partial||!t||t.partial))return a;if(!t)return null;const s=aa({...t},n);return ct.set(e,s),s};function Os(n,e){let a=tn.get(n);return a||(a=new Map,tn.set(n,a)),a.has(e)||a.set(e,Hn(n,e,300)),a.get(e)}const an={type:"change"},wa={type:"start"},nn={type:"end"},Xt=new Bn,on=new Yn,Lo=Math.cos(70*Zn.DEG2RAD);class Fs extends $n{constructor(e,a){super(),this.object=e,this.domElement=a,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new ee,this.cursor=new ee,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:kt.ROTATE,MIDDLE:kt.DOLLY,RIGHT:kt.PAN},this.touches={ONE:_t.ROTATE,TWO:_t.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return r.phi},this.getAzimuthalAngle=function(){return r.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(u){u.addEventListener("keydown",Xe),this._domElementKeyEvents=u},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",Xe),this._domElementKeyEvents=null},this.saveState=function(){t.target0.copy(t.target),t.position0.copy(t.object.position),t.zoom0=t.object.zoom},this.reset=function(){t.target.copy(t.target0),t.object.position.copy(t.position0),t.object.zoom=t.zoom0,t.object.updateProjectionMatrix(),t.dispatchEvent(an),t.update(),o=s.NONE},this.update=function(){const u=new ee,G=new na().setFromUnitVectors(e.up,new ee(0,1,0)),q=G.clone().invert(),Q=new ee,fe=new na,we=new ee,re=2*Math.PI;return function(Ke=null){const Re=t.object.position;u.copy(Re).sub(t.target),u.applyQuaternion(G),r.setFromVector3(u),t.autoRotate&&o===s.NONE&&D(P(Ke)),t.enableDamping?(r.theta+=f.theta*t.dampingFactor,r.phi+=f.phi*t.dampingFactor):(r.theta+=f.theta,r.phi+=f.phi);let Le=t.minAzimuthAngle,ze=t.maxAzimuthAngle;isFinite(Le)&&isFinite(ze)&&(Le<-Math.PI?Le+=re:Le>Math.PI&&(Le-=re),ze<-Math.PI?ze+=re:ze>Math.PI&&(ze-=re),Le<=ze?r.theta=Math.max(Le,Math.min(ze,r.theta)):r.theta=r.theta>(Le+ze)/2?Math.max(Le,r.theta):Math.min(ze,r.theta)),r.phi=Math.max(t.minPolarAngle,Math.min(t.maxPolarAngle,r.phi)),r.makeSafe(),t.enableDamping===!0?t.target.addScaledVector(d,t.dampingFactor):t.target.add(d),t.target.sub(t.cursor),t.target.clampLength(t.minTargetRadius,t.maxTargetRadius),t.target.add(t.cursor),t.zoomToCursor&&I||t.object.isOrthographicCamera?r.radius=ae(r.radius):r.radius=ae(r.radius*h),u.setFromSpherical(r),u.applyQuaternion(q),Re.copy(t.target).add(u),t.object.lookAt(t.target),t.enableDamping===!0?(f.theta*=1-t.dampingFactor,f.phi*=1-t.dampingFactor,d.multiplyScalar(1-t.dampingFactor)):(f.set(0,0,0),d.set(0,0,0));let xt=!1;if(t.zoomToCursor&&I){let Pt=null;if(t.object.isPerspectiveCamera){const qe=u.length();Pt=ae(qe*h);const mt=qe-Pt;t.object.position.addScaledVector(E,mt),t.object.updateMatrixWorld()}else if(t.object.isOrthographicCamera){const qe=new ee(R.x,R.y,0);qe.unproject(t.object),t.object.zoom=Math.max(t.minZoom,Math.min(t.maxZoom,t.object.zoom/h)),t.object.updateProjectionMatrix(),xt=!0;const mt=new ee(R.x,R.y,0);mt.unproject(t.object),t.object.position.sub(mt).add(qe),t.object.updateMatrixWorld(),Pt=u.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),t.zoomToCursor=!1;Pt!==null&&(this.screenSpacePanning?t.target.set(0,0,-1).transformDirection(t.object.matrix).multiplyScalar(Pt).add(t.object.position):(Xt.origin.copy(t.object.position),Xt.direction.set(0,0,-1).transformDirection(t.object.matrix),Math.abs(t.object.up.dot(Xt.direction))<Lo?e.lookAt(t.target):(on.setFromNormalAndCoplanarPoint(t.object.up,t.target),Xt.intersectPlane(on,t.target))))}else t.object.isOrthographicCamera&&(t.object.zoom=Math.max(t.minZoom,Math.min(t.maxZoom,t.object.zoom/h)),t.object.updateProjectionMatrix(),xt=!0);return h=1,I=!1,xt||Q.distanceToSquared(t.object.position)>i||8*(1-fe.dot(t.object.quaternion))>i||we.distanceToSquared(t.target)>0?(t.dispatchEvent(an),Q.copy(t.object.position),fe.copy(t.object.quaternion),we.copy(t.target),!0):!1}}(),this.dispose=function(){t.domElement.removeEventListener("contextmenu",pt),t.domElement.removeEventListener("pointerdown",Ye),t.domElement.removeEventListener("pointercancel",Fe),t.domElement.removeEventListener("wheel",ot),t.domElement.removeEventListener("pointermove",Ge),t.domElement.removeEventListener("pointerup",Fe),t._domElementKeyEvents!==null&&(t._domElementKeyEvents.removeEventListener("keydown",Xe),t._domElementKeyEvents=null)};const t=this,s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6};let o=s.NONE;const i=1e-6,r=new Va,f=new Va;let h=1;const d=new ee,M=new le,T=new le,m=new le,c=new le,x=new le,C=new le,N=new le,z=new le,L=new le,E=new ee,R=new le;let I=!1;const p=[],y={};function P(u){return u!==null?2*Math.PI/60*t.autoRotateSpeed*u:2*Math.PI/60/60*t.autoRotateSpeed}function w(u){const G=Math.abs(u)/(100*(window.devicePixelRatio|0));return Math.pow(.95,t.zoomSpeed*G)}function D(u){f.theta-=u}function U(u){f.phi-=u}const j=function(){const u=new ee;return function(q,Q){u.setFromMatrixColumn(Q,0),u.multiplyScalar(-q),d.add(u)}}(),$=function(){const u=new ee;return function(q,Q){t.screenSpacePanning===!0?u.setFromMatrixColumn(Q,1):(u.setFromMatrixColumn(Q,0),u.crossVectors(t.object.up,u)),u.multiplyScalar(q),d.add(u)}}(),Z=function(){const u=new ee;return function(q,Q){const fe=t.domElement;if(t.object.isPerspectiveCamera){const we=t.object.position;u.copy(we).sub(t.target);let re=u.length();re*=Math.tan(t.object.fov/2*Math.PI/180),j(2*q*re/fe.clientHeight,t.object.matrix),$(2*Q*re/fe.clientHeight,t.object.matrix)}else t.object.isOrthographicCamera?(j(q*(t.object.right-t.object.left)/t.object.zoom/fe.clientWidth,t.object.matrix),$(Q*(t.object.top-t.object.bottom)/t.object.zoom/fe.clientHeight,t.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),t.enablePan=!1)}}();function ie(u){t.object.isPerspectiveCamera||t.object.isOrthographicCamera?h/=u:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),t.enableZoom=!1)}function ue(u){t.object.isPerspectiveCamera||t.object.isOrthographicCamera?h*=u:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),t.enableZoom=!1)}function Ie(u,G){if(!t.zoomToCursor)return;I=!0;const q=t.domElement.getBoundingClientRect(),Q=u-q.left,fe=G-q.top,we=q.width,re=q.height;R.x=Q/we*2-1,R.y=-(fe/re)*2+1,E.set(R.x,R.y,1).unproject(t.object).sub(t.object.position).normalize()}function ae(u){return Math.max(t.minDistance,Math.min(t.maxDistance,u))}function _e(u){M.set(u.clientX,u.clientY)}function Te(u){Ie(u.clientX,u.clientX),N.set(u.clientX,u.clientY)}function pe(u){c.set(u.clientX,u.clientY)}function We(u){T.set(u.clientX,u.clientY),m.subVectors(T,M).multiplyScalar(t.rotateSpeed);const G=t.domElement;D(2*Math.PI*m.x/G.clientHeight),U(2*Math.PI*m.y/G.clientHeight),M.copy(T),t.update()}function $e(u){z.set(u.clientX,u.clientY),L.subVectors(z,N),L.y>0?ie(w(L.y)):L.y<0&&ue(w(L.y)),N.copy(z),t.update()}function je(u){x.set(u.clientX,u.clientY),C.subVectors(x,c).multiplyScalar(t.panSpeed),Z(C.x,C.y),c.copy(x),t.update()}function tt(u){Ie(u.clientX,u.clientY),u.deltaY<0?ue(w(u.deltaY)):u.deltaY>0&&ie(w(u.deltaY)),t.update()}function De(u){let G=!1;switch(u.code){case t.keys.UP:u.ctrlKey||u.metaKey||u.shiftKey?U(2*Math.PI*t.rotateSpeed/t.domElement.clientHeight):Z(0,t.keyPanSpeed),G=!0;break;case t.keys.BOTTOM:u.ctrlKey||u.metaKey||u.shiftKey?U(-2*Math.PI*t.rotateSpeed/t.domElement.clientHeight):Z(0,-t.keyPanSpeed),G=!0;break;case t.keys.LEFT:u.ctrlKey||u.metaKey||u.shiftKey?D(2*Math.PI*t.rotateSpeed/t.domElement.clientHeight):Z(t.keyPanSpeed,0),G=!0;break;case t.keys.RIGHT:u.ctrlKey||u.metaKey||u.shiftKey?D(-2*Math.PI*t.rotateSpeed/t.domElement.clientHeight):Z(-t.keyPanSpeed,0),G=!0;break}G&&(u.preventDefault(),t.update())}function Ae(u){if(p.length===1)M.set(u.pageX,u.pageY);else{const G=ye(u),q=.5*(u.pageX+G.x),Q=.5*(u.pageY+G.y);M.set(q,Q)}}function Se(u){if(p.length===1)c.set(u.pageX,u.pageY);else{const G=ye(u),q=.5*(u.pageX+G.x),Q=.5*(u.pageY+G.y);c.set(q,Q)}}function oe(u){const G=ye(u),q=u.pageX-G.x,Q=u.pageY-G.y,fe=Math.sqrt(q*q+Q*Q);N.set(0,fe)}function at(u){t.enableZoom&&oe(u),t.enablePan&&Se(u)}function ut(u){t.enableZoom&&oe(u),t.enableRotate&&Ae(u)}function Oe(u){if(p.length==1)T.set(u.pageX,u.pageY);else{const q=ye(u),Q=.5*(u.pageX+q.x),fe=.5*(u.pageY+q.y);T.set(Q,fe)}m.subVectors(T,M).multiplyScalar(t.rotateSpeed);const G=t.domElement;D(2*Math.PI*m.x/G.clientHeight),U(2*Math.PI*m.y/G.clientHeight),M.copy(T)}function nt(u){if(p.length===1)x.set(u.pageX,u.pageY);else{const G=ye(u),q=.5*(u.pageX+G.x),Q=.5*(u.pageY+G.y);x.set(q,Q)}C.subVectors(x,c).multiplyScalar(t.panSpeed),Z(C.x,C.y),c.copy(x)}function Be(u){const G=ye(u),q=u.pageX-G.x,Q=u.pageY-G.y,fe=Math.sqrt(q*q+Q*Q);z.set(0,fe),L.set(0,Math.pow(z.y/N.y,t.zoomSpeed)),ie(L.y),N.copy(z);const we=(u.pageX+G.x)*.5,re=(u.pageY+G.y)*.5;Ie(we,re)}function bt(u){t.enableZoom&&Be(u),t.enablePan&&nt(u)}function ft(u){t.enableZoom&&Be(u),t.enableRotate&&Oe(u)}function Ye(u){t.enabled!==!1&&(p.length===0&&(t.domElement.setPointerCapture(u.pointerId),t.domElement.addEventListener("pointermove",Ge),t.domElement.addEventListener("pointerup",Fe)),Ue(u),u.pointerType==="touch"?ht(u):Ze(u))}function Ge(u){t.enabled!==!1&&(u.pointerType==="touch"?dt(u):He(u))}function Fe(u){me(u),p.length===0&&(t.domElement.releasePointerCapture(u.pointerId),t.domElement.removeEventListener("pointermove",Ge),t.domElement.removeEventListener("pointerup",Fe)),t.dispatchEvent(nn),o=s.NONE}function Ze(u){let G;switch(u.button){case 0:G=t.mouseButtons.LEFT;break;case 1:G=t.mouseButtons.MIDDLE;break;case 2:G=t.mouseButtons.RIGHT;break;default:G=-1}switch(G){case kt.DOLLY:if(t.enableZoom===!1)return;Te(u),o=s.DOLLY;break;case kt.ROTATE:if(u.ctrlKey||u.metaKey||u.shiftKey){if(t.enablePan===!1)return;pe(u),o=s.PAN}else{if(t.enableRotate===!1)return;_e(u),o=s.ROTATE}break;case kt.PAN:if(u.ctrlKey||u.metaKey||u.shiftKey){if(t.enableRotate===!1)return;_e(u),o=s.ROTATE}else{if(t.enablePan===!1)return;pe(u),o=s.PAN}break;default:o=s.NONE}o!==s.NONE&&t.dispatchEvent(wa)}function He(u){switch(o){case s.ROTATE:if(t.enableRotate===!1)return;We(u);break;case s.DOLLY:if(t.enableZoom===!1)return;$e(u);break;case s.PAN:if(t.enablePan===!1)return;je(u);break}}function ot(u){t.enabled===!1||t.enableZoom===!1||o!==s.NONE||(u.preventDefault(),t.dispatchEvent(wa),tt(u),t.dispatchEvent(nn))}function Xe(u){t.enabled===!1||t.enablePan===!1||De(u)}function ht(u){switch(Me(u),p.length){case 1:switch(t.touches.ONE){case _t.ROTATE:if(t.enableRotate===!1)return;Ae(u),o=s.TOUCH_ROTATE;break;case _t.PAN:if(t.enablePan===!1)return;Se(u),o=s.TOUCH_PAN;break;default:o=s.NONE}break;case 2:switch(t.touches.TWO){case _t.DOLLY_PAN:if(t.enableZoom===!1&&t.enablePan===!1)return;at(u),o=s.TOUCH_DOLLY_PAN;break;case _t.DOLLY_ROTATE:if(t.enableZoom===!1&&t.enableRotate===!1)return;ut(u),o=s.TOUCH_DOLLY_ROTATE;break;default:o=s.NONE}break;default:o=s.NONE}o!==s.NONE&&t.dispatchEvent(wa)}function dt(u){switch(Me(u),o){case s.TOUCH_ROTATE:if(t.enableRotate===!1)return;Oe(u),t.update();break;case s.TOUCH_PAN:if(t.enablePan===!1)return;nt(u),t.update();break;case s.TOUCH_DOLLY_PAN:if(t.enableZoom===!1&&t.enablePan===!1)return;bt(u),t.update();break;case s.TOUCH_DOLLY_ROTATE:if(t.enableZoom===!1&&t.enableRotate===!1)return;ft(u),t.update();break;default:o=s.NONE}}function pt(u){t.enabled!==!1&&u.preventDefault()}function Ue(u){p.push(u.pointerId)}function me(u){delete y[u.pointerId];for(let G=0;G<p.length;G++)if(p[G]==u.pointerId){p.splice(G,1);return}}function Me(u){let G=y[u.pointerId];G===void 0&&(G=new le,y[u.pointerId]=G),G.set(u.pageX,u.pageY)}function ye(u){const G=u.pointerId===p[0]?p[1]:p[0];return y[G]}t.domElement.addEventListener("contextmenu",pt),t.domElement.addEventListener("pointerdown",Ye),t.domElement.addEventListener("pointercancel",Fe),t.domElement.addEventListener("wheel",ot,{passive:!1}),this.update()}}function jo(n,e=!1){const a=n[0].index!==null,t=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),o={},i={},r=n[0].morphTargetsRelative,f=new ra;let h=0;for(let d=0;d<n.length;++d){const M=n[d];let T=0;if(a!==(M.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const m in M.attributes){if(!t.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;o[m]===void 0&&(o[m]=[]),o[m].push(M.attributes[m]),T++}if(T!==t.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(r!==M.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const m in M.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;i[m]===void 0&&(i[m]=[]),i[m].push(M.morphAttributes[m])}if(e){let m;if(a)m=M.index.count;else if(M.attributes.position!==void 0)m=M.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;f.addGroup(h,m,d),h+=m}}if(a){let d=0;const M=[];for(let T=0;T<n.length;++T){const m=n[T].index;for(let c=0;c<m.count;++c)M.push(m.getX(c)+d);d+=n[T].attributes.position.count}f.setIndex(M)}for(const d in o){const M=sn(o[d]);if(!M)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;f.setAttribute(d,M)}for(const d in i){const M=i[d][0].length;if(M===0)break;f.morphAttributes=f.morphAttributes||{},f.morphAttributes[d]=[];for(let T=0;T<M;++T){const m=[];for(let x=0;x<i[d].length;++x)m.push(i[d][x][T]);const c=sn(m);if(!c)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;f.morphAttributes[d].push(c)}}return f}function sn(n){let e,a,t,s=-1,o=0;for(let h=0;h<n.length;++h){const d=n[h];if(d.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=d.array.constructor),e!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(a===void 0&&(a=d.itemSize),a!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(t===void 0&&(t=d.normalized),t!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=d.gpuType),s!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;o+=d.array.length}const i=new e(o);let r=0;for(let h=0;h<n.length;++h)i.set(n[h].array,r),r+=n[h].array.length;const f=new bn(i,a,t);return s!==void 0&&(f.gpuType=s),f}const At={none:0,res:1,curtain:2,store:3,punched:4,louvre:5,house:6,ind:7},Go={uGlass:{value:new ve(9413550)},uGlassP:{value:new ve(5206152)},uFilm:{value:new ve(9422784)},uInterior:{value:new ve(15854297)},uLit:{value:new ve(16764810)},uNight:{value:0},uFrame:{value:new ve(4869456)}},Ho=`
uniform vec3 uGlass; uniform vec3 uGlassP; uniform vec3 uFilm; uniform vec3 uInterior; uniform vec3 uLit; uniform float uNight; uniform vec3 uFrame;
float fbox(float x, float a, float b, float w) { return smoothstep(a - w, a + w, x) * (1.0 - smoothstep(b - w, b + w, x)); }
float fh21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
// m: 파사드 좌표(m, x 가로 · y 높이), pat 무늬, fh 층고, sd 건물 난수, fw 화소당 m
// 반환 x 유리, y 불 켜짐, z 슬래브·띠, w 스팬드럴(불투명 유리)
vec4 facadeMask(vec2 m, float pat, float fh, float sd, vec2 fw) {
  if (pat < 0.5) return vec4(0.0);
  float fl = floor(m.y / fh); float y = m.y - fl * fh;
  // 건물 난수로 칸 폭·창 비율·띠창 여부·1층 상가를 바꾼다 (같은 종류라도 건물마다 다르게)
  float v1 = fract(sd * 7.13 + 0.11), v2 = fract(sd * 3.71 + 0.37), v3 = fract(sd * 11.9 + 0.73);
  float pp = pat;
  if (fl < 0.5 && ((pat > 3.5 && pat < 4.5 && v2 < 0.62) || (pat > 0.5 && pat < 1.5 && v2 < 0.22) || (pat > 5.5 && pat < 6.5 && v2 < 0.2))) pp = 3.0;
  float bay = 3.0, g = 0.0, band = 0.0, spd = 0.0, avg = 0.4, bavg = 0.1;
  float wx = fw.x * 0.75 + 0.015, wy = fw.y * 0.75 + 0.015;
  if (pp < 1.5) {            // 공동주택: 발코니 통창 + 세대 경계벽 + 슬래브 띠
    bay = 2.6 + 0.9 * v1; float u = mod(m.x, bay);
    float pier = 1.0 - fbox(mod(m.x + 0.3, bay * (3.0 + floor(v2 * 3.0))), 0.0, 0.6, wx);
    g = fbox(u, 0.12, bay - 0.12, wx) * fbox(y, 0.34 + 0.5 * step(0.55, v3), fh - 0.3, wy) * pier;
    band = 1.0 - fbox(y, 0.24, fh + 1.0, wy); avg = 0.5 + 0.08 * (1.0 - step(0.55, v3)); bavg = 0.08;
  } else if (pp < 2.5) {     // 커튼월: 멀리언(1.2~1.8m), 바닥 쪽 스팬드럴, 일부는 세로 핀
    bay = 1.2 + 0.6 * v1; float u = mod(m.x, bay); float sp = 0.6 + 0.6 * v2;
    float mull = fbox(u, 0.05, bay - 0.05, wx);
    g = mull * fbox(y, sp, fh - 0.1, wy); spd = mull * fbox(y, 0.1, sp, wy);
    band = 1.0 - fbox(y, 0.1, fh + 1.0, wy);
    if (v3 > 0.62) band = max(band, 1.0 - fbox(mod(m.x, bay * 2.0), 0.0, bay * 2.0 - 0.14, wx));
    avg = 0.62; bavg = 0.06;
  } else if (pp < 3.5) {     // 상가 쇼윈도 + 간판 띠
    bay = 3.0 + 1.6 * v3; float u = mod(m.x, bay);
    g = fbox(u, 0.08, bay - 0.08, wx) * fbox(y, 0.15, fh - 1.05, wy);
    band = 1.0 - fbox(y, 0.0, fh - 0.95, wy); avg = 0.6; bavg = 0.2;
  } else if (pp < 4.5) {     // 창 (오피스텔·상업): 낱창 또는 띠창
    if (v3 < 0.3) { bay = 1.5; float u = mod(m.x, bay); g = fbox(u, 0.05, bay - 0.05, wx) * fbox(y, 0.85, fh - 0.5, wy); avg = 0.48; }
    else { bay = 2.0 + 1.2 * v1; float u = mod(m.x, bay), ww = (0.45 + 0.35 * v2) * bay; g = fbox(u, (bay - ww) * 0.5, (bay + ww) * 0.5, wx) * fbox(y, 0.8 + 0.3 * v2, fh - 0.42, wy); avg = 0.28 + 0.12 * v2; }
    band = 1.0 - fbox(y, 0.22, fh + 1.0, wy); bavg = 0.07;
  } else if (pp < 5.5) {     // 루버 (기계실·피난층)
    bay = 1.0; band = fbox(fract(m.y / 0.42), 0.0, 0.45, wy / 0.42); avg = 0.0; bavg = 0.45;
  } else if (pp < 6.5) {     // 저층 주택
    bay = 3.2 + 1.2 * v1; float u = mod(m.x + v2 * 2.0, bay), w0 = 0.7 + 0.5 * v3;
    g = fbox(u, w0, w0 + 1.2 + 0.5 * v2, wx) * fbox(y, 0.95, fh - 0.55, wy); band = 0.0; avg = 0.17; bavg = 0.0;
  } else {                    // 공장·창고: 높은 띠창
    bay = 6.0; float u = mod(m.x, bay);
    g = fbox(u, 0.3, bay - 0.3, wx) * fbox(y, fh - 1.8, fh - 0.7, wy); avg = 0.15; bavg = 0.0;
  }
  float k = clamp(1.6 - max(fw.x / bay, fw.y / fh) * 3.2, 0.0, 1.0);
  float lit = step(0.56, fh21(vec2(floor(m.x / bay), fl) + sd * 17.13));
  return vec4(mix(avg, g, k), mix(0.16, lit, k), mix(bavg, band, k), mix(avg * 0.25, spd, k));
}
`,Vo=`
  float facGlass = 0.0;
  {
    vec4 FM = facadeMask(vFm.xy, vFac.x, vFac.y, vFac.w, fwidth(vFm.xy));
    FM *= vFm.z;
    float st = vFac.z;                         // 상태: 4 필름 · 5 내부 마감 · 6 준공
    vec3 base = diffuseColor.rgb;
    float rnd = fh21(floor(vFm.xy / vec2(2.9, max(vFac.y, 2.5))) + vFac.w * 3.7);
    #ifdef FAC_PROJECT
    // 계획 건물: 유리가 벽보다 어둡고 푸르다 (칸마다 조금씩 다른 반사 · 커튼 친 방은 밝게)
    vec3 glass = uGlassP * (0.78 + 0.4 * rnd);
    glass = mix(glass, uInterior * 0.8, step(0.86, fh21(floor(vFm.xy / vec2(2.9, max(vFac.y, 2.5))) + vFac.w * 9.1)) * 0.5);
    #else
    vec3 glass = uGlass * (0.86 + 0.26 * rnd);
    glass = mix(glass, base * 0.75 + uGlass * 0.25, 0.28);
    #endif
    if (st > 3.5 && st < 4.5) glass = uFilm * (0.9 + 0.15 * rnd);
    if (st > 4.5 && st < 5.5) glass = mix(glass, uInterior, 0.45);
    vec3 wall = mix(base, base * 0.8 + uFrame * 0.08, FM.z);
    vec3 col = mix(wall, glass, clamp(FM.x, 0.0, 1.0));
    col = mix(col, glass * 0.62 + base * 0.12, clamp(FM.w, 0.0, 1.0));
    diffuseColor.rgb = col;
    // 유리: 매끈하고 하늘을 비춘다 (커튼월은 더 강하게). 벽은 무광 도장
    float gl = clamp(FM.x + FM.w * 0.6, 0.0, 1.0);
    float cw = step(1.5, vFac.x) * step(vFac.x, 2.5);
    facGlass = gl;
    roughnessFactor = mix(roughnessFactor, 0.14, gl);
    metalnessFactor = mix(metalnessFactor, mix(0.32, 0.55, cw), gl);
    roughnessFactor = mix(roughnessFactor, 0.6, clamp(FM.z, 0.0, 1.0) * (1.0 - gl));
    float on = uNight * FM.y * FM.x * step(4.5, st);
    totalEmissiveRadiance += uLit * on * 0.34;
  }
`;function Wo(n={},{instanced:e=!0,project:a=!1}={}){const t=new la({roughness:.86,metalness:0,...n});return t.onBeforeCompile=s=>{Object.assign(s.uniforms,Go);const o=e?`attribute vec4 iFac;
varying vec3 vFm;
varying vec4 vFac;
`:`attribute vec3 aFm;
attribute vec4 aFac;
varying vec3 vFm;
varying vec4 vFac;
`,i=e?`
      {
        vec3 sc = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz));
        float face = 0.0, fu = 0.0;
        if (abs(normal.y) > 0.5) { face = 0.0; }
        else if (abs(normal.z) > 0.5) { fu = (normal.z > 0.0 ? position.x + 0.5 : 0.5 - position.x) * sc.x; face = normal.z > 0.0 ? 1.0 : 2.0; }
        else { fu = (normal.x > 0.0 ? 0.5 - position.z : position.z + 0.5) * sc.z; face = normal.x > 0.0 ? 4.0 : 8.0; }
        float has = face > 0.5 ? mod(floor(iFac.z / face), 2.0) : 0.0;
        vFm = vec3(fu, position.y * sc.y, has);
        vFac = vec4(iFac.x, sc.y, iFac.y, iFac.w);
      }
    `:`
      vFm = aFm; vFac = vec4(aFac.x, aFac.y, aFac.z, aFac.w);
    `;s.vertexShader=o+s.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+i),s.fragmentShader=`varying vec3 vFm;
varying vec4 vFac;
`+Ho+s.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+Vo).replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
#if defined( RE_IndirectSpecular )
`+(a?"radiance *= mix(1.0, mix(0.9, 3.2, pow(1.0 - clamp(dot(geometryNormal, geometryViewDir), 0.0, 1.0), 2.0)), facGlass);":"radiance *= mix(1.0, 2.6, facGlass);")+`
#endif`),a&&(s.fragmentShader=`#define FAC_PROJECT
`+s.fragmentShader)},t.extensions={derivatives:!0},t.customProgramCacheKey=()=>"facade-"+(e?"i":"v")+(a?"p":""),t}const et=(n={},e=.9,a=0)=>new la({roughness:e,metalness:a,...n}),Cn={value:0},$o=typeof performance<"u"?performance.now():0;function Us(n){Cn.value=((typeof performance<"u"?performance.now():0)-$o)/1e3}function Bo(n,e=1600,a=768){if(typeof document>"u"||!n.length)return null;const t=a/(2*e),s=c=>(c+e)*t,o=c=>{const x=document.createElement("canvas");x.width=x.height=a;const C=x.getContext("2d",{willReadFrequently:!0});C.fillStyle="#000",C.fillRect(0,0,a,a),C.fillStyle="#fff",c.forEach(L=>{C.beginPath(),[L.outer,...L.holes||[]].forEach(E=>{E.forEach(([R,I],p)=>p?C.lineTo(s(R),s(I)):C.moveTo(s(R),s(I))),C.closePath()}),C.fill("evenodd")});const N=C.getImageData(0,0,a,a).data,z=new Float32Array(a*a);for(let L=0;L<a*a;L++)z[L]=N[L*4]/255;return z},i=o(n);if(!i.some(c=>c>.5))return null;const f=n.some(c=>c.sea)?o(n.filter(c=>c.sea)):null,h=i.map(c=>1-c),d=rn(h,a,Math.max(2,Math.round(10*t))),M=rn(h,a,Math.max(4,Math.round(70*t))),T=new Uint8Array(a*a*4);for(let c=0;c<a*a;c++)T[c*4]=f?Math.min(255,f[c]*d[c]*2.2*255):0,T[c*4+1]=Math.min(255,i[c]*M[c]*2.2*255),T[c*4+2]=i[c]*255,T[c*4+3]=255;const m=new _a(T,a,a,xn);return m.magFilter=Wa,m.minFilter=Wa,m.needsUpdate=!0,{tex:m,H:e}}function rn(n,e,a){let t=Float32Array.from(n),s=new Float32Array(e*e);for(let o=0;o<3;o++){for(let i=0;i<e;i++){let r=0;const f=i*e;for(let h=-a;h<=a;h++)r+=t[f+Math.min(e-1,Math.max(0,h))];for(let h=0;h<e;h++)s[f+h]=r/(2*a+1),r+=t[f+Math.min(e-1,h+a+1)]-t[f+Math.max(0,h-a)]}for(let i=0;i<e;i++){let r=0;for(let f=-a;f<=a;f++)r+=s[Math.min(e-1,Math.max(0,f))*e+i];for(let f=0;f<e;f++)t[f*e+i]=r/(2*a+1),r+=s[Math.min(e-1,f+a+1)*e+i]-s[Math.max(0,f-a)*e+i]}}return t}function kn(n,e={}){const a=e.shore||null,t=e.flow||[.011,.006],s=e.still?.35:1,o=e.world?`(vWW * ${e.world.toFixed(5)})`:"vNormalMapUv";return n.onBeforeCompile=i=>{i.uniforms.uWT=Cn,i.uniforms.uFlow={value:new le(t[0]*s,t[1]*s)},a&&(i.uniforms.uShore={value:a.tex},i.uniforms.uShoreH={value:a.H}),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vWP;
varying vec2 vWW;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWP = position.xz;
{ vec4 ww = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
  ww = instanceMatrix * ww;
#endif
  vWW = ( modelMatrix * ww ).xz; }`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vWP;
varying vec2 vWW;
uniform float uWT;
uniform vec2 uFlow;
${a?`uniform sampler2D uShore;
uniform float uShoreH;`:""}`).replace("#include <color_fragment>",`#include <color_fragment>
float wFoam = 0.0;
${a?`{
  vec2 su = (vWP + uShoreH) / (2.0 * uShoreH);
  float inb = step(0.0, su.x) * step(su.x, 1.0) * step(0.0, su.y) * step(su.y, 1.0);
  vec4 sm = texture2D(uShore, su) * inb;
  diffuseColor.rgb = mix(diffuseColor.rgb * 0.72, diffuseColor.rgb * 1.18 + vec3(0.0, 0.045, 0.035), sm.g);
  float wave = 0.5 + 0.5 * sin(sm.r * 16.0 - uWT * 1.4 + sin(vWP.x * 0.05) * 1.3 + vWP.y * 0.013);
  wFoam = smoothstep(0.25, 0.95, sm.r) * (0.45 + 0.55 * wave) + smoothstep(0.85, 1.0, sm.r) * 0.4;
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.92, 0.95, 0.96), clamp(wFoam, 0.0, 1.0) * 0.8);
}`:""}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.85, clamp(wFoam, 0.0, 1.0));`).replace("vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;",`vec3 mapN = normalize(
  ( texture2D( normalMap, ${o} + uWT * uFlow ).xyz * 2.0 - 1.0 ) +
  ( texture2D( normalMap, ${o} * 1.73 + vec2( 0.37, 0.11 ) - uWT * uFlow.yx * vec2( 0.4, 1.9 ) ).xyz * 2.0 - 1.0 ) * 0.75 +
  ( texture2D( normalMap, ${o} * 0.27 + vec2( 0.61, 0.23 ) + uWT * uFlow * 0.22 ).xyz * 2.0 - 1.0 ) * 0.6 );`)},n.customProgramCacheKey=()=>`water${a?"S":""}${e.world||""}`,n.needsUpdate=!0,n}let Rt=null;function Yo(){if(Rt||typeof document>"u")return Rt;const n=256,e=document.createElement("canvas");e.width=e.height=n;const a=e.getContext("2d"),t=a.createImageData(n,n),s=new Float32Array(n*n),o=[[3,1,.5],[1,4,.35],[-5,2,.22],[7,-3,.15],[2,9,.1],[-11,-6,.06]];for(let i=0;i<n;i++)for(let r=0;r<n;r++){let f=0;o.forEach(([h,d,M],T)=>{f+=M*Math.sin((h*r+d*i)/n*Math.PI*2+T*1.7)}),s[i*n+r]=f}for(let i=0;i<n;i++)for(let r=0;r<n;r++){const f=s[i*n+(r+1)%n]-s[i*n+(r-1+n)%n],h=s[(i+1)%n*n+r]-s[(i-1+n)%n*n+r],d=Math.hypot(f*6,h*6,1),M=(i*n+r)*4;t.data[M]=(-f*6/d*.5+.5)*255,t.data[M+1]=(-h*6/d*.5+.5)*255,t.data[M+2]=(1/d*.5+.5)*255,t.data[M+3]=255}return a.putImageData(t,0,0),Rt=new Da(e),Rt.wrapS=Rt.wrapT=Ot,Rt}function Ls(n=4157318,e={}){const a=new la({color:n,roughness:e.rough??.12,metalness:.05,normalMap:Yo(),normalScale:new le(e.ns??.35,e.ns??.35),transparent:e.opacity!=null,opacity:e.opacity??1,depthWrite:e.opacity==null});return kn(a,{world:e.scale||1/6,still:e.still!==!1,flow:e.flow})}const Zo=`
float nzH(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float nzV(vec2 p) {
  vec2 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f);
  return mix(mix(nzH(i), nzH(i + vec2(1.0, 0.0)), u.x), mix(nzH(i + vec2(0.0, 1.0)), nzH(i + vec2(1.0, 1.0)), u.x), u.y);
}
float nzF(vec2 p) { return nzV(p) * 0.5 + nzV(p * 2.03 + 17.1) * 0.3 + nzV(p * 4.11 + 41.7) * 0.2; }
`;function ba(n,e=.16,a=.05){const t=n.onBeforeCompile,s=t&&n.customProgramCacheKey?n.customProgramCacheKey():"";return n.onBeforeCompile=(o,i)=>{t&&t(o,i),o.uniforms.uGdK={value:e},o.uniforms.uGdH={value:a},o.vertexShader=`varying vec3 vGdW;
`+o.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
 vGdW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),o.fragmentShader=`uniform float uGdK;
uniform float uGdH;
varying vec3 vGdW;
`+Zo+o.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
      {
        vec2 gp = vGdW.xz;
        #if __VERSION__ >= 300
          float aa = clamp(1.6 - length(fwidth(gp)) * 0.9, 0.0, 1.0);
        #else
          float aa = 0.5;
        #endif
        float d = (nzV(gp / 60.0) - 0.5) + (nzV(gp / 13.0 + 7.0) - 0.5) * 0.6 + (nzV(gp / 2.1 + 3.0) - 0.5) * 0.4 * aa;
        diffuseColor.rgb *= 1.0 + uGdK * d;
        diffuseColor.rgb *= mix(vec3(1.0 + uGdH, 1.0, 1.0 - uGdH * 1.3), vec3(1.0 - uGdH * 0.7, 1.0 + uGdH * 0.35, 1.0 - uGdH * 0.2), smoothstep(0.25, 0.75, nzV(gp / 140.0 + 19.0)));
      }`)},n.customProgramCacheKey=()=>s+"|gd"+e+"|"+a,n}const ge=3600;class zt{constructor(){this.pos=[],this.nrm=[],this.col=[],this.idx=[],this.ext={},this.n=0}v(e,a,t,s,o,i,r){return this.pos.push(e,a,t),this.nrm.push(s,o,i),this.col.push(r.r,r.g,r.b),this.n++}a(e,...a){(this.ext[e]||(this.ext[e]=[])).push(...a)}tri(e,a,t){this.idx.push(e,a,t)}geo(e={}){const a=new ra;a.setAttribute("position",new Tt(this.pos,3)),a.setAttribute("normal",new Tt(this.nrm,3)),a.setAttribute("color",new Tt(this.col,3));for(const[t,s]of Object.entries(e))a.setAttribute(t,new Tt(this.ext[t]||[],s));return a.setIndex(this.idx),a.computeBoundingSphere(),a}}const Xo=n=>{const e=new ra;return e.setAttribute("position",new Tt(n,3)),e},ia=n=>(n=Math.max(0,Math.min(1,n)),n*n*(3-2*n));function xa(n){const e=n.length,a=new Float32Array(e),t=new Float32Array(e),s=new Float32Array(e);for(let o=0;o<e;o++){o&&(s[o]=s[o-1]+Math.hypot(n[o][0]-n[o-1][0],n[o][1]-n[o-1][1]));const i=n[Math.max(0,o-1)],r=n[Math.min(e-1,o+1)];let f=r[0]-i[0],h=r[1]-i[1];const d=Math.hypot(f,h)||1;f/=d,h/=d;let M=1;if(o>0&&o<e-1){const T=n[o][0]-n[o-1][0],m=n[o][1]-n[o-1][1],c=Math.hypot(T,m)||1,x=Math.abs(T/c*f+m/c*h);M=Math.min(2,1/Math.max(.5,x))}a[o]=-h*M,t[o]=f*M}return{nx:a,nz:t,s}}function Kt(n,e,a,t,s,o,i,r=null){let f=-1,h=-1;for(let d=0;d<e.length;d++){const[M,T]=e[d],m=M+a.nx[d]*s,c=T+a.nz[d]*s,x=M+a.nx[d]*t,C=T+a.nz[d]*t,N=n.v(m,o(m,c,d),c,0,1,0,i),z=n.v(x,o(x,C,d),C,0,1,0,i);r&&(n.a("aDash",a.s[d],r[0],r[1]),n.a("aDash",a.s[d],r[0],r[1])),d&&(n.tri(f,N,h),n.tri(h,N,z)),f=N,h=z}}function ln(n,e,a,t,s=[0,0,0,0],o=[0,1]){const i=e.map(([f,h],d)=>{const M=n.v(f,a,h,0,1,0,t);return n.a("aDash",s[d],o[0],o[1]),M});(e[1][1]-e[0][1])*(e[2][0]-e[0][0])-(e[1][0]-e[0][0])*(e[2][1]-e[0][1])>=0?(n.tri(i[0],i[1],i[2]),n.tri(i[0],i[2],i[3])):(n.tri(i[0],i[2],i[1]),n.tri(i[0],i[3],i[2]))}function Ko(n={}){const e=new la({vertexColors:!0,roughness:.6,metalness:0,...n});return e.onBeforeCompile=a=>{a.vertexShader=`attribute vec3 aDash;
varying vec3 vDash;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vDash = aDash;`),a.fragmentShader=`varying vec3 vDash;
`+a.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if (vDash.y > 0.0 && fract(vDash.x / vDash.y) > vDash.z) discard;`)},e.customProgramCacheKey=()=>"dash",e}function qo(n){const e=[],t=new Map;n.forEach((o,i)=>{if(!(o.bridge||(o.rank||0)<2))for(let r=1;r<o.pts.length;r++){const f=o.pts[r-1],h=o.pts[r],d=e.length;e.push({a:f,b:h,ri:i,i:r,r:o});const M=Math.floor(Math.min(f[0],h[0])/80),T=Math.floor(Math.max(f[0],h[0])/80),m=Math.floor(Math.min(f[1],h[1])/80),c=Math.floor(Math.max(f[1],h[1])/80);for(let x=M;x<=T;x++)for(let C=m;C<=c;C++){const N=x*100003+C,z=t.get(N);z?z.push(d):t.set(N,[d])}}});const s=new Map;return t.forEach(o=>{for(let i=0;i<o.length;i++)for(let r=i+1;r<o.length;r++){const f=e[o[i]],h=e[o[r]];if(f.ri===h.ri)continue;const d=f.b[0]-f.a[0],M=f.b[1]-f.a[1],T=h.b[0]-h.a[0],m=h.b[1]-h.a[1],c=d*m-M*T;if(Math.abs(c)<1e-6)continue;const x=h.a[0]-f.a[0],C=h.a[1]-f.a[1],N=(x*m-C*T)/c,z=(x*M-C*d)/c;if(N<-.001||N>1.001||z<-.001||z>1.001)continue;const L=f.a[0]+d*N,E=f.a[1]+M*N,R=Math.round(L/4)+":"+Math.round(E/4);let I=s.get(R);I||(I={x:L,z:E,arms:[]},s.set(R,I)),[[f,N],[h,z]].forEach(([p,y])=>{const P=Math.hypot(p.b[0]-p.a[0],p.b[1]-p.a[1])||1,w=(p.b[0]-p.a[0])/P,D=(p.b[1]-p.a[1])/P,U=y<.01&&p.i===1,j=y>.99&&p.i===p.r.pts.length-1,$=(Z,ie)=>{I.arms.some(ue=>ue.dx*Z+ue.dz*ie>.95)||I.arms.push({dx:Z,dz:ie,w:p.r.w,rank:p.r.rank||3,len:60,bridge:!1})};U||$(-w,-D),j||$(w,D)})}}),[...s.values()].filter(o=>o.arms.length>=3)}function qt(n){let e=0,a=0;for(let m=0;m<n.length;m++){const c=n[m],x=n[(m+1)%n.length],C=Math.hypot(x[0]-c[0],x[1]-c[1]);C>e&&(e=C,a=Math.atan2(x[1]-c[1],x[0]-c[0]))}const t=Math.cos(a),s=Math.sin(a),[o,i]=wt(n);let r=1/0,f=-1/0,h=1/0,d=-1/0;n.forEach(([m,c])=>{const x=(m-o)*t+(c-i)*s,C=-(m-o)*s+(c-i)*t;r=Math.min(r,x),f=Math.max(f,x),h=Math.min(h,C),d=Math.max(d,C)});const M=(r+f)/2,T=(h+d)/2;return{x:o+M*t-T*s,z:i+M*s+T*t,w:f-r,d:d-h,a}}const Qo={res:At.res,house:At.house,com:At.punched,tower:At.curtain,ind:At.ind,civic:At.punched},Jo={res:2.9,house:3,com:3.8,tower:4,ind:6,civic:3.9},Ca={res:"wRes",house:"wHouse",com:"wCom",tower:"wTower",ind:"wInd",civic:"wCivic"};function js(n){const e=_n("zelkova");return es(e,n),e}function es(n,e){const a=n.attributes.color,t=n.userData.split,s=n.userData.shade;for(let o=0;o<a.count;o++){const i=o<t?e.trunk:e.crown,r=s?s[o]:1;a.setXYZ(o,i.r*r,i.g*r,i.b*r)}a.needsUpdate=!0}const cn={res:14078147,house:11832694,com:11975100,tower:9346731,ind:12828857,civic:13352870},un={res:[14078147,14998992,13617597,15526111,14273464,13223101,14469044,12170152,15262418,13088934],house:[11832694,10706759,13214334,14933456,9075308,13744284,8346186,12563363],com:[11975100,13222837,10397357,8357258,14210252,11115402,12765132,9407106],tower:[9346731,8097694,10135728,7307146,10991037,6255748,11844800],ind:[12828857,11122886,14079698,10466210,13220256,11908528],civic:[13352870,11565662,14012354,11117980,12888458]},fn=[5199454,4151923,8014394,6122330,9067076,7039851,5917252],ts=new ve,as=new ve;function hn(n,e,a){const t=un[e]||un.com,s=ts.setHex(cn[e]||cn.com),o=as.setHex(t[Math.floor(a()*t.length)%t.length]),i=.95+a()*.08,r=n[Ca[e]||"wCom"];return new ve(Math.min(1,r.r*o.r/s.r*i),Math.min(1,r.g*o.g/s.g*i),Math.min(1,r.b*o.b/s.b*i))}function ns(n,e,a,t,s,o){const i=e.w/2+s,r=e.d/2+s,f=Math.cos(e.a),h=Math.sin(e.a),d=(T,m,c)=>[e.x+T*f-c*h,a+m,e.z+T*h+c*f];let M;if(e.w>=e.d){const T=Math.max(0,e.w/2-e.d/2),m=d(-i,0,-r),c=d(i,0,-r),x=d(i,0,r),C=d(-i,0,r),N=d(-T,t,0),z=d(T,t,0);M=[[C,x,z,N],[c,m,N,z],[m,C,N],[x,c,z]]}else{const T=Math.max(0,e.d/2-e.w/2),m=d(-i,0,-r),c=d(i,0,-r),x=d(i,0,r),C=d(-i,0,r),N=d(0,t,-T),z=d(0,t,T);M=[[m,C,z,N],[x,c,N,z],[c,m,N],[C,x,z]]}M.forEach(T=>{const[m,c,x]=T,C=c[0]-m[0],N=c[1]-m[1],z=c[2]-m[2],L=x[0]-m[0],E=x[1]-m[1],R=x[2]-m[2];let I=N*R-z*E,p=z*L-C*R,y=C*E-N*L;const P=Math.hypot(I,p,y)||1;I/=P,p/=P,y/=P;const w=p<0;w&&(I=-I,p=-p,y=-y);const D=T.map(j=>n.v(j[0],j[1],j[2],I,p,y,o)),U=(j,$,Z)=>w?n.tri(D[j],D[Z],D[$]):n.tri(D[j],D[$],D[Z]);U(0,1,2),T.length===4&&U(0,2,3)})}const ka={zelkova:{tint:[1,1,1],bark:[1,1,1]},plane:{tint:[1.08,1.07,.92],bark:[1.35,1.3,1.15]},ginkgo:{tint:[1.24,1.2,.74],bark:[.92,.86,.84]},cherry:{tint:[.93,.97,.9],bark:[.72,.6,.6]},pine:{tint:[.7,.84,.86],bark:[1.4,.82,.66]},conifer:{tint:[.9,1.08,.82],bark:[1.05,.8,.7]},shrub:{tint:[.84,1.04,.78],bark:[1,1,1]}};function ce(n,e,a,t,s=1,o=1,i=1,r=1,f=0){const h=new Xn(n,r),d=h.attributes.position;for(let M=0;M<d.count;M++){const T=d.getX(M),m=d.getY(M),c=d.getZ(M),x=1+.11*Math.sin(T*23.1+f*3.7)*Math.cos(m*19.7-f)+.06*Math.sin(c*31.3+f*1.3);d.setXYZ(M,T*x*s+e,m*x*o+a,c*x*i+t)}return h}function xe(n,e,a,t,s,o,i,r,f=6){const h=Math.hypot(t-n,s-e,o-a),d=new Ht(r,i,h,f,1,!0);d.translate(0,h/2,0);const M=new na().setFromUnitVectors(new ee(0,1,0),new ee(t-n,s-e,o-a).normalize());return d.applyQuaternion(M),d.translate(n,e,a),d}function _n(n,e=1){const a=[],t=[],s=(E,R,I,p,y=1,P=0)=>{for(let w=0;w<E;w++){const D=P+w/E*Math.PI*2;t.push(ce(p,Math.cos(D)*R,I+.03*Math.sin(w*2.3),Math.sin(D)*R,1,y,1,e?1:0,w+E))}};if(n==="zelkova")a.push(xe(0,0,0,0,.3,0,.05,.04),xe(0,.28,0,.12,.55,.05,.035,.02),xe(0,.28,0,-.1,.56,-.07,.033,.02),xe(0,.28,0,.02,.6,-.1,.03,.02)),t.push(ce(.34,0,.7,0,1.3,.72,1.3,1,1),ce(.2,.06,.88,-.03,1,.9,1,0,2)),s(4,.3,.6,.22,.85,.4);else if(n==="plane")a.push(xe(0,0,0,.02,.4,0,.055,.04),xe(.02,.38,0,.12,.62,.06,.03,.02),xe(.02,.38,0,-.1,.6,-.05,.03,.02)),t.push(ce(.36,0,.68,0,1.1,.95,1.1,1,3),ce(.22,0,.9,0,1,.8,1,0,4)),s(3,.27,.56,.21,.9,1.1);else if(n==="ginkgo")a.push(xe(0,0,0,0,.62,0,.04,.022)),t.push(ce(.19,0,.4,0,1,1.1,1,1,5),ce(.18,.02,.57,.01,.95,1.1,.95,1,6),ce(.15,-.01,.73,0,.9,1.15,.9,0,7),ce(.1,0,.88,0,.9,1.2,.9,0,8),ce(.11,.1,.5,-.06,1,1,1,0,9),ce(.1,-.09,.62,.07,1,1,1,0,10));else if(n==="cherry")a.push(xe(0,0,0,.03,.26,0,.055,.045),xe(.03,.25,0,.22,.48,.08,.035,.02),xe(.03,.25,0,-.2,.47,-.06,.035,.02),xe(.03,.25,0,0,.5,-.2,.03,.02)),t.push(ce(.4,0,.6,0,1.4,.5,1.4,1,11),ce(.24,.05,.74,.02,1.2,.6,1.2,0,12)),s(5,.4,.52,.2,.7,.3);else if(n==="pine")a.push(xe(0,0,0,.06,.32,.02,.045,.036),xe(.06,.32,.02,-.02,.62,-.02,.036,.026),xe(-.02,.62,-.02,.05,.84,.03,.026,.015),xe(.06,.4,.02,.22,.58,-.1,.02,.01),xe(-.01,.58,-.02,-.2,.7,.08,.018,.01)),t.push(ce(.21,.07,.86,.02,1.3,.45,1.2,1,13),ce(.19,-.18,.72,.09,1.25,.42,1.15,1,14),ce(.18,.24,.62,-.11,1.2,.42,1.2,0,15),ce(.15,.02,.98,-.03,1.2,.45,1.1,0,16),ce(.13,-.04,.58,-.18,1.2,.4,1.1,0,17));else if(n==="conifer"){a.push(xe(0,0,0,0,.3,0,.035,.03));const E=new oo(.17,.86,8,4);E.translate(0,.57,0);const R=E.attributes.position;for(let I=0;I<R.count;I++){const p=R.getY(I),y=1+.12*Math.sin(p*60+R.getX(I)*20)*(p<.98?1:0);R.setXYZ(I,R.getX(I)*y,p,R.getZ(I)*y)}t.push(E)}else t.push(ce(.42,0,.36,0,1.25,.82,1.15,1,18),ce(.3,.32,.28,.12,1,.8,1,0,19),ce(.28,-.3,.27,-.1,1,.8,1,0,20));const o=[...a,...t].map(E=>(E.attributes.uv&&E.deleteAttribute("uv"),E.index?E.toNonIndexed():E)),i=jo(o);o.forEach(E=>E.dispose());const r=a.reduce((E,R)=>E+(R.index?R.index.count:R.attributes.position.count),0);i.computeBoundingBox();const f=i.boundingBox,h=f.max.y||1;i.scale(1/h,1/h,1/h);const d=i.attributes.position.count,M=new Float32Array(d);let T=1/0;for(let E=r;E<d;E++)T=Math.min(T,i.attributes.position.getY(E));const m=i.attributes.position,c=i.attributes.normal;let x=0,C=0,N=0;for(let E=r;E<d;E++)x+=m.getX(E),C+=m.getY(E),N+=m.getZ(E);const z=Math.max(1,d-r);x/=z,C/=z,N/=z;const L=n==="conifer";(!c||L)&&i.computeVertexNormals();for(let E=0;E<d;E++){if(E<r){M[E]=1;continue}const R=m.getX(E),I=m.getY(E),p=m.getZ(E);let y=i.attributes.normal.getX(E),P=i.attributes.normal.getY(E),w=i.attributes.normal.getZ(E);if(!L){const j=R-x,$=I-C,Z=p-N,ie=Math.hypot(j,$,Z)||1;y=.6*y+.4*j/ie,P=.6*P+.4*$/ie+.12,w=.6*w+.4*Z/ie;const ue=Math.hypot(y,P,w)||1;y/=ue,P/=ue,w/=ue,i.attributes.normal.setXYZ(E,y,P,w)}const D=Math.min(1,Math.max(0,(I-T)/Math.max(.1,1-T))),U=Math.sin(R*9.1+1.3)*Math.sin(p*8.3+.7)+.6*Math.sin(I*13.7+R*5.1);M[E]=(.66+.42*D)*(.86+.14*Math.min(1,Math.max(0,P+.75)))*(1+.07*U)}if(r>0&&!L){const E=new ee,R=new ee,I=new ee,p=new ee,y=new ee;for(let P=0;P+2<r;P+=3){E.fromBufferAttribute(m,P),R.fromBufferAttribute(m,P+1),I.fromBufferAttribute(m,P+2),y.subVectors(I,R),p.subVectors(E,R),y.cross(p).normalize();for(let w=0;w<3;w++)i.attributes.normal.setXYZ(P+w,y.x,y.y,y.z)}}return i.attributes.normal.needsUpdate=!0,i.setAttribute("color",new bn(new Float32Array(d*3),3)),i.userData.split=r,i.userData.shade=M,i.userData.sp=n,i}function dn(n,e=1){const a={};return Object.keys(ka).forEach(t=>{a[t]=_n(t,e),Dn(a[t],n)}),a}function Dn(n,e){const a=n.attributes.color,t=n.userData.split,s=n.userData.shade,o=ka[n.userData.sp]||ka.zelkova;for(let i=0;i<a.count;i++){const r=i<t?e.trunk:e.crown,f=i<t?o.bark:o.tint,h=s?s[i]:1;a.setXYZ(i,r.r*f[0]*h,r.g*f[1]*h,r.b*f[2]*h)}a.needsUpdate=!0}const os=[["ginkgo",.36,8,11],["zelkova",.28,8,12],["cherry",.18,6,8],["plane",.18,9,13]],ss=[["zelkova",.22,7,12],["cherry",.14,5,8],["pine",.2,6,11],["conifer",.1,10,18],["plane",.08,9,14],["ginkgo",.06,8,12],["shrub",.2,1.2,2.2]],is=[["pine",.46,8,14],["zelkova",.26,8,14],["conifer",.12,12,20],["cherry",.06,6,9],["shrub",.1,1.5,2.6]];function pn(n,e){let a=e*n.reduce((t,s)=>t+s[1],0);for(const t of n)if(a-=t[1],a<=0)return t;return n[n.length-1]}function rs(n=256){const e=document.createElement("canvas");e.width=e.height=n;const a=e.getContext("2d"),t=a.createImageData(n,n),s=new Float32Array(n*n),o=[[3,1,.5],[1,4,.35],[-5,2,.22],[7,-3,.15],[2,9,.1],[-11,-6,.06]];for(let r=0;r<n;r++)for(let f=0;f<n;f++){let h=0;o.forEach(([d,M,T],m)=>{h+=T*Math.sin((d*f+M*r)/n*Math.PI*2+m*1.7)}),s[r*n+f]=h}for(let r=0;r<n;r++)for(let f=0;f<n;f++){const h=s[r*n+(f+1)%n]-s[r*n+(f-1+n)%n],d=s[(r+1)%n*n+f]-s[(r-1+n)%n*n+f],M=Math.hypot(h*6,d*6,1),T=(r*n+f)*4;t.data[T]=(-h*6/M*.5+.5)*255,t.data[T+1]=(-d*6/M*.5+.5)*255,t.data[T+2]=(1/M*.5+.5)*255,t.data[T+3]=255}a.putImageData(t,0,0);const i=new Da(e);return i.wrapS=i.wrapT=Ot,i.repeat.set(1/46,1/46),i}function ls(n,e=96){const a=document.createElement("canvas");a.width=a.height=e;const t=a.getContext("2d"),s=It(7);for(let o=0;o<e*e*.18;o++){const i=s()<.5;t.fillStyle=i?"rgba(0,0,0,0.10)":"rgba(255,255,255,0.10)",t.fillRect(Math.floor(s()*e),Math.floor(s()*e),1+(s()<.3?1:0),1)}return n.createPattern(a,"repeat")}function Ma(n){const e=(a,t)=>{let s=Math.imul(a,374761393)+Math.imul(t,668265263)+Math.imul(n,1442695041);return s=Math.imul(s^s>>>13,1274126177),((s^s>>>16)>>>0)/4294967295};return(a,t)=>{const s=Math.floor(a),o=Math.floor(t),i=a-s,r=t-o,f=i*i*(3-2*i),h=r*r*(3-2*r),d=e(s,o),M=e(s+1,o),T=e(s,o+1),m=e(s+1,o+1);return d+(M-d)*f+(T-d)*h+(d-M-T+m)*f*h}}function cs(n,e,a,t=!1){if(t||typeof document>"u"||!a||!a.SITE)return n;const s=a.SITE,o=Ma(17),i=Ma(29),r=Ma(43),f=192,h=f/(2*ge),d=document.createElement("canvas");d.width=d.height=f;const M=d.getContext("2d",{willReadFrequently:!0});M.fillStyle="#000",M.fillRect(0,0,f,f),M.filter="blur(3px)",M.fillStyle="#fff",M.strokeStyle="#fff",M.lineCap="round",(e.water||[]).forEach(x=>{M.beginPath(),x.outer.forEach(([C,N],z)=>z?M.lineTo((C+ge)*h,(N+ge)*h):M.moveTo((C+ge)*h,(N+ge)*h)),M.closePath(),M.fill(),M.lineWidth=4,M.stroke()}),(e.streams||[]).forEach(x=>{M.beginPath(),x.pts.forEach(([C,N],z)=>z?M.lineTo((C+ge)*h,(N+ge)*h):M.moveTo((C+ge)*h,(N+ge)*h)),M.lineWidth=5,M.stroke()});let T=null;try{T=M.getImageData(0,0,f,f).data}catch{T=null}const m=(x,C)=>{if(!T)return 0;const N=mn((x+ge)*h-.5,f-1.001),z=mn((C+ge)*h-.5,f-1.001),L=Math.floor(N),E=Math.floor(z),R=N-L,I=z-E,p=(y,P)=>T[(P*f+y)*4]/255;return(p(L,E)*(1-R)+p(L+1,E)*R)*(1-I)+(p(L,E+1)*(1-R)+p(L+1,E+1)*R)*I},c=(x,C)=>{const N=n(x,C),[z,L]=a.toSite(x,C),E=Math.max(0,z-s.u1,s.u0-z),R=Math.max(0,L-s.v1,s.v0-L),I=Math.hypot(E,R);if(I<25)return N;const p=ia((ge-120-Math.max(Math.abs(x),Math.abs(C)))/500),y=ia((I-25)/280)*p*(1-Math.min(1,m(x,C)*1.6));if(y<=0)return N;const P=6.5*(o(x/640,C/640)-.42)+2.6*(i(x/230+3.1,C/230-7.7)-.5)+.9*(r(x/110,C/110)-.5);return N+P*y*(1+Math.min(1,I/1500)*.6)};return c.rolling=!0,c}const mn=(n,e)=>Math.max(0,Math.min(e,n));function Gs(n,e,a,t={}){const s=!!t.lite,o=new $a;o.name="context";const i=e.SITE,r=cs(Vn(n.peaks,e),n,e,t.flat);n.roads.forEach(l=>{const v=Ta[l.kind]||Ta.residential;l.rank==null&&(l.rank=v.rank),l.lanes||(l.lanes=v.lanes),l.sw==null&&(l.sw=v.sw)});const f=(l,v,g=0)=>{const[S,A]=e.toSite(l,v);return S>i.u0-g&&S<i.u1+g&&A>i.v0-g&&A<i.v1+g},h=Math.max(i.u1-i.u0,i.v1-i.v0)/2,d=(s?900:1700)+h,M=(s?650:1250)+h,T=(s?1100:1900)+h,m=(s?900:1600)+h,c={},x=[],C=[],N=l=>(l.geometry&&x.push(l.geometry),l);n.water.map(l=>l.outer);const z=(l,v)=>n.water.some(g=>lt(l,v,g.outer)&&!g.holes.some(S=>lt(l,v,S))),L=new Map,E=50,R=n.buildings.map((l,v)=>{let g=1/0,S=-1/0,A=1/0,b=-1/0;l.ring.forEach(([_,k])=>{g=Math.min(g,_),S=Math.max(S,_),A=Math.min(A,k),b=Math.max(b,k)});for(let _=Math.floor(g/E);_<=Math.floor(S/E);_++)for(let k=Math.floor(A/E);k<=Math.floor(b/E);k++){const O=_*100003+k,H=L.get(O);H?H.push(v):L.set(O,[v])}return[g,S,A,b]}),I=(l,v,g=1.5)=>{const S=L.get(Math.floor(l/E)*100003+Math.floor(v/E));if(!S)return!1;for(const A of S){const b=R[A];if(!(l<b[0]-g||l>b[1]+g||v<b[2]-g||v>b[3]+g)&&lt(l,v,n.buildings[A].ring))return!0}return!1},p=t.maxTex||4096,y=Math.min(s?2048:4096,p),P=document.createElement("canvas");P.width=P.height=y;const w=P.getContext("2d"),D=y/(2*ge),U=l=>(l+ge)*D,j=new Da(P);j.colorSpace=Mn,j.anisotropy=t.aniso||4,C.push(j);const $=l=>"#"+l.getHexString();function Z(l){w.fillStyle=$(l.ground),w.fillRect(0,0,y,y);const v=b=>{w.beginPath(),b.forEach(_=>{_.forEach(([k,O],H)=>H?w.lineTo(U(k),U(O)):w.moveTo(U(k),U(O))),w.closePath()})},g={park:l.park,garden:l.park,forest:l.forest,grass:l.grass,golf:l.grass,pitch:l.pitch},S=ls(w);[...n.green].sort((b,_)=>_.outer.length-b.outer.length).forEach(b=>{v([b.outer,...b.holes||[]]),w.fillStyle=$(g[b.kind]||l.grass),w.fill("evenodd"),w.fillStyle=S,w.fill("evenodd")}),n.water.forEach(b=>{v([b.outer,...b.holes||[]]),w.fillStyle=$(l.water),w.fill("evenodd"),w.lineWidth=Math.max(1.5,7*D),w.strokeStyle=$(l.bank),w.stroke()}),w.lineCap="round",w.lineJoin="round",n.streams.forEach(b=>{w.beginPath(),b.pts.forEach(([_,k],O)=>O?w.lineTo(U(_),U(k)):w.moveTo(U(_),U(k))),w.strokeStyle=$(l.park),w.lineWidth=Math.max(2,(b.w+14)*D),w.stroke(),w.strokeStyle=$(l.water),w.lineWidth=Math.max(1.2,b.w*D),w.stroke()});const A=[[i.u0,i.v0],[i.u1,i.v0],[i.u1,i.v1],[i.u0,i.v1]].map(([b,_])=>e.toWorld(b,_));v([A]),w.fillStyle=$(l.site),w.fill(),j.needsUpdate=!0}Z(a);const ie=n.peaks.length>0||!!r.rolling,ue=new Kn(2*ge,2*ge,ie?s?120:200:1,ie?s?120:200:1);if(ue.rotateX(-Math.PI/2),ie){const l=ue.attributes.position;for(let v=0;v<l.count;v++)l.setY(v,r(l.getX(v),l.getZ(v)));ue.computeVertexNormals()}c.ground=ba(et({map:j},1),.2,.05);const Ie=N(new ke(ue,c.ground));Ie.receiveShadow=!0,Ie.name="ground",o.add(Ie),c.outer=et({color:a.ground.clone()},1);const ae=new qn(ge*.999,4e4,8,1);ae.rotateX(-Math.PI/2),ae.rotateY(Math.PI/8);const _e=N(new ke(ae,c.outer));_e.position.y=-.05,_e.receiveShadow=!0,o.add(_e);let Te=null;if(n.water.length){const l=n.water.map(A=>{const b=new Qn(A.outer.map(([_,k])=>new le(_,-k)));return(A.holes||[]).forEach(_=>b.holes.push(new Jn(_.map(([k,O])=>new le(k,-O))))),b}),v=new eo(l);v.rotateX(-Math.PI/2);const g=rs();C.push(g),c.water=et({color:a.water.clone(),normalMap:g,normalScale:new le(.22,.22)},.1,.02);const S=Bo(n.water,s?1200:1600,s?512:768);S&&C.push(S.tex),kn(c.water,{shore:S,flow:n.water.some(A=>A.sea)?[.014,.008]:[.009,.005]}),Te=N(new ke(v,c.water)),Te.position.y=.12,Te.receiveShadow=!0,Te.name="water",o.add(Te)}const pe={contour:[],shore:[],rail:[],railing:[]};n.peaks.forEach(l=>{for(let v=20;v<l.h;v+=20){const g=l.r*Math.sqrt(-Math.log(v/l.h)),S=Math.max(48,Math.round(g/18));let A=null;for(let b=0;b<=S;b++){const _=b/S*Math.PI*2,k=l.x+Math.cos(_)*g,O=l.z+Math.sin(_)*g,H=r(k,O),W=Math.abs(H-v)<6&&Math.abs(k)<ge&&Math.abs(O)<ge;A&&W&&pe.contour.push(A[0],A[1]+.6,A[2],k,H+.6,O),A=W?[k,H,O]:null}}}),n.water.forEach(l=>[l.outer,...l.holes||[]].forEach(v=>{for(let g=0;g<v.length;g++){const S=v[g],A=v[(g+1)%v.length];Math.hypot(S[0],S[1])>3200||pe.shore.push(S[0],.35,S[1],A[0],.35,A[1])}}));const We=(n.crossings&&n.crossings.length?n.crossings:qo(n.roads)).filter(l=>!f(l.x,l.z,6)),$e=new Map,je=60;We.forEach(l=>{l.trim=Math.max(...l.arms.map(S=>S.w/2))+1.5;const v=Math.floor(l.x/je)*100003+Math.floor(l.z/je),g=$e.get(v);g?g.push(l):$e.set(v,[l])});const tt=(l,v,g=0)=>{const S=Math.floor(l/je),A=Math.floor(v/je);for(let b=-1;b<=1;b++)for(let _=-1;_<=1;_++){const k=$e.get((S+b)*100003+A+_);if(k){for(const O of k)if(Math.hypot(l-O.x,v-O.z)<O.trim+g)return O}}return null},De=new zt,Ae=new zt,Se=new zt,oe=new zt,at=[],ut=[],Oe=n.roads.filter(l=>l.bridge).map(l=>({r:l,kind:"road"})).concat(n.rails.filter(l=>l.bridge).map(l=>({r:l,kind:"rail"})));{const l=b=>Math.round(b[0])+":"+Math.round(b[1]),v=new Map;Oe.forEach((b,_)=>{[b.r.pts[0],b.r.pts[b.r.pts.length-1]].forEach(k=>{const O=l(k),H=v.get(O);H?H.push(_):v.set(O,[_])})});const g=Oe.map((b,_)=>_),S=b=>g[b]===b?b:g[b]=S(g[b]);v.forEach(b=>{for(let _=1;_<b.length;_++)g[S(b[_])]=S(b[0])});const A=new Map;Oe.forEach((b,_)=>{const k=S(_);A.has(k)||A.set(k,{wet:!1,free:[]});const O=A.get(k);b.chain=O,O.wet||(O.wet=b.r.pts.some((H,W)=>W%3===1&&z(H[0],H[1]))||z(...b.r.pts[Math.floor(b.r.pts.length/2)]))}),v.forEach((b,_)=>{if(b.length===1){const k=Oe[b[0]],[O,H]=_.split(":").map(Number);k.chain.free.push([O,H])}}),A.forEach(b=>{b.H=b.wet?13:7,b.ramp=b.wet?90:55})}const nt=l=>(v,g)=>{const S=l.chain;let A=1/0;return S.free.forEach(([b,_])=>{A=Math.min(A,Math.hypot(v-b,g-_))}),S.free.length||(A=S.ramp),r(v,g)*(1-ia(A/S.ramp))+S.H*ia(A/S.ramp)},Be={white:a.mark,yellow:a.markY};function bt(l,v,g,S,A){const b=l.w,_=Math.max(1,l.lanes||1),k=b/_,O=(V,X,B)=>S(V,X,B)+.06,H=[],W=!l.oneway;if(l.rank>=2&&b>=5.5){if(W){l.rank>=5?H.push([-.2,.15,"yellow",null],[.2,.15,"yellow",null]):b>=6.5&&H.push([0,.15,"yellow",null]);const V=Math.floor(_/2);for(let X=1;X<V;X++)H.push([X*k,.15,"white",[8,.375]],[-X*k,.15,"white",[8,.375]])}else for(let V=1;V<_;V++)H.push([-b/2+V*k,.15,"white",[8,.375]]);l.rank>=6&&H.push([b/2-.4,.15,"white",null],[-b/2+.4,.15,"white",null])}if(!H.length)return;const K=[];let Y=[];v.forEach((V,X)=>{!A&&tt(V[0],V[1],1)?(Y.length>1&&K.push(Y),Y=[]):Y.push(X)}),Y.length>1&&K.push(Y),K.forEach(V=>{const X=V.map(te=>v[te]),B={nx:V.map(te=>g.nx[te]),nz:V.map(te=>g.nz[te]),s:V.map(te=>g.s[te])};H.forEach(([te,Ne,Qe,Pe])=>Kt(Se,X,B,te-Ne/2,te+Ne/2,(be,se,gt)=>O(be,se,V[gt]),Be[Qe],Pe||[0,1]))})}n.roads.forEach((l,v)=>{if(l.pts.length<2)return;const g=l.rank||3,S=l.sw||0,A=pn(os,Mt("st"+(l.id||v)+":"+(l.name||""))%1e3/1e3),b=l.bridge?Oe.find(B=>B.r===l):null,_=l.pts.some(B=>Math.hypot(B[0],B[1])<d),k=ie||b?fa(l.pts,20):l.pts,O=xa(k),H=_?fa(l.pts,6):null,W=H?xa(H):null,K=b?nt(b):(B,te)=>r(B,te),Y=(B,te)=>K(B,te)+.12+g*.002,V=(B,te)=>K(B,te)+.2+g*.003,X=l.w/2;if(S>0&&Kt(De,k,O,-X-S,X+S,Y,a.walk),Kt(Ae,k,O,-X,X,V,a.asphalt),_&&bt(l,H,W,V,!!b),b&&ft(k,O,X+S+.3,K,l.w),!b&&g>=3&&g<=7&&S>=1.5&&_)for(let B=0;B<H.length;B++){if(B%2)continue;const[te,Ne]=H[B];Math.hypot(te,Ne)>M||[1,-1].forEach(Qe=>{const Pe=Qe*(X+S*.62),be=te+W.nx[B]*Pe,se=Ne+W.nz[B]*Pe;tt(be,se,7)||f(be,se,2)||I(be,se,.8)||z(be,se)||ut.push([be,r(be,se)+.12,se,A[2]+Mt(B+":"+Qe+":"+Math.round(te))%100/100*(A[3]-A[2]),A[0]])})}}),n.rails.forEach(l=>{if(l.pts.length<2)return;const v=l.bridge?Oe.find(_=>_.r===l):null,g=fa(l.pts,v||ie?14:60),S=xa(g),A=v?nt(v):(_,k)=>r(_,k),b=(l.w||3.6)/2;Kt(De,g,S,-b,b,(_,k)=>A(_,k)+.15,a.ballast);for(let _=1;_<g.length;_++)[-.72,.72].forEach(k=>{const O=[g[_-1][0]+S.nx[_-1]*k,g[_-1][1]+S.nz[_-1]*k],H=[g[_][0]+S.nx[_]*k,g[_][1]+S.nz[_]*k];pe.rail.push(O[0],A(O[0],O[1])+.45,O[1],H[0],A(H[0],H[1])+.45,H[1])});v&&ft(g,S,b+.8,A,b*2)});function ft(l,v,g,S,A){const _=a.bridge;for(const W of[1,-1]){let K=-1,Y=-1;for(let V=0;V<l.length;V++){const X=l[V][0]+v.nx[V]*g*W,B=l[V][1]+v.nz[V]*g*W,te=S(l[V][0],l[V][1]),Ne=v.nx[V]*W,Qe=v.nz[V]*W,Pe=Math.hypot(Ne,Qe)||1,be=oe.v(X,te+.45,B,Ne/Pe,0,Qe/Pe,_),se=oe.v(X,te-1.9,B,Ne/Pe,0,Qe/Pe,_);if(V&&(W>0?(oe.tri(K,Y,be),oe.tri(Y,se,be)):(oe.tri(K,be,Y),oe.tri(Y,be,se))),K=be,Y=se,V){const gt=l[V-1][0]+v.nx[V-1]*g*W,F=l[V-1][1]+v.nz[V-1]*g*W;pe.railing.push(gt,S(l[V-1][0],l[V-1][1])+1.3,F,X,te+1.3,B)}}}let k=-1,O=-1;for(let W=0;W<l.length;W++){const K=S(l[W][0],l[W][1])-1.9,Y=oe.v(l[W][0]+v.nx[W]*g,K,l[W][1]+v.nz[W]*g,0,-1,0,_),V=oe.v(l[W][0]-v.nx[W]*g,K,l[W][1]-v.nz[W]*g,0,-1,0,_);W&&(oe.tri(k,O,Y),oe.tri(O,V,Y)),k=Y,O=V}let H=25;for(let W=1;W<l.length;W++){if(v.s[W]<H)continue;H=v.s[W]+50;const[K,Y]=l[W],V=S(K,Y)-1.9,X=r(K,Y);V-X<3||at.push([K,X-1,Y,V-X+1,Math.max(4,A*.62),Math.atan2(v.nz[W],v.nx[W])])}}We.forEach(l=>{if(Math.hypot(l.x,l.z)>d)return;const v=r(l.x,l.z)+.29;l.arms.forEach(g=>{if(g.rank<3||g.rank>7||g.len<10||g.w<5.5)return;const S=l.trim+.6,A=S+4,b=-g.dz,_=g.dx,k=g.w/2,O=[[S,-k],[A,-k],[A,k],[S,k]].map(([X,B])=>[l.x+g.dx*X+b*B,l.z+g.dz*X+_*B]);ln(Se,O,v,Be.white,[-k,-k,k,k],[.9,.5]);const H=g.dz,W=-g.dx,K=A+1.2,Y=K+.45,V=[[K,0],[Y,0],[Y,k-.3],[K,k-.3]].map(([X,B])=>[l.x+g.dx*X+H*B,l.z+g.dz*X+W*B]);ln(Se,V,v,Be.white)})}),c.walk=ba(et({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2},.95),.08,.015),c.asph=ba(et({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-5},.88),.12,.01),c.mark=Ko({polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-9}),c.deck=et({vertexColors:!0},.85);const Ye=N(new ke(De.geo(),c.walk));Ye.receiveShadow=!0,o.add(Ye);const Ge=N(new ke(Ae.geo(),c.asph));Ge.receiveShadow=!0,o.add(Ge);const Fe=N(new ke(Se.geo({aDash:3}),c.mark));Fe.receiveShadow=!0,o.add(Fe);const Ze=N(new ke(oe.geo(),c.deck));Ze.castShadow=!0,Ze.receiveShadow=!0,o.add(Ze);const He=new to(1,1,1);He.translate(0,.5,0),x.push(He);const ot=new Vt,Xe=new na,ht=new ee,dt=new ee,pt=new ee(0,1,0),Ue=(l,v,g,S,A,b,_,k,O)=>{Xe.setFromAxisAngle(pt,-O),ht.set(b,_,k),dt.set(g,S,A),ot.compose(dt,Xe,ht),l.setMatrixAt(v,ot)};if(c.pier=et({color:a.bridge.clone()},.85),at.length){const l=new jt(He,c.pier,at.length);at.forEach(([v,g,S,A,b,_],k)=>Ue(l,k,v,g,S,b,A,2.4,_)),l.castShadow=!0,o.add(l)}const me=new zt,Me=new zt,ye=[],u=[],G=[],q=[],Q=[],fe=[9417679,14273973,15263972,7315400,13222576],we=[],re=new ve;n.buildings.forEach((l,v)=>{const g=l.ring;if(!g||g.length<3){ye.push(null);return}const[S,A]=wt(g);let b=l.onHill?r(S,A):1/0;if(l.onHill||g.forEach(([F,Ce])=>{b=Math.min(b,r(F,Ce))}),isFinite(b)||(b=0),l.onHill){G.push({x:S,z:A,y:b,h:l.h,name:l.name}),ye.push(null);return}const _=It(Mt("b"+(l.id||v))),k=Ca[l.kind]?l.kind:"com",O=hn(a,k,_),H=a.roof.clone().multiplyScalar(.93+_()*.07),W=Math.max(1,l.levels||Math.round(l.h/Jo[k])),K=Math.max(2.6,Math.min(6.5,l.h/W)),Y=l.h<4?0:Qo[k],V=_(),X=b-.3,B=b+l.h,te=me.n,Ne=Me.n,Qe=[g,...l.holes||[]],Pe=Math.hypot(S,A)>T;Qe.forEach((F,Ce)=>{let Ve=0;for(let ne=0;ne<F.length;ne++){const J=F[ne],Ee=F[(ne+1)%F.length];Ve+=J[0]*Ee[1]-Ee[0]*J[1]}const he=Ce===0==Ve>0?F:[...F].reverse();let de=0;for(let ne=0;ne<he.length;ne++){const J=he[ne],Ee=he[(ne+1)%he.length],vt=Ee[0]-J[0],Ct=Ee[1]-J[1],Je=Math.hypot(vt,Ct);if(Je<.05)continue;const Lt=Ct/Je,Wt=-vt/Je,Ua=me.v(J[0],X,J[1],Lt,0,Wt,O),Fn=me.v(Ee[0],X,Ee[1],Lt,0,Wt,O),La=me.v(Ee[0],B,Ee[1],Lt,0,Wt,O),Un=me.v(J[0],B,J[1],Lt,0,Wt,O);if(me.a("aFm",de,-.3,1,de+Je,-.3,1,de+Je,l.h,1,de,l.h,1),me.a("aFac",Y,K,6,V,Y,K,6,V,Y,K,6,V,Y,K,6,V),me.tri(Ua,La,Fn),me.tri(Ua,Un,La),de+=Je,!Pe){we.push(J[0],B,J[1],Ee[0],B,Ee[1]);const ja=he[(ne+he.length-1)%he.length],Ga=J[0]-ja[0],Ha=J[1]-ja[1],Ln=Math.hypot(Ga,Ha)||1;Math.abs((Ga*vt+Ha*Ct)/(Ln*Je))<.9&&we.push(J[0],b,J[1],J[0],B,J[1])}}});try{const F=g.map(([ne,J])=>new le(ne,J)),Ce=(l.holes||[]).map(ne=>ne.map(([J,Ee])=>new le(J,Ee))),Ve=ao.triangulateShape(F,Ce),he=[...F,...Ce.flat()],de=he.map(ne=>Me.v(ne.x,B,ne.y,0,1,0,H));Ve.forEach(([ne,J,Ee])=>{const vt=he[ne],Ct=he[J],Je=he[Ee];(Ct.y-vt.y)*(Je.x-vt.x)-(Ct.x-vt.x)*(Je.y-vt.y)>=0?Me.tri(de[ne],de[J],de[Ee]):Me.tri(de[ne],de[Ee],de[J])})}catch{}const be=Me.n-Ne,se=It(Mt("r"+(l.id||v)));let gt=null;if(!Pe&&k==="house"&&l.h<13&&se()<.62){const F=qt(g);F.w*F.d<520&&F.w>3&&F.d>3&&(gt=new ve(fn[Math.floor(se()*fn.length)]).multiplyScalar(.9+se()*.15),ns(Me,F,B,Math.min(F.w,F.d)*(.24+se()*.14),.45,gt))}if(!Pe&&!gt&&(k==="res"||k==="house")&&l.h<24&&se()<.55){const F=qt(g);if(F.w*F.d>40){const Ce=.7+se()*.35;q.push([F.x+Math.cos(F.a)*F.w*.22,B,F.z+Math.sin(F.a)*F.w*.22,Ce,1.3+se()*.6,fe[Math.floor(se()*fe.length)]])}}if(!Pe&&(k==="com"||k==="tower"||k==="civic")&&l.h>9){const F=qt(g);if(F.w*F.d>120){const Ce=2+Math.floor(se()*5),Ve=Math.cos(F.a),he=Math.sin(F.a);for(let de=0;de<Ce;de++){const ne=-F.w*.3+de%3*1.4,J=F.d*.22+Math.floor(de/3)*1.3;Q.push([F.x+ne*Ve-J*he,B,F.z+ne*he+J*Ve,1,.95,.75,F.a])}l.h>30&&se()<.5&&q.push([F.x-Ve*F.w*.25,B,F.z-he*F.w*.25,1.6,2.6,13817046])}}if(ye.push([te,me.n-te,Ne,be,O,H,Ne+be,Me.n-Ne-be,gt]),l.h>7&&!Pe){const F=qt(g);if(F.w*F.d<90)return;const Ce=H.clone().multiplyScalar(.92);if(k==="res"){const Ve=F.w>55?2:1;for(let he=0;he<Ve;he++){const de=Ve>1?(he?1:-1)*F.w/4:0;u.push([F.x+Math.cos(F.a)*de,B,F.z+Math.sin(F.a)*de,Math.min(7,F.w*.15),3.2,Math.min(F.d*.55,6),F.a,Ce])}}else k==="house"?u.push([F.x,B,F.z,Math.min(3.4,F.w*.3),2.6,Math.min(3,F.d*.4),F.a,Ce]):(u.push([F.x,B,F.z,F.w*.34,3.6,F.d*.34,F.a,Ce]),F.w>24&&F.d>18&&u.push([F.x+Math.cos(F.a)*F.w*.3,B,F.z+Math.sin(F.a)*F.w*.3,4.2,2.6,4.2,F.a,Ce]))}}),c.wall=Wo({vertexColors:!0},{instanced:!1}),c.roof=et({vertexColors:!0},.82);const st=me.geo({aFm:3,aFac:4}),Ke=Me.geo(),Re=N(new ke(st,c.wall));Re.castShadow=!0,Re.receiveShadow=!0,Re.name="ctx-walls",o.add(Re);const Le=N(new ke(Ke,c.roof));if(Le.castShadow=!0,Le.receiveShadow=!0,o.add(Le),c.rbox=et({color:16777215},.7),u.length){const l=new jt(He,c.rbox,u.length);u.forEach(([v,g,S,A,b,_,k,O],H)=>{Ue(l,H,v,g,S,A,b,_,k),l.setColorAt(H,O)}),l.castShadow=!0,l.receiveShadow=!0,o.add(l)}if(q.length){const l=new Ht(.5,.5,1,12);l.translate(0,.5,0),x.push(l);const v=new jt(l,c.rbox,q.length);q.forEach(([g,S,A,b,_,k],O)=>{Ue(v,O,g,S,A,2*b,_,2*b,0),v.setColorAt(O,re.setHex(k))}),v.castShadow=!0,v.receiveShadow=!0,o.add(v)}if(Q.length){const l=new jt(He,c.rbox,Q.length);Q.forEach(([v,g,S,A,b,_,k],O)=>{Ue(l,O,v,g,S,A,b,_,k),l.setColorAt(O,re.setHex(14474456))}),l.castShadow=!0,o.add(l)}G.forEach(l=>{const v=new $a,g=c.pier,S=new ke(new Ht(5,7.5,135,14),g);S.position.y=67.5;const A=new ke(new Ht(15,12,24,18),g);A.position.y=122;const b=Math.max(40,l.h-140),_=new ke(new Ht(1.4,2.6,b,8),g);_.position.y=136+b/2,[S,A,_].forEach(k=>{k.castShadow=!0,x.push(k.geometry),v.add(k)}),v.position.set(l.x,l.y-2,l.z),o.add(v)});const ze=[...ut],xt=s?4500:16e3;n.green.filter(l=>/^(park|forest|garden|golf)$/.test(l.kind)).map(l=>({g:l,c:wt(l.outer)})).filter(l=>Math.hypot(l.c[0],l.c[1])<m).sort((l,v)=>Math.hypot(l.c[0],l.c[1])-Math.hypot(v.c[0],v.c[1])).forEach(({g:l})=>{if(ze.length>=xt)return;let v=1/0,g=-1/0,S=1/0,A=-1/0;l.outer.forEach(([H,W])=>{v=Math.min(v,H),g=Math.max(g,H),S=Math.min(S,W),A=Math.max(A,W)});const b=It(Mt("g"+Math.round(v)+":"+Math.round(S))),_=(g-v)*(A-S),k=l.kind==="forest"?70:l.kind==="golf"?900:160,O=Math.min(l.kind==="forest"?1400:700,Math.round(_/k));for(let H=0,W=0;H<O*3&&W<O&&ze.length<xt;H++){const K=v+b()*(g-v),Y=S+b()*(A-S);if(!lt(K,Y,l.outer)||(l.holes||[]).some(X=>lt(K,Y,X))||f(K,Y,3)||z(K,Y)||I(K,Y))continue;const V=pn(l.kind==="forest"?is:ss,b());ze.push([K,r(K,Y),Y,V[2]+b()*(V[3]-V[2]),V[0]]),W++}});const qe=dn(a),mt=dn(a,0),Rn=320;[...Object.values(qe),...Object.values(mt)].forEach(l=>x.push(l)),c.tree=et({vertexColors:!0},.95);const za=[];let Na=0;{const l={};ze.slice(0,xt).forEach(v=>{const g=(qe[v[4]]?v[4]:"zelkova")+(Math.hypot(v[0],v[2])<Rn?"":"~");(l[g]||(l[g]=[])).push(v)}),Object.entries(l).forEach(([v,g])=>{const S=v.endsWith("~"),A=new jt(S?mt[v.slice(0,-1)]:qe[v],c.tree,g.length);g.forEach(([b,_,k,O],H)=>{const W=((b*13.1+k*7.7)%1+1)%1,K=((b*3.7-k*11.3)%1+1)%1,Y=((b*5.9+k*2.3)%1+1)%1,V=.82+K*.38;Ue(A,H,b,_,k,O*V,O,O*(.86+Y*.3),(b*7.3+k)%6.28);const X=.84+W*.28;A.setColorAt(H,re.setRGB(X*(1+(K-.5)*.08),X*(1+(Y-.5)*.06),X*(1-(K-.5)*.1)))}),A.castShadow=!0,A.receiveShadow=!0,A.name="trees-"+v,o.add(A),za.push(A),Na+=g.length})}c.edge=new Gt({color:a.edge.clone(),transparent:!0,opacity:.16}),c.contour=new Gt({color:a.edge.clone(),transparent:!0,opacity:.12}),c.shore=new Gt({color:a.edge.clone(),transparent:!0,opacity:.28}),c.rail=new Gt({color:a.rail.clone()}),c.railing=new Gt({color:a.edge.clone(),transparent:!0,opacity:.35});const Ut=(l,v)=>{l.length&&o.add(N(new no(Xo(l),v)))};Ut(we,c.edge),Ut(pe.contour,c.contour),Ut(pe.shore,c.shore),Ut(pe.rail,c.rail),Ut(pe.railing,c.railing);const zn=(n.labels||[]).map(l=>({...l,y:(l.y||0)+r(l.x,l.z)}));function Ia(l){const v=l.flat??1;["ground","walk","asph","mark","deck"].forEach(g=>c[g].color.setScalar(v)),c.outer.color.copy(l.ground).multiplyScalar(v)}Ia(a);function Nn(l){a=l,Z(l),c.pier.color.copy(l.bridge),Ia(l),c.water&&c.water.color.copy(l.water),["edge","contour","shore","railing"].forEach(g=>c[g].color.copy(l.edge)),c.rail.color.copy(l.rail),ua(Ye.geometry,l.walk),ua(Ge.geometry,l.asphalt),ua(Ze.geometry,l.bridge);const v=Fe.geometry.attributes.color;for(let g=0;g<v.count;g++){const A=v.getX(g)>v.getZ(g)+.15?l.markY:l.mark;v.setXYZ(g,A.r,A.g,A.b)}v.needsUpdate=!0,n.buildings.forEach((g,S)=>{const A=ye[S];if(!A)return;const b=Ca[g.kind]?g.kind:"com",_=It(Mt("b"+(g.id||S)));A[4]=hn(l,b,_),A[5]=l.roof.clone().multiplyScalar(.93+_()*.07)}),Fa(Oa),[...Object.values(qe),...Object.values(mt)].forEach(g=>Dn(g,l))}function ua(l,v){const g=l.attributes.color;for(let S=0;S<g.count;S++)g.setXYZ(S,v.r,v.g,v.b);g.needsUpdate=!0}let Oa=null;function Fa(l){Oa=l;const v=st.attributes.color,g=Ke.attributes.color;ye.forEach((S,A)=>{if(!S)return;const b=l?l(A):null,_=b||S[4],k=b||S[5];for(let O=S[0];O<S[0]+S[1];O++)v.setXYZ(O,_.r,_.g,_.b);for(let O=S[2];O<S[2]+S[3];O++)g.setXYZ(O,k.r,k.g,k.b);if(S[7]){const O=b||S[8]||S[5];for(let H=S[6];H<S[6]+S[7];H++)g.setXYZ(H,O.r,O.g,O.b)}}),v.needsUpdate=!0,g.needsUpdate=!0}function In(){x.forEach(l=>l.dispose()),C.forEach(l=>l.dispose()),Object.values(c).forEach(l=>l.dispose()),o.traverse(l=>{l.isInstancedMesh&&l.dispose()})}const On=[c.ground,c.outer];return{group:o,terrain:r,labels:zn,update:Nn,setHeat:Fa,dispose:In,stencilMats:On,walls:Re,stats:{buildings:n.buildings.length,roads:n.roads.length,trees:Na,species:new Set(za.map(l=>l.name.replace("~",""))).size,crossings:We.length,source:n.source}}}const us={scene:"#f4f5f6",skyTop:"#c9dbea",skyHor:"#f4f6f8",ground:"#e9e6e0",asphalt:"#cac8c4",walk:"#dedad3",curb:"#bdb9b2",mark:"#ffffff",markY:"#e3b341",water:"#b7cad1",bank:"#d3cfc7",park:"#d2dbc4",forest:"#bccab0",grass:"#dbe2cf",pitch:"#c9d9b6",sand:"#e6dcc6",wRes:"#f3f1ed",wCom:"#e9e6e1",wHouse:"#e6ded2",wTower:"#dfe4e7",wInd:"#dfdcd6",wCivic:"#ebe2d3",roof:"#f6f5f2",pjRes:"#ece2d2",pjBase:"#b8a792",pjOffice:"#d3dce3",pjMech:"#8b9197",pjGlass:"#4f7088",glass:"#8ea2ad",film:"#8cc6be",interior:"#f1e9d6",lit:"#ffcf8a",frame:"#4a4d50",crown:"#a7bb96",trunk:"#8a7865",concrete:"#cbc8c2",form:"#e98a3c",ply:"#d7b27c",duct:"#b8bdc1",pipeR:"#cf4637",pipeB:"#3d7bc4",tray:"#ddb03a",soil:"#b69b7c",pitWall:"#a9a59d",steel:"#55626e",crane:"#efb12a",fence:"#f1f0ec",fenceBand:"#2f6f5e",container:"#dfe5ea",site:"#f1efea",lot:"#ecebe6",edge:"#2a2825",ballast:"#c5bfb5",rail:"#6b6660",bridge:"#d9d6d0"},fs={scene:"#f4f5f6",skyTop:"#c9dbea",skyHor:"#f4f6f8",ground:"#e9eaeb",asphalt:"#b9bcc0",walk:"#dcdddf",curb:"#c3c5c8",mark:"#ffffff",markY:"#e2b23c",water:"#8fb0c2",bank:"#d2d3d4",park:"#c5d3b3",forest:"#a9bd97",grass:"#d3ddc4",pitch:"#b9d09e",sand:"#e3dccb",wRes:"#f2f2f1",wCom:"#e7e8e9",wHouse:"#e6e2dc",wTower:"#dfe4e8",wInd:"#e0e0df",wCivic:"#eae5dc",roof:"#f2f2f2",pjRes:"#ece2d2",pjBase:"#b8a792",pjOffice:"#d3dce3",pjMech:"#8b9197",pjGlass:"#4f7088",glass:"#7f97a6",film:"#84c1b9",interior:"#efe8d6",lit:"#ffcf8a",frame:"#45484c",crown:"#8fae79",trunk:"#7a6a59",concrete:"#c6c5c1",form:"#e9853a",ply:"#d8b27a",duct:"#b3b9be",pipeR:"#cf4637",pipeB:"#3d7bc4",tray:"#ddb03a",soil:"#ad9273",pitWall:"#a3a29e",steel:"#4f5b67",crane:"#f0b323",fence:"#f3f3f2",fenceBand:"#2f6f5e",container:"#dde4ea",site:"#efeff0",lot:"#e9e9ea",edge:"#1f2023",ballast:"#c4c1bc",rail:"#66666a",bridge:"#d6d6d8"},gn={"--model":"#ffffff","--model-na":"#e8e8ea","--heat-lo":"#f0f0f1","--heat-hi":"#0c6f68"},hs=n=>"--s-"+n.replace(/[A-Z]/g,e=>"-"+e.toLowerCase());function Hs({day:n=!1,light:e=!1}={}){const a=typeof document<"u"?getComputedStyle(document.documentElement):null,t={};for(const[o,i]of Object.entries(us)){const r=e?fs[o]:a&&!n?a.getPropertyValue(hs(o)).trim():"";t[o]=new ve(r||i)}const s=(o,i)=>{const r=e&&gn[o]?gn[o]:a?a.getPropertyValue(o).trim():"";return new ve(r||i)};return t.accent=s("--accent","#eb6834"),t.use={res:s("--res","#1f9e95"),officetel:s("--officetel","#8fcfc7"),office:s("--office","#2a78d6"),retail:s("--retail","#d6d2c6"),lobby:s("--retail","#d6d2c6"),refuge:s("--refuge","#eb6834"),mech:s("--mech","#57554f")},Object.entries(Wn).forEach(([o,i])=>{t.use[o]||(t.use[o]=s(i.tok,"#9a9aa0"))}),t.model=s("--model","#ffffff"),t.na=s("--model-na","#e7e4df"),t.heatLo=s("--heat-lo","#efede7"),t.heatHi=s("--heat-hi","#0c6f68"),t.dark=n||e?!1:ds(),t.flat=1,t}function ds(){return typeof document>"u"?!1:document.documentElement.dataset.theme!=="light"}const ta={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Ft{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const ps=new so(-1,1,1,-1,0,1);class ms extends ra{constructor(){super(),this.setAttribute("position",new Tt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Tt([0,2,0,0,2,0],2))}}const gs=new ms;class Ra{constructor(e){this._mesh=new ke(gs,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ps)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class vs extends Ft{constructor(e,a){super(),this.textureID=a!==void 0?a:"tDiffuse",e instanceof yt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=St.clone(e.uniforms),this.material=new yt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Ra(this.material)}render(e,a,t){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=t.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(a),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class vn extends Ft{constructor(e,a){super(),this.scene=e,this.camera=a,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,a,t){const s=e.getContext(),o=e.state;o.buffers.color.setMask(!1),o.buffers.depth.setMask(!1),o.buffers.color.setLocked(!0),o.buffers.depth.setLocked(!0);let i,r;this.inverse?(i=0,r=1):(i=1,r=0),o.buffers.stencil.setTest(!0),o.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),o.buffers.stencil.setFunc(s.ALWAYS,i,4294967295),o.buffers.stencil.setClear(r),o.buffers.stencil.setLocked(!0),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(a),this.clear&&e.clear(),e.render(this.scene,this.camera),o.buffers.color.setLocked(!1),o.buffers.depth.setLocked(!1),o.buffers.color.setMask(!0),o.buffers.depth.setMask(!0),o.buffers.stencil.setLocked(!1),o.buffers.stencil.setFunc(s.EQUAL,1,4294967295),o.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),o.buffers.stencil.setLocked(!0)}}class ys extends Ft{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class ws{constructor(e,a){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),a===void 0){const t=e.getSize(new le);this._width=t.width,this._height=t.height,a=new oa(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:sa}),a.texture.name="EffectComposer.rt1"}else this._width=a.width,this._height=a.height;this.renderTarget1=a,this.renderTarget2=a.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new vs(ta),this.copyPass.material.blending=it,this.clock=new io}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,a){this.passes.splice(a,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const a=this.passes.indexOf(e);a!==-1&&this.passes.splice(a,1)}isLastEnabledPass(e){for(let a=e+1;a<this.passes.length;a++)if(this.passes[a].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const a=this.renderer.getRenderTarget();let t=!1;for(let s=0,o=this.passes.length;s<o;s++){const i=this.passes[s];if(i.enabled!==!1){if(i.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),i.render(this.renderer,this.writeBuffer,this.readBuffer,e,t),i.needsSwap){if(t){const r=this.renderer.getContext(),f=this.renderer.state.buffers.stencil;f.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),f.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}vn!==void 0&&(i instanceof vn?t=!0:i instanceof ys&&(t=!1))}}this.renderer.setRenderTarget(a)}reset(e){if(e===void 0){const a=this.renderer.getSize(new le);this._pixelRatio=this.renderer.getPixelRatio(),this._width=a.width,this._height=a.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,a){this._width=e,this._height=a;const t=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(t,s),this.renderTarget2.setSize(t,s);for(let o=0;o<this.passes.length;o++)this.passes[o].setSize(t,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class bs extends Ft{constructor(e,a,t=null,s=null,o=null){super(),this.scene=e,this.camera=a,this.overrideMaterial=t,this.clearColor=s,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ve}render(e,a,t){const s=e.autoClear;e.autoClear=!1;let o,i;this.overrideMaterial!==null&&(i=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(o=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:t),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(o),this.overrideMaterial!==null&&(this.scene.overrideMaterial=i),e.autoClear=s}}const Qt={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new le},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Vt},cameraProjectionMatrixInverse:{value:new Vt},cameraWorldMatrix:{value:new Vt},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new ee(-1,-1,-1)},sceneBoxMax:{value:new ee(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;		
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif
		
		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {  
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {   
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}
		
		void main() {
			float depth = getDepth(vUv.xy);
			if (depth >= 1.0) {
				discard;
				return;
			}
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif
			
			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0, totalWeight = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {
				
				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w); 
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));
				
				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));
				
				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);	

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}		

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);		
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},Jt={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Ea={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function xs(n=5){const e=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),a=Ms(e),t=a.length,s=new Uint8Array(t*4);for(let i=0;i<t;++i){const r=a[i],f=2*Math.PI*r/t,h=new ee(Math.cos(f),Math.sin(f),0).normalize();s[i*4]=(h.x*.5+.5)*255,s[i*4+1]=(h.y*.5+.5)*255,s[i*4+2]=127,s[i*4+3]=255}const o=new _a(s,e,e);return o.wrapS=Ot,o.wrapT=Ot,o.needsUpdate=!0,o}function Ms(n){const e=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),a=e*e,t=Array(a).fill(0);let s=Math.floor(e/2),o=e-1;for(let i=1;i<=a;){if(s===-1&&o===e?(o=e-2,s=0):(o===e&&(o=0),s<0&&(s=e-1)),t[s*e+o]!==0){o-=2,s++;continue}else t[s*e+o]=i++;o++,s--}return t}const ea={defines:{SAMPLES:16,SAMPLE_VECTORS:An(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new le},cameraProjectionMatrixInverse:{value:new Vt},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;
		
		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}
		
		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1    
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1    
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);
			
			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;
		
			denoised += w * neighborColor;
			totalWeight += w;
		}
		
		void main() {
			float depth = getDepth(vUv.xy);	
			vec3 viewNormal = getViewNormal(vUv);	
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);
		
			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}
		
			if (totalWeight > 0.) { 
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function An(n,e,a){const t=Es(n,e,a);let s="vec3[SAMPLES](";for(let o=0;o<n;o++){const i=t[o];s+=`vec3(${i.x}, ${i.y}, ${i.z})${o<n-1?",":")"}`}return s}function Es(n,e,a){const t=[];for(let s=0;s<n;s++){const o=2*Math.PI*e*s/n,i=Math.pow(s/(n-1),a);t.push(new ee(Math.cos(o),Math.sin(o),i))}return t}class Ss{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let a=0;a<256;a++)this.p[a]=Math.floor(e.random()*256);this.perm=[];for(let a=0;a<512;a++)this.perm[a]=this.p[a&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(e,a,t){return e[0]*a+e[1]*t}dot3(e,a,t,s){return e[0]*a+e[1]*t+e[2]*s}dot4(e,a,t,s,o){return e[0]*a+e[1]*t+e[2]*s+e[3]*o}noise(e,a){let t,s,o;const i=.5*(Math.sqrt(3)-1),r=(e+a)*i,f=Math.floor(e+r),h=Math.floor(a+r),d=(3-Math.sqrt(3))/6,M=(f+h)*d,T=f-M,m=h-M,c=e-T,x=a-m;let C,N;c>x?(C=1,N=0):(C=0,N=1);const z=c-C+d,L=x-N+d,E=c-1+2*d,R=x-1+2*d,I=f&255,p=h&255,y=this.perm[I+this.perm[p]]%12,P=this.perm[I+C+this.perm[p+N]]%12,w=this.perm[I+1+this.perm[p+1]]%12;let D=.5-c*c-x*x;D<0?t=0:(D*=D,t=D*D*this.dot(this.grad3[y],c,x));let U=.5-z*z-L*L;U<0?s=0:(U*=U,s=U*U*this.dot(this.grad3[P],z,L));let j=.5-E*E-R*R;return j<0?o=0:(j*=j,o=j*j*this.dot(this.grad3[w],E,R)),70*(t+s+o)}noise3d(e,a,t){let s,o,i,r;const h=(e+a+t)*.3333333333333333,d=Math.floor(e+h),M=Math.floor(a+h),T=Math.floor(t+h),m=1/6,c=(d+M+T)*m,x=d-c,C=M-c,N=T-c,z=e-x,L=a-C,E=t-N;let R,I,p,y,P,w;z>=L?L>=E?(R=1,I=0,p=0,y=1,P=1,w=0):z>=E?(R=1,I=0,p=0,y=1,P=0,w=1):(R=0,I=0,p=1,y=1,P=0,w=1):L<E?(R=0,I=0,p=1,y=0,P=1,w=1):z<E?(R=0,I=1,p=0,y=0,P=1,w=1):(R=0,I=1,p=0,y=1,P=1,w=0);const D=z-R+m,U=L-I+m,j=E-p+m,$=z-y+2*m,Z=L-P+2*m,ie=E-w+2*m,ue=z-1+3*m,Ie=L-1+3*m,ae=E-1+3*m,_e=d&255,Te=M&255,pe=T&255,We=this.perm[_e+this.perm[Te+this.perm[pe]]]%12,$e=this.perm[_e+R+this.perm[Te+I+this.perm[pe+p]]]%12,je=this.perm[_e+y+this.perm[Te+P+this.perm[pe+w]]]%12,tt=this.perm[_e+1+this.perm[Te+1+this.perm[pe+1]]]%12;let De=.6-z*z-L*L-E*E;De<0?s=0:(De*=De,s=De*De*this.dot3(this.grad3[We],z,L,E));let Ae=.6-D*D-U*U-j*j;Ae<0?o=0:(Ae*=Ae,o=Ae*Ae*this.dot3(this.grad3[$e],D,U,j));let Se=.6-$*$-Z*Z-ie*ie;Se<0?i=0:(Se*=Se,i=Se*Se*this.dot3(this.grad3[je],$,Z,ie));let oe=.6-ue*ue-Ie*Ie-ae*ae;return oe<0?r=0:(oe*=oe,r=oe*oe*this.dot3(this.grad3[tt],ue,Ie,ae)),32*(s+o+i+r)}noise4d(e,a,t,s){const o=this.grad4,i=this.simplex,r=this.perm,f=(Math.sqrt(5)-1)/4,h=(5-Math.sqrt(5))/20;let d,M,T,m,c;const x=(e+a+t+s)*f,C=Math.floor(e+x),N=Math.floor(a+x),z=Math.floor(t+x),L=Math.floor(s+x),E=(C+N+z+L)*h,R=C-E,I=N-E,p=z-E,y=L-E,P=e-R,w=a-I,D=t-p,U=s-y,j=P>w?32:0,$=P>D?16:0,Z=w>D?8:0,ie=P>U?4:0,ue=w>U?2:0,Ie=D>U?1:0,ae=j+$+Z+ie+ue+Ie,_e=i[ae][0]>=3?1:0,Te=i[ae][1]>=3?1:0,pe=i[ae][2]>=3?1:0,We=i[ae][3]>=3?1:0,$e=i[ae][0]>=2?1:0,je=i[ae][1]>=2?1:0,tt=i[ae][2]>=2?1:0,De=i[ae][3]>=2?1:0,Ae=i[ae][0]>=1?1:0,Se=i[ae][1]>=1?1:0,oe=i[ae][2]>=1?1:0,at=i[ae][3]>=1?1:0,ut=P-_e+h,Oe=w-Te+h,nt=D-pe+h,Be=U-We+h,bt=P-$e+2*h,ft=w-je+2*h,Ye=D-tt+2*h,Ge=U-De+2*h,Fe=P-Ae+3*h,Ze=w-Se+3*h,He=D-oe+3*h,ot=U-at+3*h,Xe=P-1+4*h,ht=w-1+4*h,dt=D-1+4*h,pt=U-1+4*h,Ue=C&255,me=N&255,Me=z&255,ye=L&255,u=r[Ue+r[me+r[Me+r[ye]]]]%32,G=r[Ue+_e+r[me+Te+r[Me+pe+r[ye+We]]]]%32,q=r[Ue+$e+r[me+je+r[Me+tt+r[ye+De]]]]%32,Q=r[Ue+Ae+r[me+Se+r[Me+oe+r[ye+at]]]]%32,fe=r[Ue+1+r[me+1+r[Me+1+r[ye+1]]]]%32;let we=.6-P*P-w*w-D*D-U*U;we<0?d=0:(we*=we,d=we*we*this.dot4(o[u],P,w,D,U));let re=.6-ut*ut-Oe*Oe-nt*nt-Be*Be;re<0?M=0:(re*=re,M=re*re*this.dot4(o[G],ut,Oe,nt,Be));let st=.6-bt*bt-ft*ft-Ye*Ye-Ge*Ge;st<0?T=0:(st*=st,T=st*st*this.dot4(o[q],bt,ft,Ye,Ge));let Ke=.6-Fe*Fe-Ze*Ze-He*He-ot*ot;Ke<0?m=0:(Ke*=Ke,m=Ke*Ke*this.dot4(o[Q],Fe,Ze,He,ot));let Re=.6-Xe*Xe-ht*ht-dt*dt-pt*pt;return Re<0?c=0:(Re*=Re,c=Re*Re*this.dot4(o[fe],Xe,ht,dt,pt)),27*(d+M+T+m+c)}}class rt extends Ft{constructor(e,a,t,s,o,i,r){super(),this.width=t!==void 0?t:512,this.height=s!==void 0?s:512,this.clear=!0,this.camera=a,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=xs(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new oa(this.width,this.height,{type:sa}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new yt({defines:Object.assign({},Qt.defines),uniforms:St.clone(Qt.uniforms),vertexShader:Qt.vertexShader,fragmentShader:Qt.fragmentShader,blending:it,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.definesPERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new ro,this.normalMaterial.blending=it,this.pdMaterial=new yt({defines:Object.assign({},ea.defines),uniforms:St.clone(ea.uniforms),vertexShader:ea.vertexShader,fragmentShader:ea.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new yt({defines:Object.assign({},Jt.defines),uniforms:St.clone(Jt.uniforms),vertexShader:Jt.vertexShader,fragmentShader:Jt.fragmentShader,blending:it}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new yt({uniforms:St.clone(ta.uniforms),vertexShader:ta.vertexShader,fragmentShader:ta.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Ya,blendDst:Bt,blendEquation:$t,blendSrcAlpha:Ba,blendDstAlpha:Bt,blendEquationAlpha:$t}),this.blendMaterial=new yt({uniforms:St.clone(Ea.uniforms),vertexShader:Ea.vertexShader,fragmentShader:Ea.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:lo,blendSrc:Ya,blendDst:Bt,blendEquation:$t,blendSrcAlpha:Ba,blendDstAlpha:Bt,blendEquationAlpha:$t}),this.fsQuad=new Ra(null),this.originalClearColor=new ve,this.setGBuffer(o?o.depthTexture:void 0,o?o.normalTexture:void 0),i!==void 0&&this.updateGtaoMaterial(i),r!==void 0&&this.updatePdMaterial(r)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}setGBuffer(e,a){e!==void 0?(this.depthTexture=e,this.normalTexture=a,this._renderGBuffer=!1):(this.depthTexture=new co,this.depthTexture.format=uo,this.depthTexture.type=fo,this.normalRenderTarget=new oa(this.width,this.height,{minFilter:Za,magFilter:Za,type:sa,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const t=this.normalTexture?1:0,s=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=t,this.gtaoMaterial.defines.DEPTH_SWIZZLING=s,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=t,this.pdMaterial.defines.DEPTH_SWIZZLING=s,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let a=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,a=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,a=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,a=!0),a&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=An(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,a,t){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case rt.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=t.texture,this.copyMaterial.blending=it,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:a);break;case rt.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=it,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:a);break;case rt.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=it,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:a);break;case rt.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:a);break;case rt.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=it,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:a);break;case rt.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=t.texture,this.copyMaterial.blending=it,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:a),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(e,this.blendMaterial,this.renderToScreen?null:a);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(e,a,t,s,o){e.getClearColor(this.originalClearColor);const i=e.getClearAlpha(),r=e.autoClear;e.setRenderTarget(t),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(o||0),e.clear()),this.fsQuad.material=a,this.fsQuad.render(e),e.autoClear=r,e.setClearColor(this.originalClearColor),e.setClearAlpha(i)}renderOverride(e,a,t,s,o){e.getClearColor(this.originalClearColor);const i=e.getClearAlpha(),r=e.autoClear;e.setRenderTarget(t),e.autoClear=!1,s=a.clearColor||s,o=a.clearAlpha||o,s!=null&&(e.setClearColor(s),e.setClearAlpha(o||0),e.clear()),this.scene.overrideMaterial=a,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=r,e.setClearColor(this.originalClearColor),e.setClearAlpha(i)}setSize(e,a){this.width=e,this.height=a,this.gtaoRenderTarget.setSize(e,a),this.normalRenderTarget.setSize(e,a),this.pdRenderTarget.setSize(e,a),this.gtaoMaterial.uniforms.resolution.value.set(e,a),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,a),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){const e=this.scene,a=this._visibilityCache;e.traverse(function(t){a.set(t,t.visible),(t.isPoints||t.isLine)&&(t.visible=!1)})}restoreVisibility(){const e=this.scene,a=this._visibilityCache;e.traverse(function(t){const s=a.get(t);t.visible=s}),a.clear()}generateNoise(e=64){const a=new Ss,t=e*e*4,s=new Uint8Array(t);for(let i=0;i<e;i++)for(let r=0;r<e;r++){const f=i,h=r;s[(i*e+r)*4]=(a.noise(f,h)*.5+.5)*255,s[(i*e+r)*4+1]=(a.noise(f+e,h)*.5+.5)*255,s[(i*e+r)*4+2]=(a.noise(f,h+e)*.5+.5)*255,s[(i*e+r)*4+3]=(a.noise(f+e,h+e)*.5+.5)*255}const o=new _a(s,e,e,xn,ho);return o.wrapS=Ot,o.wrapT=Ot,o.needsUpdate=!0,o}}rt.OUTPUT={Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const Ts={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = OptimizedCineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Ps extends Ft{constructor(){super();const e=Ts;this.uniforms=St.clone(e.uniforms),this.material=new po({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Ra(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,a,t){this.uniforms.tDiffuse.value=t.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},mo.getTransfer(this._outputColorSpace)===go&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===vo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===yo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===wo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===En?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===bo&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(a),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const Cs=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position = p.xyww;
}`,ks=`
uniform vec3 uTop; uniform vec3 uHor; uniform vec3 uGround; uniform vec3 uSun; uniform vec3 uSunCol; uniform float uScale; uniform float uCloud;
varying vec3 vDir;
// 구름: 하늘 돔을 평평한 구름 층에 투영해 값 잡음(fbm)으로 뭉게구름을 만든다 (지평선 쪽은 얇고 멀게)
float h21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float vn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h21(i), h21(i + vec2(1.0, 0.0)), f.x), mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0, 1.0)), f.x), f.y); }
float fbm(vec2 p) { float a = 0.5, v = 0.0; for (int k = 0; k < 5; k++) { v += a * vn(p); p = p * 2.03 + vec2(1.7, 9.2); a *= 0.5; } return v; }
void main() {
  vec3 d = normalize(vDir);
  float h = d.y;
  vec3 c = h > 0.0 ? mix(uHor, uTop, pow(clamp(h, 0.0, 1.0), 0.55)) : mix(uHor, uGround, pow(clamp(-h * 4.0, 0.0, 1.0), 0.7));
  float s = max(dot(d, normalize(uSun)), 0.0);
  if (uCloud > 0.0 && h > 0.0) {
    vec2 uv = d.xz / (h + 0.06) * 0.55;
    float n = fbm(uv * 1.6 + vec2(3.1, 7.7));
    float cov = smoothstep(0.5, 0.78, n) * smoothstep(0.0, 0.12, h) * uCloud;
    float lit = 0.82 + 0.18 * pow(s, 3.0);
    vec3 cc = mix(uHor * 1.05, vec3(1.0, 0.99, 0.97), 0.75) * lit;
    c = mix(c, cc, cov * 0.85);
  }
  c += uSunCol * (pow(s, 8.0) * 0.18 + pow(s, 400.0) * 3.0) * step(0.0, h + 0.02);
  gl_FragColor = vec4(c * uScale, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function _s(n){try{const e=n.getContext(),a=e.getExtension("WEBGL_debug_renderer_info"),t=a?e.getParameter(a.UNMASKED_RENDERER_WEBGL):e.getParameter(e.RENDERER);return/swiftshader|llvmpipe|softpipe|software|basic render/i.test(String(t))}catch{return!1}}function yn(){return new yt({uniforms:{uTop:{value:new ve},uHor:{value:new ve},uGround:{value:new ve},uSun:{value:new ee(.3,.6,.4)},uSunCol:{value:new ve(1,.95,.85)},uScale:{value:1},uCloud:{value:0}},vertexShader:Cs,fragmentShader:ks,side:So,depthWrite:!1,depthTest:!1,fog:!1})}function Vs(n,e,{lite:a=!1}={}){n.toneMapping=En,n.toneMappingExposure=1,n.outputColorSpace=Mn;const t=yn(),s=new ke(new Xa(1,48,24),t);s.renderOrder=-1e3,s.frustumCulled=!1,s.scale.setScalar(2e4),s.onBeforeRender=(y,P,w)=>{s.position.copy(w.position),s.updateMatrixWorld()},e.add(s);const o=new xo(n),i=new Mo,r=yn();r.depthTest=!0,i.add(new ke(new Xa(50,48,24),r));let f=null;e.fog=new Eo(16777215,0);let h=11e-5,d=null,M=null,T=null,m=null,c=null;const x=typeof location<"u"&&/[?&]ao=1/.test(location.search);if(!a&&n.capabilities.isWebGL2&&!_s(n)||x)try{const y=new oa(2,2,{type:sa,depthBuffer:!0,stencilBuffer:!0,samples:4});d=new ws(n,y),M=new bs(e,new Ka),d.addPass(M),T=new rt(e,new Ka,2,2),T.updateGtaoMaterial({radius:6,distanceExponent:1.4,thickness:6,distanceFallOff:1,scale:1.05,samples:16}),T.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:16}),T.blendIntensity=.85,T.overrideVisibility=function(){const P=this._visibilityCache;this.scene.traverse(w=>{P.set(w,w.visible);const D=w.material;(w.isPoints||w.isLine||w.isSprite||w.userData.noAO||w===s||D&&!Array.isArray(D)&&(D.colorWrite===!1||D.transparent&&D.opacity<.6))&&(w.visible=!1)})},d.addPass(T),m=new Ps,d.addPass(m)}catch{d=null}function C(y){if(c===y||(c=y,e.fog.density=y.isPerspectiveCamera?h:0,!d))return;M.camera=y,T.camera=y;const P=y.isPerspectiveCamera?1:0;T.gtaoMaterial.defines.PERSPECTIVE_CAMERA!==P&&(T.gtaoMaterial.defines.PERSPECTIVE_CAMERA=P,T.gtaoMaterial.needsUpdate=!0,T.depthRenderMaterial.defines.PERSPECTIVE_CAMERA=P,T.depthRenderMaterial.needsUpdate=!0)}function N(y,P,w=!0){const D=y.dark,U=y.skyTop.clone(),j=y.skyHor.clone(),$=y.ground.clone().multiplyScalar(D?.6:.55);[t,r].forEach(Z=>{Z.uniforms.uTop.value.copy(U),Z.uniforms.uHor.value.copy(j),Z.uniforms.uGround.value.copy($),P&&Z.uniforms.uSun.value.copy(P),Z.uniforms.uSunCol.value.setRGB(1,.94,.84).multiplyScalar(w&&!D?1:0)}),r.uniforms.uScale.value=D?2.2:.5,t.uniforms.uScale.value=1,t.uniforms.uCloud.value=D?0:1,e.fog.color.copy(j),h=D?16e-5:11e-5,c&&(e.fog.density=c.isPerspectiveCamera?h:0),n.toneMappingExposure=D?.95:1,f&&f.dispose(),f=o.fromScene(i,.02),e.environment=f.texture,T&&(T.blendIntensity=D?.7:.85)}let z="";function L(y,P,w){if(!d)return;const D=y+"x"+P+"@"+w;D!==z&&(z=D,d.setPixelRatio(Math.min(w,1.5)),d.setSize(y,P))}let E=!0;function R(y){E=!!y}function I(y){C(y),d&&E?d.render():n.render(e,y)}function p(){f&&f.dispose(),o.dispose(),t.dispose(),r.dispose(),s.geometry.dispose(),d&&(T.dispose(),d.dispose()),e.remove(s)}return{applyTheme:N,setSize:L,render:I,setCamera:C,setAO:R,dispose:p,get ao(){return!!d&&E},get hasAO(){return!!d}}}export{zt as B,Go as F,Zo as N,Fs as O,At as P,os as S,Ns as a,Os as b,Wo as c,Ko as d,es as e,zs as f,xa as g,Kt as h,Vs as i,Rs as j,ds as k,Hs as l,Us as m,Gs as n,Is as o,jo as p,ln as q,Uo as r,et as s,js as t,dn as u,pn as v,Ls as w,_s as x};
