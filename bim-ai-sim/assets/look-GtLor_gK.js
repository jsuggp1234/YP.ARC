import{b4 as Sa,b5 as wt,b6 as It,b7 as Mt,b1 as lt,b8 as Ta,b9 as jo,ba as wo,bb as aa,bc as Ho,bd as Vo,be as Wo,b2 as ua,a8 as $o}from"./index-DITxJpcN.js";import{a2 as Bo,V as ee,a3 as kt,a4 as _t,a5 as Va,Q as oa,s as le,a6 as Yo,a7 as Zo,a8 as Xo,B as ra,_ as xo,g as ve,c as la,a9 as _a,aa as bo,ab as Wa,u as Da,J as Ft,k as Ht,z as Ko,F as Tt,G as $a,v as Mo,b as qo,M as ke,a1 as Qo,x as Jo,ac as en,ad as tn,e as an,m as Vt,I as Gt,ae as on,d as jt,h as nn,C as sn,O as rn,af as yt,ag as St,ah as na,ai as sa,aj as it,ak as ln,al as cn,am as $t,an as Bt,ao as Ba,ap as Ya,aq as fn,ar as un,as as hn,at as dn,au as Za,av as mn,aw as pn,ax as gn,ay as vn,az as yn,aA as wn,aB as xn,A as Eo,aC as bn,l as Xa,aD as Mn,S as En,aE as Sn,a as Ka,n as Tn}from"./three.module-D8dB2RUo.js";const Pn=1,Yt=1e6;function qa(o,e,a){const t=s=>{const i=[];let r=0,u=0;for(let h=0;h+1<s.length;h+=2)r+=s[h],u+=s[h+1],i.push({lat:e+r/Yt,lon:a+u/Yt});return i},n=[];for(const s of o||[]){const i=s[0];if(i==="b")n.push({type:"way",id:s[1],tags:{building:"yes"},geometry:t(s[2])});else if(i==="w"){const r={type:"way",id:s[1],tags:s[2]||{},geometry:t(s[3])};s[4]&&(r.nodes=s[4]),n.push(r)}else i==="r"?n.push({type:"relation",id:s[1],tags:s[2]||{},members:(s[3]||[]).map(([r,u])=>({type:"way",role:r?"inner":"outer",geometry:t(u)}))}):i==="n"&&n.push({type:"node",id:s[1],tags:s[2]||{},lat:e+s[3][0]/Yt,lon:a+s[3][1]/Yt})}return n}function Cn(o){return!o||o.v!==Pn||!isFinite(o.lat)||!isFinite(o.lng)?null:{feat:{elements:qa(o.feat,o.lat,o.lng)},bldg:{elements:qa(o.bldg,o.lat,o.lng)},at:o.at||"",lat:o.lat,lng:o.lng}}const zs="지도 © OpenStreetMap contributors",ha=["https://overpass-api.de/api/interpreter","https://overpass.private.coffee/api/interpreter","https://overpass.kumi.systems/api/interpreter","https://maps.mail.ru/osm/tools/overpass/api/interpreter"],kn="v3",So={bldg:450,major:900,minor:650,area:900,rail:900};function _n(o,e,a=So){const t=n=>`(around:${n},${o.toFixed(6)},${e.toFixed(6)})`;return`[out:json][timeout:40];(
way["building"]${t(a.bldg)};relation["building"]${t(a.bldg)};
way["highway"~"^(motorway|trunk|primary|secondary|tertiary|motorway_link|trunk_link|primary_link|secondary_link|tertiary_link)$"]${t(a.major)};
way["highway"~"^(unclassified|residential|living_street|pedestrian|service)$"]${t(a.minor)};
way["railway"~"^(rail|light_rail|subway)$"]${t(a.rail)};
way["natural"="water"]${t(a.area)};relation["natural"="water"]${t(a.area)};
way["waterway"="riverbank"]${t(a.area)};way["waterway"~"^(stream|canal)$"]${t(a.area)};
way["leisure"~"^(park|garden|golf_course|pitch|playground)$"]${t(a.area)};
way["landuse"~"^(forest|grass|recreation_ground|meadow|cemetery|village_green)$"]${t(a.area)};
way["natural"~"^(wood|scrub|grassland)$"]${t(a.area)};
);out geom qt;`}function Dn(o,e,a={}){const t={bldg:1e3,major:2300,minor:1200,area:2700,rail:2300,peak:8e3,coast:5200,...a},n=r=>`(around:${r},${o.toFixed(6)},${e.toFixed(6)})`,s=`[out:json][timeout:90];(
way["highway"~"^(motorway|trunk|primary|secondary|tertiary|motorway_link|trunk_link|primary_link|secondary_link|tertiary_link)$"]${n(t.major)};
way["highway"~"^(unclassified|residential|living_street|pedestrian|service)$"]${n(t.minor)};
way["railway"~"^(rail|light_rail|subway)$"]${n(t.rail)};
way["natural"="water"]${n(t.area)};relation["natural"="water"]${n(t.area)};
way["waterway"="riverbank"]${n(t.area)};relation["waterway"="riverbank"]${n(t.area)};
way["waterway"~"^(stream|canal)$"]${n(t.area)};
way["leisure"~"^(park|garden|golf_course|pitch|playground)$"]${n(t.area)};relation["leisure"~"^(park|golf_course)$"]${n(t.area)};
way["landuse"~"^(forest|grass|recreation_ground|meadow|cemetery|village_green)$"]${n(t.area)};relation["landuse"~"^(forest|grass)$"]${n(t.area)};
way["natural"~"^(wood|scrub|grassland)$"]${n(t.area)};relation["natural"="wood"]${n(t.area)};
node["natural"="peak"]${n(t.peak)};
way["natural"="coastline"]${n(t.coast)};
);out geom qt;`,i=`[out:json][timeout:90];(way["building"]${n(t.bldg)};relation["building"]${n(t.bldg)};);out geom qt;`;return{feat:s,bldg:i}}function To(){return new Promise((o,e)=>{try{const a=indexedDB.open("bim-sim-osm",1);a.onupgradeneeded=()=>a.result.createObjectStore("q"),a.onsuccess=()=>o(a.result),a.onerror=()=>e(a.error)}catch(a){e(a)}})}async function da(o){try{const e=await To();return await new Promise(a=>{const t=e.transaction("q").objectStore("q").get(o);t.onsuccess=()=>a(t.result||null),t.onerror=()=>a(null)})}catch{return null}}async function ma(o,e){try{const a=await To();await new Promise(t=>{const n=a.transaction("q","readwrite");n.objectStore("q").put(e,o),n.oncomplete=t,n.onerror=t})}catch{}}async function pa(o,e,a,t){const n=new AbortController,s=setTimeout(()=>n.abort(),t),i=()=>n.abort();a&&a.addEventListener("abort",i,{once:!0});try{const r=await fetch(o,{method:"POST",body:"data="+encodeURIComponent(e),headers:{"Content-Type":"application/x-www-form-urlencoded"},signal:n.signal});if(!r.ok)throw new Error("HTTP "+r.status);const u=await r.json();if(!u||!Array.isArray(u.elements))throw new Error("형식 오류");return u}finally{clearTimeout(s),a&&a.removeEventListener("abort",i)}}async function ga(o,e,{race:a=!1,ms:t=95e3}={}){let n=null;if(a&&typeof Promise.any=="function"){try{return await Promise.any(ha.slice(0,2).map(s=>pa(s,o,e,t)))}catch(s){if(n=s&&s.errors&&s.errors[0]||s,e&&e.aborted)throw n}for(const s of ha.slice(2))try{return await pa(s,o,e,t)}catch(i){if(n=i,e&&e.aborted)throw i}throw n||new Error("지도 서버에 연결하지 못했습니다")}for(const s of ha)try{return await pa(s,o,e,t)}catch(i){if(n=i,e&&e.aborted)throw i}throw n||new Error("지도 서버에 연결하지 못했습니다")}let va=null;const Po=o=>new URL("ctx/"+o,document.baseURI).href;function An(){return va||(va=typeof document>"u"||typeof fetch!="function"?Promise.resolve(null):fetch(Po("index.json")).then(o=>o.ok?o.json():null).then(o=>o&&Array.isArray(o.ids)?new Set(o.ids):null).catch(()=>null)),va}async function Rn(o,e){if(!o||!o.id)return null;const a=await An();if(!a||!a.has(o.id))return null;try{const t=await fetch(Po(encodeURIComponent(o.id)+".json"),{signal:e});if(!t.ok)return null;const n=Cn(await t.json());return!n||Math.abs(n.lat-o.lat)>2e-4||Math.abs(n.lng-o.lng)>2e-4?null:n}catch(t){if(e&&e.aborted)throw t;return null}}async function zn(o,{onStep:e,signal:a,cacheOnly:t=!1,onNear:n}={}){const{feat:s,bldg:i}=Dn(o.lat,o.lng),r=b=>`${kn}:${o.lat.toFixed(5)},${o.lng.toFixed(5)}:${b}`;let u=await da(r("feat")),h=await da(r("bldg"));if(!!(u&&h)){e&&e("3D로 바꾸는 중");const b=Zt([...u.elements||[],...h.elements||[]],o);return b.cached=!0,b}const M=await Rn(o,a);if(M){e&&e("3D로 바꾸는 중");const b=Zt([...M.feat.elements,...M.bldg.elements],o);return b.bundled=!0,b.at=M.at,b}let E=await da(r("near"));if(t&&!E)throw new Error("저장된 지도 없음");let p=null;try{E||(e&&e("대지 둘레 지도 받는 중"),E=await ga(_n(o.lat,o.lng),a,{race:!0,ms:45e3}),ma(r("near"),E)),p=Zt(E.elements||[],o),p.partial=!0,p.radius=So.bldg,n&&n(p)}catch(b){if(a&&a.aborted)throw b}if(t){if(p)return p;throw new Error("저장된 지도 없음")}try{u||(e&&e("넓은 주변(도로·하천·녹지) 받는 중"),u=await ga(s,a),ma(r("feat"),u)),h||(e&&e("넓은 주변 건물 받는 중"),h=await ga(i,a),ma(r("bldg"),h))}catch(b){if(a&&a.aborted||!p)throw b;return p}e&&e("3D로 바꾸는 중");const c=Zt([...u.elements||[],...h.elements||[]],o);return c.cached=!1,c}const Et=o=>{if(o==null)return NaN;const e=String(o).replace(",",".").match(/-?\d+(\.\d+)?/);return e?parseFloat(e[0]):NaN},Pa=o=>o.bridge&&o.bridge!=="no",ya=o=>o.tunnel&&o.tunnel!=="no"||o.covered==="yes"||Et(o.layer)<0&&!Pa(o);function Qa(o){const e=n=>n[0].toFixed(2)+","+n[1].toFixed(2),a=o.filter(n=>n.length>1).map(n=>n.slice()),t=[];for(;a.length;){let n=a.shift(),s=0;for(;e(n[0])!==e(n[n.length-1])&&s++<5e3;){const i=e(n[n.length-1]);let r=a.findIndex(d=>e(d[0])===i),u=!1;if(r<0&&(r=a.findIndex(d=>e(d[d.length-1])===i),u=!0),r<0)break;const h=a.splice(r,1)[0];n=n.concat((u?h.slice().reverse():h).slice(1))}n.length>=4&&(e(n[0])===e(n[n.length-1])&&n.pop(),t.push(n))}return t}function Ja(o,e){let a=o;const t=[[n=>n[0]>=-e,(n,s)=>{const i=(-e-n[0])/(s[0]-n[0]);return[-e,n[1]+i*(s[1]-n[1])]}],[n=>n[0]<=e,(n,s)=>{const i=(e-n[0])/(s[0]-n[0]);return[e,n[1]+i*(s[1]-n[1])]}],[n=>n[1]>=-e,(n,s)=>{const i=(-e-n[1])/(s[1]-n[1]);return[n[0]+i*(s[0]-n[0]),-e]}],[n=>n[1]<=e,(n,s)=>{const i=(e-n[1])/(s[1]-n[1]);return[n[0]+i*(s[0]-n[0]),e]}]];for(const[n,s]of t){const i=a;a=[];for(let r=0;r<i.length;r++){const u=i[r],h=i[(r+1)%i.length];n(u)?(a.push(u),n(h)||a.push(s(u,h))):n(h)&&a.push(s(u,h))}if(a.length<3)return[]}return a}function Nn(o,e){const a=m=>m[0].toFixed(1)+","+m[1].toFixed(1),t=o.filter(m=>m.length>1).map(m=>m.map(([y,C])=>[y,-C])),n=new Map;t.forEach((m,y)=>{const C=a(m[0]);n.has(C)||n.set(C,y)});const s=new Set(t.map(m=>a(m[m.length-1]))),i=new Uint8Array(t.length),r=[],u=[...t.keys()].sort((m,y)=>(s.has(a(t[m][0]))?1:0)-(s.has(a(t[y][0]))?1:0));for(const m of u){if(i[m])continue;i[m]=1;let y=t[m].slice(),C=0;for(;C++<1e5;){const w=n.get(a(y[y.length-1]));if(w==null||i[w])break;i[w]=1,y=y.concat(t[w].slice(1))}r.push(y)}const h=m=>Math.abs(m[0])<=e&&Math.abs(m[1])<=e,d=m=>{let y=0;for(let C=0;C<m.length;C++){const w=m[C],D=m[(C+1)%m.length];y+=w[0]*D[1]-D[0]*w[1]}return y/2},M=([m,y])=>{const C=[Math.abs(y-e),Math.abs(m-e),Math.abs(y+e),Math.abs(m+e)],w=C.indexOf(Math.min(...C));return w===0?m+e:w===1?3*e-y:w===2?5*e-m:7*e+y},E=[[0,[-e,e]],[2*e,[e,e]],[4*e,[e,-e]],[6*e,[-e,-e]]],p=(m,y)=>{let C=0,w=1;const D=y[0]-m[0],L=y[1]-m[1];for(const[G,$]of[[-D,m[0]+e],[D,e-m[0]],[-L,m[1]+e],[L,e-m[1]]]){if(G===0){if($<0)return null;continue}const Z=$/G;if(G<0){if(Z>w)return null;Z>C&&(C=Z)}else{if(Z<C)return null;Z<w&&(w=Z)}}return[C,w]},c=(m,y,C)=>[m[0]+(y[0]-m[0])*C,m[1]+(y[1]-m[1])*C],b=[],P=[],N=[];r.forEach(m=>{let y=m;if(y.length>3&&a(y[0])===a(y[y.length-1])){const D=y.slice(0,-1);if(D.every(h)){(d(D)>0?P:N).push(D);return}const L=D.findIndex(G=>!h(G));y=[...D.slice(L),...D.slice(0,L),D[L]]}let w=null;for(let D=0;D+1<y.length;D++){const L=y[D],G=y[D+1],$=p(L,G);if(!$){w=null;continue}$[0]>0?w={pts:[c(L,G,$[0])],sIn:M(c(L,G,$[0]))}:w||(w={pts:[L],sIn:null}),w.pts.push(c(L,G,$[1])),$[1]<1&&(w.sOut=M(c(L,G,$[1])),w.sIn!=null&&b.push(w),w=null)}});const z=8*e,U=(m,y)=>((y-m)%z+z)%z,S=[],R=new Set;b.forEach(m=>{if(R.has(m))return;const y=[];let C=m,w=0;for(;w++<b.length+2;){R.add(C),y.push(...C.pts);let D=null,L=1/0;if(b.forEach(G=>{if(R.has(G)&&G!==m)return;const $=U(C.sOut,G.sIn);$<L&&(L=$,D=G)}),E.map(([G,$])=>[U(C.sOut,G),$]).filter(([G])=>G>0&&G<L).sort((G,$)=>G[0]-$[0]).forEach(([,G])=>y.push(G)),!D||D===m)break;C=D}y.length>=3&&d(y)<0&&S.push({outer:y,holes:[]})}),N.forEach(m=>S.push({outer:m,holes:[]})),!b.length&&P.length&&S.push({outer:[[-e,e],[e,e],[e,-e],[-e,-e]],holes:[]}),P.forEach(m=>{const y=S.find(C=>lt(m[0][0],m[0][1],C.outer));y&&y.holes.push(m)});const I=m=>m.map(([y,C])=>[y,-C]);return S.map(m=>({outer:I(m.outer),holes:m.holes.map(I)}))}const eo=(o,e,a)=>{const t=o.building;return/^(apartments|dormitory)$/.test(t)?e>=5||a>=15?"res":"house":/^(house|detached|semidetached_house|terrace|residential|bungalow|hut|cabin)$/.test(t)?e>=6||a>=18?"res":"house":/^(industrial|warehouse|factory|manufacture|shed|garage|garages|hangar|storage_tank)$/.test(t)?"ind":/^(school|university|college|kindergarten|hospital|public|government|civic|church|temple|cathedral|mosque|train_station|transportation|stadium|sports_hall)$/.test(t)?"civic":a>=90?"tower":/^(commercial|office|retail|hotel|mall|supermarket)$/.test(t)||e>=5||a>=15?"com":"house"};function In(o,e,a){const t=o.building;return/^(apartments)$/.test(t)?Math.round(12+a()*12):/^(house|detached|semidetached_house|terrace|bungalow|hut|cabin|shed|garage|garages)$/.test(t)?Math.round(1+a()*2):/^(residential)$/.test(t)?e>500?Math.round(10+a()*12):Math.round(2+a()*3):/^(industrial|warehouse|factory|manufacture|hangar)$/.test(t)?Math.round(1+a()*3):/^(school|university|college|kindergarten)$/.test(t)?Math.round(3+a()*2):/^(church|temple|cathedral)$/.test(t)?2:e<150?Math.round(2+a()*2):e<500?Math.round(3+a()*4):e<1500?Math.round(5+a()*7):Math.round(8+a()*12)}const Fn=o=>o.landuse==="forest"||o.natural==="wood"||o.natural==="scrub"?"forest":o.leisure==="golf_course"?"golf":o.leisure==="park"||o.leisure==="garden"?"park":o.leisure==="pitch"||o.leisure==="playground"?"pitch":"grass";function Zt(o,e){const a=wo("osm"),t=e.lat,n=e.lng,s=e.ground||15,i=p=>jo(t,n,p.lat,p.lon),r=3600,u=new Map,h=[],d=[];for(const p of o){const c=p.tags||{};if(p.type==="node"){if(c.natural==="peak"&&c.ele){const S=Et(c.ele),[R,I]=i(p),m=S-s;m>60&&a.peaks.push({x:R,z:I,h:m,r:Math.max(300,m*2.5),name:c["name:ko"]||c.name||""})}continue}let b=null;const P=p.type==="way"&&p.geometry?p.geometry.filter(Boolean).map(i):null,N=()=>{if(b)return b;if(p.type==="way")return!P||P.length<4?b={outer:[],inner:[]}:(p.nodes?p.nodes[0]===p.nodes[p.nodes.length-1]:Math.hypot(P[0][0]-P[P.length-1][0],P[0][1]-P[P.length-1][1])<.05)?b={outer:[P.slice(0,-1)],inner:[]}:b={outer:[],inner:[]};const S=(p.members||[]).filter(m=>m.type==="way"&&m.geometry),R=Qa(S.filter(m=>m.role!=="inner").map(m=>m.geometry.filter(Boolean).map(i))),I=Qa(S.filter(m=>m.role==="inner").map(m=>m.geometry.filter(Boolean).map(i)));return b={outer:R,inner:I}};if(c.building&&c.building!=="no"){const{outer:S,inner:R}=N();S.forEach(I=>{const m=Math.abs(Sa(I));if(m<12)return;const y=wt(I);if(Math.hypot(y[0],y[1])>r)return;const C=It(Mt(String(p.id)));let w=Et(c.height),D=Et(c["building:levels"]);!isFinite(D)&&isFinite(w)&&(D=Math.max(1,Math.round(w/3.2))),isFinite(D)||(D=In(c,m,C));const L=eo(c,D,isFinite(w)?w:0);isFinite(w)||(w=D*(L==="res"||L==="house"?2.95:3.8)+(L==="house"?1.2:.6));const G=eo(c,D,w),$=R.filter(Z=>lt(Z[0][0],Z[0][1],I));a.buildings.push({ring:I,holes:$,h:Math.min(w,620),base:0,kind:G,levels:D,name:c["name:ko"]||c.name||"",id:p.id})});continue}if(c.highway&&p.type==="way"&&P&&P.length>1){if(ya(c)||c.area==="yes"||c.highway==="service"&&/^(parking_aisle|driveway|drive-through)$/.test(c.service||""))continue;let S=c.highway.endsWith("_link")?"link":c.highway;const R=Ta[S];if(!R)continue;const I=c.oneway==="yes"||c.oneway==="1"||S==="motorway"||c.junction==="roundabout";let m=parseInt(c.lanes,10);m>0||(m=I&&R.lanes>=4?Math.round(R.lanes/2):R.lanes);let y=Et(c.width);y>=3&&y<=70||(y=m*R.lw);const C={pts:P,w:y,lanes:m,kind:S,oneway:I,sw:R.sw,bridge:Pa(c),name:c["name:ko"]||c.name||"",nodes:p.nodes||null,rank:R.rank,layer:Et(c.layer)||0};h.push(C),p.nodes&&R.rank>=2&&p.nodes.forEach((w,D)=>{const L=u.get(w)||[];L.push([h.length-1,D]),u.set(w,L)});continue}if(c.railway&&p.type==="way"&&P&&P.length>1){if(ya(c))continue;a.rails.push({pts:P,bridge:Pa(c),kind:c.railway});continue}if(c.natural==="coastline"&&p.type==="way"&&P&&P.length>1){d.push(P);continue}if((c.waterway==="stream"||c.waterway==="canal")&&p.type==="way"&&P&&!ya(c)){a.streams.push({pts:P,w:Math.min(30,Et(c.width)||(c.waterway==="canal"?10:6)),name:c.name||""});continue}const z=c.natural==="water"||c.waterway==="riverbank",U=/^(park|garden|golf_course|pitch|playground)$/.test(c.leisure||"")||/^(forest|grass|recreation_ground|meadow|cemetery|village_green)$/.test(c.landuse||"")||/^(wood|scrub|grassland)$/.test(c.natural||"");if(z||U){const{outer:S,inner:R}=N();S.forEach(I=>{const m=Ja(I,r);if(m.length<3)return;const y=R.filter(C=>lt(C[0][0],C[0][1],I)).map(C=>Ja(C,r)).filter(C=>C.length>=3);z?a.water.push({outer:m,holes:y,name:c["name:ko"]||c.name||""}):a.green.push({outer:m,holes:y,kind:Fn(c),name:c["name:ko"]||c.name||""})})}}const M=p=>p.map(([c,b])=>[Math.abs(c)>r-.01?Math.sign(c)*24e3:c,Math.abs(b)>r-.01?Math.sign(b)*24e3:b]);d.length&&Nn(d,r).forEach(p=>a.water.push({outer:M(p.outer),holes:p.holes,name:"바다",sea:!0})),a.roads=h;const E=[];return u.forEach(p=>{if(p.length<2)return;const c=[];let b=null;p.forEach(([P,N])=>{const z=h[P];b=z.pts[N],[N-1,N+1].forEach(U=>{if(U<0||U>=z.pts.length)return;const S=z.pts[U],R=Math.hypot(S[0]-b[0],S[1]-b[1])||1;c.push({dx:(S[0]-b[0])/R,dz:(S[1]-b[1])/R,w:z.w,rank:z.rank,len:R,bridge:z.bridge})})}),c.length>=3&&!c.some(P=>P.bridge)&&E.push({x:b[0],z:b[1],arms:c})}),a.crossings=E,On(a),a}function On(o){const e=[],a=o.water.filter(s=>s.name).map(s=>({w:s,a:Math.abs(Sa(s.outer))})).sort((s,i)=>i.a-s.a),t=new Set;a.slice(0,4).forEach(({w:s})=>{if(t.has(s.name))return;t.add(s.name);const i=s.outer.filter(u=>Math.hypot(u[0],u[1])<1500),r=i.length>3?wt(i):wt(s.outer);lt(r[0],r[1],s.outer)&&e.push({x:r[0],y:0,z:r[1],text:s.name,cls:"water"})});const n=new Set;o.roads.filter(s=>s.name&&s.rank>=6&&!s.bridge).map(s=>{const i=s.pts[Math.floor(s.pts.length/2)];return{r:s,m:i,d:Math.hypot(i[0],i[1])}}).sort((s,i)=>s.d-i.d).forEach(({r:s,m:i,d:r})=>{n.has(s.name)||r>1300||n.size>=6||(n.add(s.name),e.push({x:i[0],y:2,z:i[1],text:s.name,cls:"far"}))}),o.roads.filter(s=>s.name&&s.bridge&&s.rank>=6).forEach(s=>{if(n.has(s.name))return;n.add(s.name);const i=s.pts[Math.floor(s.pts.length/2)];Math.hypot(i[0],i[1])<2400&&e.push({x:i[0],y:12,z:i[1],text:s.name,cls:"far"})}),o.green.filter(s=>s.name&&s.kind!=="pitch").map(s=>({g:s,a:Math.abs(Sa(s.outer)),c:wt(s.outer)})).filter(s=>s.a>4e4&&Math.hypot(s.c[0],s.c[1])<1800).sort((s,i)=>i.a-s.a).slice(0,4).forEach(({g:s,c:i})=>e.push({x:i[0],y:4,z:i[1],text:s.name,cls:"far"})),o.peaks.filter(s=>s.name).forEach(s=>e.push({x:s.x,y:s.h,z:s.z,text:s.name,cls:"far"})),o.buildings.filter(s=>s.name&&s.h>110).sort((s,i)=>i.h-s.h).slice(0,4).forEach(s=>{const i=wt(s.ring);e.push({x:i[0],y:s.h,z:i[1],text:s.name,cls:"far"})}),o.labels=e}const ct=new Map,Nt=new Map,Dt=new Map,to=new WeakMap,ca=o=>o.lat.toFixed(5)+","+o.lng.toFixed(5),Aa=o=>[o.SITE.u0,o.SITE.u1,o.SITE.v0,o.SITE.v1].map(Math.round).join(",")+":"+o.rotDeg+":"+(o.off?o.off.map(Math.round).join(","):"0,0");function Ns(o){const e="fb:"+o.key+":"+Aa(o);return ct.has(e)||ct.set(e,aa(o.key==="yongsan"?Ho(o):wo("none"),o)),ct.get(e)}function Un(o,e={}){const a=ca(o),t=Nt.get(a)||{};if(t.full)return Promise.resolve(t.full);if(t.near&&e.onNear&&e.onNear(t.near),e.cacheOnly&&t.near)return Promise.resolve(t.near);const n=!e.signal&&!e.cacheOnly;if(n&&Dt.has(a)){const r=Dt.get(a);return e.onNear&&r.nearCbs.push(e.onNear),r.promise}const s=e.onNear&&!t.near?[e.onNear]:[],i=zn(o,{onStep:e.onStep,signal:e.signal,cacheOnly:e.cacheOnly,onNear:r=>{const u=Nt.get(a)||{};u.near||(u.near=r,Nt.set(a,u),s.forEach(h=>{try{h(r)}catch{}}))}}).then(r=>{const u=Nt.get(a)||{};return r.partial?u.near=u.near||r:u.full=r,Nt.set(a,u),r}).finally(()=>{Dt.get(a)&&Dt.get(a).promise===i&&Dt.delete(a)});return n&&Dt.set(a,{promise:i,nearCbs:s}),i}const Ln=o=>{const e=Nt.get(ca(o));return e&&(e.full||e.near)||null};async function Is(o,e={}){const a=o.site,t="osm:"+ca(a)+":"+Aa(o);if(ct.has(t)&&!ct.get(t).partial)return ct.get(t);const n=await Un(a,{...e,onNear:e.onNear?i=>e.onNear(aa({...i},o),i):null}),s=aa({...n},o);return ct.set(t,s),s}const Fs=o=>{const e="osm:"+ca(o.site)+":"+Aa(o),a=ct.get(e),t=Ln(o.site);if(a&&(!a.partial||!t||t.partial))return a;if(!t)return null;const n=aa({...t},o);return ct.set(e,n),n};function Os(o,e){let a=to.get(o);return a||(a=new Map,to.set(o,a)),a.has(e)||a.set(e,Vo(o,e,300)),a.get(e)}const ao={type:"change"},wa={type:"start"},oo={type:"end"},Xt=new Yo,no=new Zo,Gn=Math.cos(70*Xo.DEG2RAD);class Us extends Bo{constructor(e,a){super(),this.object=e,this.domElement=a,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new ee,this.cursor=new ee,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:kt.ROTATE,MIDDLE:kt.DOLLY,RIGHT:kt.PAN},this.touches={ONE:_t.ROTATE,TWO:_t.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return r.phi},this.getAzimuthalAngle=function(){return r.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(f){f.addEventListener("keydown",Xe),this._domElementKeyEvents=f},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",Xe),this._domElementKeyEvents=null},this.saveState=function(){t.target0.copy(t.target),t.position0.copy(t.object.position),t.zoom0=t.object.zoom},this.reset=function(){t.target.copy(t.target0),t.object.position.copy(t.position0),t.object.zoom=t.zoom0,t.object.updateProjectionMatrix(),t.dispatchEvent(ao),t.update(),s=n.NONE},this.update=function(){const f=new ee,j=new oa().setFromUnitVectors(e.up,new ee(0,1,0)),q=j.clone().invert(),Q=new ee,ue=new oa,we=new ee,re=2*Math.PI;return function(Ke=null){const Re=t.object.position;f.copy(Re).sub(t.target),f.applyQuaternion(j),r.setFromVector3(f),t.autoRotate&&s===n.NONE&&D(C(Ke)),t.enableDamping?(r.theta+=u.theta*t.dampingFactor,r.phi+=u.phi*t.dampingFactor):(r.theta+=u.theta,r.phi+=u.phi);let Le=t.minAzimuthAngle,ze=t.maxAzimuthAngle;isFinite(Le)&&isFinite(ze)&&(Le<-Math.PI?Le+=re:Le>Math.PI&&(Le-=re),ze<-Math.PI?ze+=re:ze>Math.PI&&(ze-=re),Le<=ze?r.theta=Math.max(Le,Math.min(ze,r.theta)):r.theta=r.theta>(Le+ze)/2?Math.max(Le,r.theta):Math.min(ze,r.theta)),r.phi=Math.max(t.minPolarAngle,Math.min(t.maxPolarAngle,r.phi)),r.makeSafe(),t.enableDamping===!0?t.target.addScaledVector(d,t.dampingFactor):t.target.add(d),t.target.sub(t.cursor),t.target.clampLength(t.minTargetRadius,t.maxTargetRadius),t.target.add(t.cursor),t.zoomToCursor&&I||t.object.isOrthographicCamera?r.radius=ae(r.radius):r.radius=ae(r.radius*h),f.setFromSpherical(r),f.applyQuaternion(q),Re.copy(t.target).add(f),t.object.lookAt(t.target),t.enableDamping===!0?(u.theta*=1-t.dampingFactor,u.phi*=1-t.dampingFactor,d.multiplyScalar(1-t.dampingFactor)):(u.set(0,0,0),d.set(0,0,0));let bt=!1;if(t.zoomToCursor&&I){let Pt=null;if(t.object.isPerspectiveCamera){const qe=f.length();Pt=ae(qe*h);const pt=qe-Pt;t.object.position.addScaledVector(S,pt),t.object.updateMatrixWorld()}else if(t.object.isOrthographicCamera){const qe=new ee(R.x,R.y,0);qe.unproject(t.object),t.object.zoom=Math.max(t.minZoom,Math.min(t.maxZoom,t.object.zoom/h)),t.object.updateProjectionMatrix(),bt=!0;const pt=new ee(R.x,R.y,0);pt.unproject(t.object),t.object.position.sub(pt).add(qe),t.object.updateMatrixWorld(),Pt=f.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),t.zoomToCursor=!1;Pt!==null&&(this.screenSpacePanning?t.target.set(0,0,-1).transformDirection(t.object.matrix).multiplyScalar(Pt).add(t.object.position):(Xt.origin.copy(t.object.position),Xt.direction.set(0,0,-1).transformDirection(t.object.matrix),Math.abs(t.object.up.dot(Xt.direction))<Gn?e.lookAt(t.target):(no.setFromNormalAndCoplanarPoint(t.object.up,t.target),Xt.intersectPlane(no,t.target))))}else t.object.isOrthographicCamera&&(t.object.zoom=Math.max(t.minZoom,Math.min(t.maxZoom,t.object.zoom/h)),t.object.updateProjectionMatrix(),bt=!0);return h=1,I=!1,bt||Q.distanceToSquared(t.object.position)>i||8*(1-ue.dot(t.object.quaternion))>i||we.distanceToSquared(t.target)>0?(t.dispatchEvent(ao),Q.copy(t.object.position),ue.copy(t.object.quaternion),we.copy(t.target),!0):!1}}(),this.dispose=function(){t.domElement.removeEventListener("contextmenu",mt),t.domElement.removeEventListener("pointerdown",Ye),t.domElement.removeEventListener("pointercancel",Oe),t.domElement.removeEventListener("wheel",nt),t.domElement.removeEventListener("pointermove",je),t.domElement.removeEventListener("pointerup",Oe),t._domElementKeyEvents!==null&&(t._domElementKeyEvents.removeEventListener("keydown",Xe),t._domElementKeyEvents=null)};const t=this,n={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6};let s=n.NONE;const i=1e-6,r=new Va,u=new Va;let h=1;const d=new ee,M=new le,E=new le,p=new le,c=new le,b=new le,P=new le,N=new le,z=new le,U=new le,S=new ee,R=new le;let I=!1;const m=[],y={};function C(f){return f!==null?2*Math.PI/60*t.autoRotateSpeed*f:2*Math.PI/60/60*t.autoRotateSpeed}function w(f){const j=Math.abs(f)/(100*(window.devicePixelRatio|0));return Math.pow(.95,t.zoomSpeed*j)}function D(f){u.theta-=f}function L(f){u.phi-=f}const G=function(){const f=new ee;return function(q,Q){f.setFromMatrixColumn(Q,0),f.multiplyScalar(-q),d.add(f)}}(),$=function(){const f=new ee;return function(q,Q){t.screenSpacePanning===!0?f.setFromMatrixColumn(Q,1):(f.setFromMatrixColumn(Q,0),f.crossVectors(t.object.up,f)),f.multiplyScalar(q),d.add(f)}}(),Z=function(){const f=new ee;return function(q,Q){const ue=t.domElement;if(t.object.isPerspectiveCamera){const we=t.object.position;f.copy(we).sub(t.target);let re=f.length();re*=Math.tan(t.object.fov/2*Math.PI/180),G(2*q*re/ue.clientHeight,t.object.matrix),$(2*Q*re/ue.clientHeight,t.object.matrix)}else t.object.isOrthographicCamera?(G(q*(t.object.right-t.object.left)/t.object.zoom/ue.clientWidth,t.object.matrix),$(Q*(t.object.top-t.object.bottom)/t.object.zoom/ue.clientHeight,t.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),t.enablePan=!1)}}();function ie(f){t.object.isPerspectiveCamera||t.object.isOrthographicCamera?h/=f:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),t.enableZoom=!1)}function fe(f){t.object.isPerspectiveCamera||t.object.isOrthographicCamera?h*=f:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),t.enableZoom=!1)}function Ie(f,j){if(!t.zoomToCursor)return;I=!0;const q=t.domElement.getBoundingClientRect(),Q=f-q.left,ue=j-q.top,we=q.width,re=q.height;R.x=Q/we*2-1,R.y=-(ue/re)*2+1,S.set(R.x,R.y,1).unproject(t.object).sub(t.object.position).normalize()}function ae(f){return Math.max(t.minDistance,Math.min(t.maxDistance,f))}function _e(f){M.set(f.clientX,f.clientY)}function Te(f){Ie(f.clientX,f.clientX),N.set(f.clientX,f.clientY)}function me(f){c.set(f.clientX,f.clientY)}function We(f){E.set(f.clientX,f.clientY),p.subVectors(E,M).multiplyScalar(t.rotateSpeed);const j=t.domElement;D(2*Math.PI*p.x/j.clientHeight),L(2*Math.PI*p.y/j.clientHeight),M.copy(E),t.update()}function $e(f){z.set(f.clientX,f.clientY),U.subVectors(z,N),U.y>0?ie(w(U.y)):U.y<0&&fe(w(U.y)),N.copy(z),t.update()}function Ge(f){b.set(f.clientX,f.clientY),P.subVectors(b,c).multiplyScalar(t.panSpeed),Z(P.x,P.y),c.copy(b),t.update()}function tt(f){Ie(f.clientX,f.clientY),f.deltaY<0?fe(w(f.deltaY)):f.deltaY>0&&ie(w(f.deltaY)),t.update()}function De(f){let j=!1;switch(f.code){case t.keys.UP:f.ctrlKey||f.metaKey||f.shiftKey?L(2*Math.PI*t.rotateSpeed/t.domElement.clientHeight):Z(0,t.keyPanSpeed),j=!0;break;case t.keys.BOTTOM:f.ctrlKey||f.metaKey||f.shiftKey?L(-2*Math.PI*t.rotateSpeed/t.domElement.clientHeight):Z(0,-t.keyPanSpeed),j=!0;break;case t.keys.LEFT:f.ctrlKey||f.metaKey||f.shiftKey?D(2*Math.PI*t.rotateSpeed/t.domElement.clientHeight):Z(t.keyPanSpeed,0),j=!0;break;case t.keys.RIGHT:f.ctrlKey||f.metaKey||f.shiftKey?D(-2*Math.PI*t.rotateSpeed/t.domElement.clientHeight):Z(-t.keyPanSpeed,0),j=!0;break}j&&(f.preventDefault(),t.update())}function Ae(f){if(m.length===1)M.set(f.pageX,f.pageY);else{const j=ye(f),q=.5*(f.pageX+j.x),Q=.5*(f.pageY+j.y);M.set(q,Q)}}function Se(f){if(m.length===1)c.set(f.pageX,f.pageY);else{const j=ye(f),q=.5*(f.pageX+j.x),Q=.5*(f.pageY+j.y);c.set(q,Q)}}function ne(f){const j=ye(f),q=f.pageX-j.x,Q=f.pageY-j.y,ue=Math.sqrt(q*q+Q*Q);N.set(0,ue)}function at(f){t.enableZoom&&ne(f),t.enablePan&&Se(f)}function ft(f){t.enableZoom&&ne(f),t.enableRotate&&Ae(f)}function Fe(f){if(m.length==1)E.set(f.pageX,f.pageY);else{const q=ye(f),Q=.5*(f.pageX+q.x),ue=.5*(f.pageY+q.y);E.set(Q,ue)}p.subVectors(E,M).multiplyScalar(t.rotateSpeed);const j=t.domElement;D(2*Math.PI*p.x/j.clientHeight),L(2*Math.PI*p.y/j.clientHeight),M.copy(E)}function ot(f){if(m.length===1)b.set(f.pageX,f.pageY);else{const j=ye(f),q=.5*(f.pageX+j.x),Q=.5*(f.pageY+j.y);b.set(q,Q)}P.subVectors(b,c).multiplyScalar(t.panSpeed),Z(P.x,P.y),c.copy(b)}function Be(f){const j=ye(f),q=f.pageX-j.x,Q=f.pageY-j.y,ue=Math.sqrt(q*q+Q*Q);z.set(0,ue),U.set(0,Math.pow(z.y/N.y,t.zoomSpeed)),ie(U.y),N.copy(z);const we=(f.pageX+j.x)*.5,re=(f.pageY+j.y)*.5;Ie(we,re)}function xt(f){t.enableZoom&&Be(f),t.enablePan&&ot(f)}function ut(f){t.enableZoom&&Be(f),t.enableRotate&&Fe(f)}function Ye(f){t.enabled!==!1&&(m.length===0&&(t.domElement.setPointerCapture(f.pointerId),t.domElement.addEventListener("pointermove",je),t.domElement.addEventListener("pointerup",Oe)),Ue(f),f.pointerType==="touch"?ht(f):Ze(f))}function je(f){t.enabled!==!1&&(f.pointerType==="touch"?dt(f):He(f))}function Oe(f){pe(f),m.length===0&&(t.domElement.releasePointerCapture(f.pointerId),t.domElement.removeEventListener("pointermove",je),t.domElement.removeEventListener("pointerup",Oe)),t.dispatchEvent(oo),s=n.NONE}function Ze(f){let j;switch(f.button){case 0:j=t.mouseButtons.LEFT;break;case 1:j=t.mouseButtons.MIDDLE;break;case 2:j=t.mouseButtons.RIGHT;break;default:j=-1}switch(j){case kt.DOLLY:if(t.enableZoom===!1)return;Te(f),s=n.DOLLY;break;case kt.ROTATE:if(f.ctrlKey||f.metaKey||f.shiftKey){if(t.enablePan===!1)return;me(f),s=n.PAN}else{if(t.enableRotate===!1)return;_e(f),s=n.ROTATE}break;case kt.PAN:if(f.ctrlKey||f.metaKey||f.shiftKey){if(t.enableRotate===!1)return;_e(f),s=n.ROTATE}else{if(t.enablePan===!1)return;me(f),s=n.PAN}break;default:s=n.NONE}s!==n.NONE&&t.dispatchEvent(wa)}function He(f){switch(s){case n.ROTATE:if(t.enableRotate===!1)return;We(f);break;case n.DOLLY:if(t.enableZoom===!1)return;$e(f);break;case n.PAN:if(t.enablePan===!1)return;Ge(f);break}}function nt(f){t.enabled===!1||t.enableZoom===!1||s!==n.NONE||(f.preventDefault(),t.dispatchEvent(wa),tt(f),t.dispatchEvent(oo))}function Xe(f){t.enabled===!1||t.enablePan===!1||De(f)}function ht(f){switch(Me(f),m.length){case 1:switch(t.touches.ONE){case _t.ROTATE:if(t.enableRotate===!1)return;Ae(f),s=n.TOUCH_ROTATE;break;case _t.PAN:if(t.enablePan===!1)return;Se(f),s=n.TOUCH_PAN;break;default:s=n.NONE}break;case 2:switch(t.touches.TWO){case _t.DOLLY_PAN:if(t.enableZoom===!1&&t.enablePan===!1)return;at(f),s=n.TOUCH_DOLLY_PAN;break;case _t.DOLLY_ROTATE:if(t.enableZoom===!1&&t.enableRotate===!1)return;ft(f),s=n.TOUCH_DOLLY_ROTATE;break;default:s=n.NONE}break;default:s=n.NONE}s!==n.NONE&&t.dispatchEvent(wa)}function dt(f){switch(Me(f),s){case n.TOUCH_ROTATE:if(t.enableRotate===!1)return;Fe(f),t.update();break;case n.TOUCH_PAN:if(t.enablePan===!1)return;ot(f),t.update();break;case n.TOUCH_DOLLY_PAN:if(t.enableZoom===!1&&t.enablePan===!1)return;xt(f),t.update();break;case n.TOUCH_DOLLY_ROTATE:if(t.enableZoom===!1&&t.enableRotate===!1)return;ut(f),t.update();break;default:s=n.NONE}}function mt(f){t.enabled!==!1&&f.preventDefault()}function Ue(f){m.push(f.pointerId)}function pe(f){delete y[f.pointerId];for(let j=0;j<m.length;j++)if(m[j]==f.pointerId){m.splice(j,1);return}}function Me(f){let j=y[f.pointerId];j===void 0&&(j=new le,y[f.pointerId]=j),j.set(f.pageX,f.pageY)}function ye(f){const j=f.pointerId===m[0]?m[1]:m[0];return y[j]}t.domElement.addEventListener("contextmenu",mt),t.domElement.addEventListener("pointerdown",Ye),t.domElement.addEventListener("pointercancel",Oe),t.domElement.addEventListener("wheel",nt,{passive:!1}),this.update()}}function jn(o,e=!1){const a=o[0].index!==null,t=new Set(Object.keys(o[0].attributes)),n=new Set(Object.keys(o[0].morphAttributes)),s={},i={},r=o[0].morphTargetsRelative,u=new ra;let h=0;for(let d=0;d<o.length;++d){const M=o[d];let E=0;if(a!==(M.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in M.attributes){if(!t.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(M.attributes[p]),E++}if(E!==t.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(r!==M.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in M.morphAttributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;i[p]===void 0&&(i[p]=[]),i[p].push(M.morphAttributes[p])}if(e){let p;if(a)p=M.index.count;else if(M.attributes.position!==void 0)p=M.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;u.addGroup(h,p,d),h+=p}}if(a){let d=0;const M=[];for(let E=0;E<o.length;++E){const p=o[E].index;for(let c=0;c<p.count;++c)M.push(p.getX(c)+d);d+=o[E].attributes.position.count}u.setIndex(M)}for(const d in s){const M=so(s[d]);if(!M)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;u.setAttribute(d,M)}for(const d in i){const M=i[d][0].length;if(M===0)break;u.morphAttributes=u.morphAttributes||{},u.morphAttributes[d]=[];for(let E=0;E<M;++E){const p=[];for(let b=0;b<i[d].length;++b)p.push(i[d][b][E]);const c=so(p);if(!c)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;u.morphAttributes[d].push(c)}}return u}function so(o){let e,a,t,n=-1,s=0;for(let h=0;h<o.length;++h){const d=o[h];if(d.isInterleavedBufferAttribute)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. InterleavedBufferAttributes are not supported."),null;if(e===void 0&&(e=d.array.constructor),e!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(a===void 0&&(a=d.itemSize),a!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(t===void 0&&(t=d.normalized),t!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(n===-1&&(n=d.gpuType),n!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=d.array.length}const i=new e(s);let r=0;for(let h=0;h<o.length;++h)i.set(o[h].array,r),r+=o[h].array.length;const u=new xo(i,a,t);return n!==void 0&&(u.gpuType=n),u}const At={none:0,res:1,curtain:2,store:3,punched:4,louvre:5,house:6,ind:7},Hn={uGlass:{value:new ve(9413550)},uGlassP:{value:new ve(5206152)},uFilm:{value:new ve(9422784)},uInterior:{value:new ve(15854297)},uLit:{value:new ve(16764810)},uNight:{value:0},uFrame:{value:new ve(4869456)}},Vn=`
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
// 간판: 상가 층 간판 띠 + 상업 건물 1~3층 세로·가로 간판 (색 판 + 흰 글자 덩어리). 반환 rgb, a
vec4 signMask(vec2 m, float pat, float fh, float sd, vec2 fw) {
  if (pat < 0.5 || pat > 6.5 || (pat > 4.5 && pat < 5.5)) return vec4(0.0);
  float fl = floor(m.y / fh); float y = m.y - fl * fh;
  float v2 = fract(sd * 3.71 + 0.37), v4 = fract(sd * 5.31 + 0.19);
  bool store = fl < 0.5 && ((pat > 3.5 && pat < 4.5 && v2 < 0.62) || (pat > 0.5 && pat < 1.5 && v2 < 0.22) || (pat > 5.5 && pat < 6.5 && v2 < 0.2) || (pat > 2.5 && pat < 3.5));
  bool tenant = pat > 3.5 && pat < 4.5 && fl > 0.5 && fl < 3.5 && v4 < 0.7; // 근린상가 2~4층: 학원·병원·부동산 간판
  if (!store && !tenant) return vec4(0.0);
  float bay = store ? 3.0 + 1.6 * fract(sd * 11.9 + 0.73) : 4.0 + 2.0 * v4;
  float cell = floor(m.x / bay), u = m.x - cell * bay;
  float h = fh21(vec2(cell, fl) + sd * 5.7);
  if (tenant && h < 0.35) return vec4(0.0);
  float a; vec2 tq;
  if (store) { a = fbox(y, fh - 0.92, fh - 0.12, fw.y) * fbox(u, 0.15, bay - 0.15, fw.x); tq = vec2(u - 0.15, y - (fh - 0.92)); }
  else if (h > 0.72) { a = fbox(u, bay * 0.5 - 0.35, bay * 0.5 + 0.35, fw.x) * fbox(y, 0.3, fh - 0.25, fw.y); tq = vec2(u - bay * 0.5 + 0.35, y - 0.3); } // 세로 간판
  else { a = fbox(y, fh * 0.62, fh - 0.2, fw.y) * fbox(u, 0.2, bay - 0.2, fw.x); tq = vec2(u - 0.2, y - fh * 0.62); }
  if (a < 0.01) return vec4(0.0);
  float c = fh21(vec2(cell * 1.7, fl + 3.1) + sd);
  vec3 col = c < 0.18 ? vec3(0.78, 0.1, 0.14) : c < 0.34 ? vec3(0.12, 0.36, 0.7) : c < 0.48 ? vec3(0.05, 0.45, 0.32) : c < 0.6 ? vec3(0.93, 0.66, 0.12) : c < 0.72 ? vec3(0.94, 0.93, 0.9) : c < 0.84 ? vec3(0.45, 0.25, 0.55) : vec3(0.12, 0.12, 0.13);
  vec3 ink = c > 0.6 && c < 0.72 ? vec3(0.15, 0.2, 0.55) : vec3(0.97);
  // 글자 덩어리: 0.55m 칸에 획 모양 상자들
  vec2 q = tq / 0.55; vec2 ci = floor(q), cf = fract(q);
  float ch = step(0.3, fh21(ci + vec2(cell, fl) * 3.3 + sd)) * fbox(cf.x, 0.14, 0.86, 0.05) * fbox(cf.y, 0.18, 0.82, 0.05);
  float stroke = max(fbox(cf.y, 0.45, 0.58, 0.04), step(0.5, fh21(ci * 1.3 + sd)) * fbox(cf.x, 0.42, 0.56, 0.04));
  float t = ch * stroke * step(0.5, ci.x) * step(ci.x, floor((store ? bay - 0.3 : bay) / 0.55) - 1.5);
  float far = clamp(max(fw.x, fw.y) * 6.0, 0.0, 1.0);
  return vec4(mix(mix(col, ink, t), mix(col, ink, 0.25), far), a);
}
// 세월: 창 밑 빗물 자국 · 아래쪽 때 · 칠 얼룩 · 옥상 밑 검은 줄. 반환 0(새것)~1(어둡게)
float ageMask(vec2 m, float fh, float sd) {
  float age = fract(sd * 13.37 + 0.21); age = age * age;
  float col = fh21(vec2(floor(m.x / 0.9), sd * 3.0));
  float streak = step(0.55, col) * smoothstep(0.0, 1.0, fract(m.y / fh)) * (0.5 + 0.5 * fh21(vec2(floor(m.x / 0.3), floor(m.y / fh))));
  float blot = smoothstep(0.55, 0.9, fh21(floor(m / vec2(5.0, 3.5)) + sd * 1.3)) * 0.6;
  float ground = 1.0 - smoothstep(0.0, 1.6, m.y);
  return clamp(age * (streak * 0.55 + blot) + ground * 0.6, 0.0, 1.0);
}
`,Wn=`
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
    #ifndef FAC_PROJECT
    if (st < 4.5) {
      // 오래된 건물: 빗물 자국·때·얼룩 (유리는 덜)
      float ag = ageMask(vFm.xy, max(vFac.y, 2.5), vFac.w) * vFm.z;
      col *= 1.0 - ag * mix(0.22, 0.06, clamp(FM.x, 0.0, 1.0));
      col = mix(col, col * vec3(1.02, 0.98, 0.9), ag * 0.4);
      vec4 SG = signMask(vFm.xy, vFac.x, max(vFac.y, 2.5), vFac.w, fwidth(vFm.xy)) * vFm.z;
      col = mix(col, SG.rgb, SG.a);
      totalEmissiveRadiance += SG.rgb * SG.a * (0.06 + uNight * 0.9);
      FM.x *= 1.0 - SG.a;
    }
    #endif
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
`;function $n(o={},{instanced:e=!0,project:a=!1}={}){const t=new la({roughness:.86,metalness:0,...o});return t.onBeforeCompile=n=>{Object.assign(n.uniforms,Hn);const s=e?`attribute vec4 iFac;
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
    `;n.vertexShader=s+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
`+i),n.fragmentShader=`varying vec3 vFm;
varying vec4 vFac;
`+Vn+n.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
`+Wn).replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
#if defined( RE_IndirectSpecular )
`+(a?"radiance *= mix(1.0, mix(0.9, 3.2, pow(1.0 - clamp(dot(geometryNormal, geometryViewDir), 0.0, 1.0), 2.0)), facGlass);":"radiance *= mix(1.0, 2.6, facGlass);")+`
#endif`),a&&(n.fragmentShader=`#define FAC_PROJECT
`+n.fragmentShader)},t.extensions={derivatives:!0},t.customProgramCacheKey=()=>"facade-"+(e?"i":"v")+(a?"p":""),t}const et=(o={},e=.9,a=0)=>new la({roughness:e,metalness:a,...o}),Co={value:0},Bn=typeof performance<"u"?performance.now():0;function Ls(o){Co.value=((typeof performance<"u"?performance.now():0)-Bn)/1e3}function Yn(o,e=1600,a=768){if(typeof document>"u"||!o.length)return null;const t=a/(2*e),n=c=>(c+e)*t,s=c=>{const b=document.createElement("canvas");b.width=b.height=a;const P=b.getContext("2d",{willReadFrequently:!0});P.fillStyle="#000",P.fillRect(0,0,a,a),P.fillStyle="#fff",c.forEach(U=>{P.beginPath(),[U.outer,...U.holes||[]].forEach(S=>{S.forEach(([R,I],m)=>m?P.lineTo(n(R),n(I)):P.moveTo(n(R),n(I))),P.closePath()}),P.fill("evenodd")});const N=P.getImageData(0,0,a,a).data,z=new Float32Array(a*a);for(let U=0;U<a*a;U++)z[U]=N[U*4]/255;return z},i=s(o);if(!i.some(c=>c>.5))return null;const u=o.some(c=>c.sea)?s(o.filter(c=>c.sea)):null,h=i.map(c=>1-c),d=io(h,a,Math.max(2,Math.round(10*t))),M=io(h,a,Math.max(4,Math.round(70*t))),E=new Uint8Array(a*a*4);for(let c=0;c<a*a;c++)E[c*4]=u?Math.min(255,u[c]*d[c]*2.2*255):0,E[c*4+1]=Math.min(255,i[c]*M[c]*2.2*255),E[c*4+2]=i[c]*255,E[c*4+3]=255;const p=new _a(E,a,a,bo);return p.magFilter=Wa,p.minFilter=Wa,p.needsUpdate=!0,{tex:p,H:e}}function io(o,e,a){let t=Float32Array.from(o),n=new Float32Array(e*e);for(let s=0;s<3;s++){for(let i=0;i<e;i++){let r=0;const u=i*e;for(let h=-a;h<=a;h++)r+=t[u+Math.min(e-1,Math.max(0,h))];for(let h=0;h<e;h++)n[u+h]=r/(2*a+1),r+=t[u+Math.min(e-1,h+a+1)]-t[u+Math.max(0,h-a)]}for(let i=0;i<e;i++){let r=0;for(let u=-a;u<=a;u++)r+=n[Math.min(e-1,Math.max(0,u))*e+i];for(let u=0;u<e;u++)t[u*e+i]=r/(2*a+1),r+=n[Math.min(e-1,u+a+1)*e+i]-n[Math.max(0,u-a)*e+i]}}return t}function ko(o,e={}){const a=e.shore||null,t=e.flow||[.011,.006],n=e.still?.35:1,s=e.world?`(vWW * ${e.world.toFixed(5)})`:"vNormalMapUv";return o.onBeforeCompile=i=>{i.uniforms.uWT=Co,i.uniforms.uFlow={value:new le(t[0]*n,t[1]*n)},a&&(i.uniforms.uShore={value:a.tex},i.uniforms.uShoreH={value:a.H}),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
  ( texture2D( normalMap, ${s} + uWT * uFlow ).xyz * 2.0 - 1.0 ) +
  ( texture2D( normalMap, ${s} * 1.73 + vec2( 0.37, 0.11 ) - uWT * uFlow.yx * vec2( 0.4, 1.9 ) ).xyz * 2.0 - 1.0 ) * 0.75 +
  ( texture2D( normalMap, ${s} * 0.27 + vec2( 0.61, 0.23 ) + uWT * uFlow * 0.22 ).xyz * 2.0 - 1.0 ) * 0.6 );`)},o.customProgramCacheKey=()=>`water${a?"S":""}${e.world||""}`,o.needsUpdate=!0,o}let Rt=null;function Zn(){if(Rt||typeof document>"u")return Rt;const o=256,e=document.createElement("canvas");e.width=e.height=o;const a=e.getContext("2d"),t=a.createImageData(o,o),n=new Float32Array(o*o),s=[[3,1,.5],[1,4,.35],[-5,2,.22],[7,-3,.15],[2,9,.1],[-11,-6,.06]];for(let i=0;i<o;i++)for(let r=0;r<o;r++){let u=0;s.forEach(([h,d,M],E)=>{u+=M*Math.sin((h*r+d*i)/o*Math.PI*2+E*1.7)}),n[i*o+r]=u}for(let i=0;i<o;i++)for(let r=0;r<o;r++){const u=n[i*o+(r+1)%o]-n[i*o+(r-1+o)%o],h=n[(i+1)%o*o+r]-n[(i-1+o)%o*o+r],d=Math.hypot(u*6,h*6,1),M=(i*o+r)*4;t.data[M]=(-u*6/d*.5+.5)*255,t.data[M+1]=(-h*6/d*.5+.5)*255,t.data[M+2]=(1/d*.5+.5)*255,t.data[M+3]=255}return a.putImageData(t,0,0),Rt=new Da(e),Rt.wrapS=Rt.wrapT=Ft,Rt}function Gs(o=4157318,e={}){const a=new la({color:o,roughness:e.rough??.12,metalness:.05,normalMap:Zn(),normalScale:new le(e.ns??.35,e.ns??.35),transparent:e.opacity!=null,opacity:e.opacity??1,depthWrite:e.opacity==null});return ko(a,{world:e.scale||1/6,still:e.still!==!1,flow:e.flow})}const Xn=`
float nzH(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float nzV(vec2 p) {
  vec2 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f);
  return mix(mix(nzH(i), nzH(i + vec2(1.0, 0.0)), u.x), mix(nzH(i + vec2(0.0, 1.0)), nzH(i + vec2(1.0, 1.0)), u.x), u.y);
}
float nzF(vec2 p) { return nzV(p) * 0.5 + nzV(p * 2.03 + 17.1) * 0.3 + nzV(p * 4.11 + 41.7) * 0.2; }
`;function xa(o,e=.16,a=.05){const t=o.onBeforeCompile,n=t&&o.customProgramCacheKey?o.customProgramCacheKey():"";return o.onBeforeCompile=(s,i)=>{t&&t(s,i),s.uniforms.uGdK={value:e},s.uniforms.uGdH={value:a},s.vertexShader=`varying vec3 vGdW;
`+s.vertexShader.replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
 vGdW = (modelMatrix * vec4(transformed, 1.0)).xyz;`),s.fragmentShader=`uniform float uGdK;
uniform float uGdH;
varying vec3 vGdW;
`+Xn+s.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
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
      }`)},o.customProgramCacheKey=()=>n+"|gd"+e+"|"+a,o}const ge=3600;class zt{constructor(){this.pos=[],this.nrm=[],this.col=[],this.idx=[],this.ext={},this.n=0}v(e,a,t,n,s,i,r){return this.pos.push(e,a,t),this.nrm.push(n,s,i),this.col.push(r.r,r.g,r.b),this.n++}a(e,...a){(this.ext[e]||(this.ext[e]=[])).push(...a)}tri(e,a,t){this.idx.push(e,a,t)}geo(e={}){const a=new ra;a.setAttribute("position",new Tt(this.pos,3)),a.setAttribute("normal",new Tt(this.nrm,3)),a.setAttribute("color",new Tt(this.col,3));for(const[t,n]of Object.entries(e))a.setAttribute(t,new Tt(this.ext[t]||[],n));return a.setIndex(this.idx),a.computeBoundingSphere(),a}}const Kn=o=>{const e=new ra;return e.setAttribute("position",new Tt(o,3)),e},ia=o=>(o=Math.max(0,Math.min(1,o)),o*o*(3-2*o));function ba(o){const e=o.length,a=new Float32Array(e),t=new Float32Array(e),n=new Float32Array(e);for(let s=0;s<e;s++){s&&(n[s]=n[s-1]+Math.hypot(o[s][0]-o[s-1][0],o[s][1]-o[s-1][1]));const i=o[Math.max(0,s-1)],r=o[Math.min(e-1,s+1)];let u=r[0]-i[0],h=r[1]-i[1];const d=Math.hypot(u,h)||1;u/=d,h/=d;let M=1;if(s>0&&s<e-1){const E=o[s][0]-o[s-1][0],p=o[s][1]-o[s-1][1],c=Math.hypot(E,p)||1,b=Math.abs(E/c*u+p/c*h);M=Math.min(2,1/Math.max(.5,b))}a[s]=-h*M,t[s]=u*M}return{nx:a,nz:t,s:n}}function Kt(o,e,a,t,n,s,i,r=null){let u=-1,h=-1;for(let d=0;d<e.length;d++){const[M,E]=e[d],p=M+a.nx[d]*n,c=E+a.nz[d]*n,b=M+a.nx[d]*t,P=E+a.nz[d]*t,N=o.v(p,s(p,c,d),c,0,1,0,i),z=o.v(b,s(b,P,d),P,0,1,0,i);r&&(o.a("aDash",a.s[d],r[0],r[1]),o.a("aDash",a.s[d],r[0],r[1])),d&&(o.tri(u,N,h),o.tri(h,N,z)),u=N,h=z}}function ro(o,e,a,t,n=[0,0,0,0],s=[0,1]){const i=e.map(([u,h],d)=>{const M=o.v(u,a,h,0,1,0,t);return o.a("aDash",n[d],s[0],s[1]),M});(e[1][1]-e[0][1])*(e[2][0]-e[0][0])-(e[1][0]-e[0][0])*(e[2][1]-e[0][1])>=0?(o.tri(i[0],i[1],i[2]),o.tri(i[0],i[2],i[3])):(o.tri(i[0],i[2],i[1]),o.tri(i[0],i[3],i[2]))}function qn(o={}){const e=new la({vertexColors:!0,roughness:.6,metalness:0,...o});return e.onBeforeCompile=a=>{a.vertexShader=`attribute vec3 aDash;
varying vec3 vDash;
`+a.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vDash = aDash;`),a.fragmentShader=`varying vec3 vDash;
`+a.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if (vDash.y > 0.0 && fract(vDash.x / vDash.y) > vDash.z) discard;`)},e.customProgramCacheKey=()=>"dash",e}function Qn(o){const e=[],t=new Map;o.forEach((s,i)=>{if(!(s.bridge||(s.rank||0)<2))for(let r=1;r<s.pts.length;r++){const u=s.pts[r-1],h=s.pts[r],d=e.length;e.push({a:u,b:h,ri:i,i:r,r:s});const M=Math.floor(Math.min(u[0],h[0])/80),E=Math.floor(Math.max(u[0],h[0])/80),p=Math.floor(Math.min(u[1],h[1])/80),c=Math.floor(Math.max(u[1],h[1])/80);for(let b=M;b<=E;b++)for(let P=p;P<=c;P++){const N=b*100003+P,z=t.get(N);z?z.push(d):t.set(N,[d])}}});const n=new Map;return t.forEach(s=>{for(let i=0;i<s.length;i++)for(let r=i+1;r<s.length;r++){const u=e[s[i]],h=e[s[r]];if(u.ri===h.ri)continue;const d=u.b[0]-u.a[0],M=u.b[1]-u.a[1],E=h.b[0]-h.a[0],p=h.b[1]-h.a[1],c=d*p-M*E;if(Math.abs(c)<1e-6)continue;const b=h.a[0]-u.a[0],P=h.a[1]-u.a[1],N=(b*p-P*E)/c,z=(b*M-P*d)/c;if(N<-.001||N>1.001||z<-.001||z>1.001)continue;const U=u.a[0]+d*N,S=u.a[1]+M*N,R=Math.round(U/4)+":"+Math.round(S/4);let I=n.get(R);I||(I={x:U,z:S,arms:[]},n.set(R,I)),[[u,N],[h,z]].forEach(([m,y])=>{const C=Math.hypot(m.b[0]-m.a[0],m.b[1]-m.a[1])||1,w=(m.b[0]-m.a[0])/C,D=(m.b[1]-m.a[1])/C,L=y<.01&&m.i===1,G=y>.99&&m.i===m.r.pts.length-1,$=(Z,ie)=>{I.arms.some(fe=>fe.dx*Z+fe.dz*ie>.95)||I.arms.push({dx:Z,dz:ie,w:m.r.w,rank:m.r.rank||3,len:60,bridge:!1})};L||$(-w,-D),G||$(w,D)})}}),[...n.values()].filter(s=>s.arms.length>=3)}function qt(o){let e=0,a=0;for(let p=0;p<o.length;p++){const c=o[p],b=o[(p+1)%o.length],P=Math.hypot(b[0]-c[0],b[1]-c[1]);P>e&&(e=P,a=Math.atan2(b[1]-c[1],b[0]-c[0]))}const t=Math.cos(a),n=Math.sin(a),[s,i]=wt(o);let r=1/0,u=-1/0,h=1/0,d=-1/0;o.forEach(([p,c])=>{const b=(p-s)*t+(c-i)*n,P=-(p-s)*n+(c-i)*t;r=Math.min(r,b),u=Math.max(u,b),h=Math.min(h,P),d=Math.max(d,P)});const M=(r+u)/2,E=(h+d)/2;return{x:s+M*t-E*n,z:i+M*n+E*t,w:u-r,d:d-h,a}}const Jn={res:At.res,house:At.house,com:At.punched,tower:At.curtain,ind:At.ind,civic:At.punched},es={res:2.9,house:3,com:3.8,tower:4,ind:6,civic:3.9},Ca={res:"wRes",house:"wHouse",com:"wCom",tower:"wTower",ind:"wInd",civic:"wCivic"};function js(o){const e=_o("zelkova");return ts(e,o),e}function ts(o,e){const a=o.attributes.color,t=o.userData.split,n=o.userData.shade;for(let s=0;s<a.count;s++){const i=s<t?e.trunk:e.crown,r=n?n[s]:1;a.setXYZ(s,i.r*r,i.g*r,i.b*r)}a.needsUpdate=!0}const lo={res:14078147,house:11832694,com:11975100,tower:9346731,ind:12828857,civic:13352870},co={res:[14078147,14998992,13617597,15526111,14273464,13223101,14469044,12170152,15262418,13088934],house:[11832694,10706759,13214334,14933456,9075308,13744284,8346186,12563363],com:[11975100,13222837,10397357,8357258,14210252,11115402,12765132,9407106],tower:[9346731,8097694,10135728,7307146,10991037,6255748,11844800],ind:[12828857,11122886,14079698,10466210,13220256,11908528],civic:[13352870,11565662,14012354,11117980,12888458]},fo=[5199454,4151923,8014394,6122330,9067076,7039851,5917252],as=new ve,os=new ve;function uo(o,e,a){const t=co[e]||co.com,n=as.setHex(lo[e]||lo.com),s=os.setHex(t[Math.floor(a()*t.length)%t.length]),i=.95+a()*.08,r=o[Ca[e]||"wCom"];return new ve(Math.min(1,r.r*s.r/n.r*i),Math.min(1,r.g*s.g/n.g*i),Math.min(1,r.b*s.b/n.b*i))}function ns(o,e,a,t,n,s){const i=e.w/2+n,r=e.d/2+n,u=Math.cos(e.a),h=Math.sin(e.a),d=(E,p,c)=>[e.x+E*u-c*h,a+p,e.z+E*h+c*u];let M;if(e.w>=e.d){const E=Math.max(0,e.w/2-e.d/2),p=d(-i,0,-r),c=d(i,0,-r),b=d(i,0,r),P=d(-i,0,r),N=d(-E,t,0),z=d(E,t,0);M=[[P,b,z,N],[c,p,N,z],[p,P,N],[b,c,z]]}else{const E=Math.max(0,e.d/2-e.w/2),p=d(-i,0,-r),c=d(i,0,-r),b=d(i,0,r),P=d(-i,0,r),N=d(0,t,-E),z=d(0,t,E);M=[[p,P,z,N],[b,c,N,z],[c,p,N],[P,b,z]]}M.forEach(E=>{const[p,c,b]=E,P=c[0]-p[0],N=c[1]-p[1],z=c[2]-p[2],U=b[0]-p[0],S=b[1]-p[1],R=b[2]-p[2];let I=N*R-z*S,m=z*U-P*R,y=P*S-N*U;const C=Math.hypot(I,m,y)||1;I/=C,m/=C,y/=C;const w=m<0;w&&(I=-I,m=-m,y=-y);const D=E.map(G=>o.v(G[0],G[1],G[2],I,m,y,s)),L=(G,$,Z)=>w?o.tri(D[G],D[Z],D[$]):o.tri(D[G],D[$],D[Z]);L(0,1,2),E.length===4&&L(0,2,3)})}const ka={zelkova:{tint:[1,1,1],bark:[1,1,1]},plane:{tint:[1.08,1.07,.92],bark:[1.35,1.3,1.15]},ginkgo:{tint:[1.24,1.2,.74],bark:[.92,.86,.84]},cherry:{tint:[.93,.97,.9],bark:[.72,.6,.6]},pine:{tint:[.7,.84,.86],bark:[1.4,.82,.66]},conifer:{tint:[.9,1.08,.82],bark:[1.05,.8,.7]},shrub:{tint:[.84,1.04,.78],bark:[1,1,1]}};function ce(o,e,a,t,n=1,s=1,i=1,r=1,u=0){const h=new Ko(o,r),d=h.attributes.position,M=h.attributes.normal;for(let E=0;E<d.count;E++){const p=d.getX(E),c=d.getY(E),b=d.getZ(E),P=1+.11*Math.sin(p*23.1+u*3.7)*Math.cos(c*19.7-u)+.06*Math.sin(b*31.3+u*1.3);d.setXYZ(E,p*P*n+e,c*P*s+a,b*P*i+t);const N=p/n,z=c/s,U=b/i,S=Math.hypot(N,z,U)||1;M.setXYZ(E,N/S,z/S,U/S)}return h}function be(o,e,a,t,n,s,i,r,u=6){const h=Math.hypot(t-o,n-e,s-a),d=new Ht(r,i,h,u,1,!0);d.translate(0,h/2,0);const M=new oa().setFromUnitVectors(new ee(0,1,0),new ee(t-o,n-e,s-a).normalize());return d.applyQuaternion(M),d.translate(o,e,a),d}function _o(o,e=1){const a=[],t=[],n=(S,R,I,m,y=1,C=0)=>{for(let w=0;w<S;w++){const D=C+w/S*Math.PI*2;t.push(ce(m,Math.cos(D)*R,I+.03*Math.sin(w*2.3),Math.sin(D)*R,1,y,1,e?1:0,w+S))}};if(o==="zelkova")a.push(be(0,0,0,0,.3,0,.05,.04),be(0,.28,0,.12,.55,.05,.035,.02),be(0,.28,0,-.1,.56,-.07,.033,.02),be(0,.28,0,.02,.6,-.1,.03,.02)),t.push(ce(.34,0,.7,0,1.3,.72,1.3,1,1),ce(.2,.06,.88,-.03,1,.9,1,0,2)),n(4,.3,.6,.22,.85,.4);else if(o==="plane")a.push(be(0,0,0,.02,.4,0,.055,.04),be(.02,.38,0,.12,.62,.06,.03,.02),be(.02,.38,0,-.1,.6,-.05,.03,.02)),t.push(ce(.36,0,.68,0,1.1,.95,1.1,1,3),ce(.22,0,.9,0,1,.8,1,0,4)),n(3,.27,.56,.21,.9,1.1);else if(o==="ginkgo")a.push(be(0,0,0,0,.62,0,.04,.022)),t.push(ce(.19,0,.4,0,1,1.1,1,1,5),ce(.18,.02,.57,.01,.95,1.1,.95,1,6),ce(.15,-.01,.73,0,.9,1.15,.9,0,7),ce(.1,0,.88,0,.9,1.2,.9,0,8),ce(.11,.1,.5,-.06,1,1,1,0,9),ce(.1,-.09,.62,.07,1,1,1,0,10));else if(o==="cherry")a.push(be(0,0,0,.03,.26,0,.055,.045),be(.03,.25,0,.22,.48,.08,.035,.02),be(.03,.25,0,-.2,.47,-.06,.035,.02),be(.03,.25,0,0,.5,-.2,.03,.02)),t.push(ce(.4,0,.6,0,1.4,.5,1.4,1,11),ce(.24,.05,.74,.02,1.2,.6,1.2,0,12)),n(5,.4,.52,.2,.7,.3);else if(o==="pine")a.push(be(0,0,0,.06,.32,.02,.045,.036),be(.06,.32,.02,-.02,.62,-.02,.036,.026),be(-.02,.62,-.02,.05,.84,.03,.026,.015),be(.06,.4,.02,.22,.58,-.1,.02,.01),be(-.01,.58,-.02,-.2,.7,.08,.018,.01)),t.push(ce(.21,.07,.86,.02,1.3,.45,1.2,1,13),ce(.19,-.18,.72,.09,1.25,.42,1.15,1,14),ce(.18,.24,.62,-.11,1.2,.42,1.2,0,15),ce(.15,.02,.98,-.03,1.2,.45,1.1,0,16),ce(.13,-.04,.58,-.18,1.2,.4,1.1,0,17));else if(o==="conifer"){a.push(be(0,0,0,0,.3,0,.035,.03));const S=new sn(.17,.86,8,4);S.translate(0,.57,0);const R=S.attributes.position;for(let I=0;I<R.count;I++){const m=R.getY(I),y=1+.12*Math.sin(m*60+R.getX(I)*20)*(m<.98?1:0);R.setXYZ(I,R.getX(I)*y,m,R.getZ(I)*y)}t.push(S)}else t.push(ce(.42,0,.36,0,1.25,.82,1.15,1,18),ce(.3,.32,.28,.12,1,.8,1,0,19),ce(.28,-.3,.27,-.1,1,.8,1,0,20));const s=[...a,...t].map(S=>(S.attributes.uv&&S.deleteAttribute("uv"),S.index?S.toNonIndexed():S)),i=jn(s);s.forEach(S=>S.dispose());const r=a.reduce((S,R)=>S+(R.index?R.index.count:R.attributes.position.count),0);i.computeBoundingBox();const u=i.boundingBox,h=u.max.y||1;i.scale(1/h,1/h,1/h);const d=i.attributes.position.count,M=new Float32Array(d);let E=1/0;for(let S=r;S<d;S++)E=Math.min(E,i.attributes.position.getY(S));const p=i.attributes.position,c=i.attributes.normal;let b=0,P=0,N=0;for(let S=r;S<d;S++)b+=p.getX(S),P+=p.getY(S),N+=p.getZ(S);const z=Math.max(1,d-r);b/=z,P/=z,N/=z;const U=o==="conifer";(!c||U)&&i.computeVertexNormals();for(let S=0;S<d;S++){if(S<r){M[S]=1;continue}const R=p.getX(S),I=p.getY(S),m=p.getZ(S);let y=i.attributes.normal.getX(S),C=i.attributes.normal.getY(S),w=i.attributes.normal.getZ(S);if(!U){const G=R-b,$=I-P,Z=m-N,ie=Math.hypot(G,$,Z)||1;y=.6*y+.4*G/ie,C=.6*C+.4*$/ie+.12,w=.6*w+.4*Z/ie;const fe=Math.hypot(y,C,w)||1;y/=fe,C/=fe,w/=fe,i.attributes.normal.setXYZ(S,y,C,w)}const D=Math.min(1,Math.max(0,(I-E)/Math.max(.1,1-E))),L=Math.sin(R*9.1+1.3)*Math.sin(m*8.3+.7)+.6*Math.sin(I*13.7+R*5.1);M[S]=(.66+.42*D)*(.86+.14*Math.min(1,Math.max(0,C+.75)))*(1+.07*L)}if(r>0&&!U){const S=new ee,R=new ee,I=new ee,m=new ee,y=new ee;for(let C=0;C+2<r;C+=3){S.fromBufferAttribute(p,C),R.fromBufferAttribute(p,C+1),I.fromBufferAttribute(p,C+2),y.subVectors(I,R),m.subVectors(S,R),y.cross(m).normalize();for(let w=0;w<3;w++)i.attributes.normal.setXYZ(C+w,y.x,y.y,y.z)}}return i.attributes.normal.needsUpdate=!0,i.setAttribute("color",new xo(new Float32Array(d*3),3)),i.userData.split=r,i.userData.shade=M,i.userData.sp=o,i}function ho(o,e=1){const a={};return Object.keys(ka).forEach(t=>{a[t]=_o(t,e),Do(a[t],o)}),a}function Do(o,e){const a=o.attributes.color,t=o.userData.split,n=o.userData.shade,s=ka[o.userData.sp]||ka.zelkova;for(let i=0;i<a.count;i++){const r=i<t?e.trunk:e.crown,u=i<t?s.bark:s.tint,h=n?n[i]:1;a.setXYZ(i,r.r*u[0]*h,r.g*u[1]*h,r.b*u[2]*h)}a.needsUpdate=!0}const ss=[["ginkgo",.36,8,11],["zelkova",.28,8,12],["cherry",.18,6,8],["plane",.18,9,13]],is=[["zelkova",.22,7,12],["cherry",.14,5,8],["pine",.2,6,11],["conifer",.1,10,18],["plane",.08,9,14],["ginkgo",.06,8,12],["shrub",.2,1.2,2.2]],rs=[["pine",.46,8,14],["zelkova",.26,8,14],["conifer",.12,12,20],["cherry",.06,6,9],["shrub",.1,1.5,2.6]];function mo(o,e){let a=e*o.reduce((t,n)=>t+n[1],0);for(const t of o)if(a-=t[1],a<=0)return t;return o[o.length-1]}function ls(o=256){const e=document.createElement("canvas");e.width=e.height=o;const a=e.getContext("2d"),t=a.createImageData(o,o),n=new Float32Array(o*o),s=[[3,1,.5],[1,4,.35],[-5,2,.22],[7,-3,.15],[2,9,.1],[-11,-6,.06]];for(let r=0;r<o;r++)for(let u=0;u<o;u++){let h=0;s.forEach(([d,M,E],p)=>{h+=E*Math.sin((d*u+M*r)/o*Math.PI*2+p*1.7)}),n[r*o+u]=h}for(let r=0;r<o;r++)for(let u=0;u<o;u++){const h=n[r*o+(u+1)%o]-n[r*o+(u-1+o)%o],d=n[(r+1)%o*o+u]-n[(r-1+o)%o*o+u],M=Math.hypot(h*6,d*6,1),E=(r*o+u)*4;t.data[E]=(-h*6/M*.5+.5)*255,t.data[E+1]=(-d*6/M*.5+.5)*255,t.data[E+2]=(1/M*.5+.5)*255,t.data[E+3]=255}a.putImageData(t,0,0);const i=new Da(e);return i.wrapS=i.wrapT=Ft,i.repeat.set(1/46,1/46),i}function cs(o,e=96){const a=document.createElement("canvas");a.width=a.height=e;const t=a.getContext("2d"),n=It(7);for(let s=0;s<e*e*.18;s++){const i=n()<.5;t.fillStyle=i?"rgba(0,0,0,0.10)":"rgba(255,255,255,0.10)",t.fillRect(Math.floor(n()*e),Math.floor(n()*e),1+(n()<.3?1:0),1)}return o.createPattern(a,"repeat")}function Ma(o){const e=(a,t)=>{let n=Math.imul(a,374761393)+Math.imul(t,668265263)+Math.imul(o,1442695041);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967295};return(a,t)=>{const n=Math.floor(a),s=Math.floor(t),i=a-n,r=t-s,u=i*i*(3-2*i),h=r*r*(3-2*r),d=e(n,s),M=e(n+1,s),E=e(n,s+1),p=e(n+1,s+1);return d+(M-d)*u+(E-d)*h+(d-M-E+p)*u*h}}function fs(o,e,a,t=!1){if(t||typeof document>"u"||!a||!a.SITE)return o;const n=a.SITE,s=Ma(17),i=Ma(29),r=Ma(43),u=192,h=u/(2*ge),d=document.createElement("canvas");d.width=d.height=u;const M=d.getContext("2d",{willReadFrequently:!0});M.fillStyle="#000",M.fillRect(0,0,u,u),M.filter="blur(3px)",M.fillStyle="#fff",M.strokeStyle="#fff",M.lineCap="round",(e.water||[]).forEach(b=>{M.beginPath(),b.outer.forEach(([P,N],z)=>z?M.lineTo((P+ge)*h,(N+ge)*h):M.moveTo((P+ge)*h,(N+ge)*h)),M.closePath(),M.fill(),M.lineWidth=4,M.stroke()}),(e.streams||[]).forEach(b=>{M.beginPath(),b.pts.forEach(([P,N],z)=>z?M.lineTo((P+ge)*h,(N+ge)*h):M.moveTo((P+ge)*h,(N+ge)*h)),M.lineWidth=5,M.stroke()});let E=null;try{E=M.getImageData(0,0,u,u).data}catch{E=null}const p=(b,P)=>{if(!E)return 0;const N=po((b+ge)*h-.5,u-1.001),z=po((P+ge)*h-.5,u-1.001),U=Math.floor(N),S=Math.floor(z),R=N-U,I=z-S,m=(y,C)=>E[(C*u+y)*4]/255;return(m(U,S)*(1-R)+m(U+1,S)*R)*(1-I)+(m(U,S+1)*(1-R)+m(U+1,S+1)*R)*I},c=(b,P)=>{const N=o(b,P),[z,U]=a.toSite(b,P),S=Math.max(0,z-n.u1,n.u0-z),R=Math.max(0,U-n.v1,n.v0-U),I=Math.hypot(S,R);if(I<25)return N;const m=ia((ge-120-Math.max(Math.abs(b),Math.abs(P)))/500),y=ia((I-25)/280)*m*(1-Math.min(1,p(b,P)*1.6));if(y<=0)return N;const C=6.5*(s(b/640,P/640)-.42)+2.6*(i(b/230+3.1,P/230-7.7)-.5)+.9*(r(b/110,P/110)-.5);return N+C*y*(1+Math.min(1,I/1500)*.6)};return c.rolling=!0,c}const po=(o,e)=>Math.max(0,Math.min(e,o));function Hs(o,e,a,t={}){const n=!!t.lite,s=new $a;s.name="context";const i=e.SITE,r=fs(Wo(o.peaks,e),o,e,t.flat);o.roads.forEach(l=>{const v=Ta[l.kind]||Ta.residential;l.rank==null&&(l.rank=v.rank),l.lanes||(l.lanes=v.lanes),l.sw==null&&(l.sw=v.sw)});const u=(l,v,g=0)=>{const[T,A]=e.toSite(l,v);return T>i.u0-g&&T<i.u1+g&&A>i.v0-g&&A<i.v1+g},h=Math.max(i.u1-i.u0,i.v1-i.v0)/2,d=(n?900:1700)+h,M=(n?650:1250)+h,E=(n?1100:1900)+h,p=(n?900:1600)+h,c={},b=[],P=[],N=l=>(l.geometry&&b.push(l.geometry),l);o.water.map(l=>l.outer);const z=(l,v)=>o.water.some(g=>lt(l,v,g.outer)&&!g.holes.some(T=>lt(l,v,T))),U=new Map,S=50,R=o.buildings.map((l,v)=>{let g=1/0,T=-1/0,A=1/0,x=-1/0;l.ring.forEach(([_,k])=>{g=Math.min(g,_),T=Math.max(T,_),A=Math.min(A,k),x=Math.max(x,k)});for(let _=Math.floor(g/S);_<=Math.floor(T/S);_++)for(let k=Math.floor(A/S);k<=Math.floor(x/S);k++){const F=_*100003+k,H=U.get(F);H?H.push(v):U.set(F,[v])}return[g,T,A,x]}),I=(l,v,g=1.5)=>{const T=U.get(Math.floor(l/S)*100003+Math.floor(v/S));if(!T)return!1;for(const A of T){const x=R[A];if(!(l<x[0]-g||l>x[1]+g||v<x[2]-g||v>x[3]+g)&&lt(l,v,o.buildings[A].ring))return!0}return!1},m=t.maxTex||4096,y=Math.min(n?2048:4096,m),C=document.createElement("canvas");C.width=C.height=y;const w=C.getContext("2d"),D=y/(2*ge),L=l=>(l+ge)*D,G=new Da(C);G.colorSpace=Mo,G.anisotropy=t.aniso||4,P.push(G);const $=l=>"#"+l.getHexString();function Z(l){w.fillStyle=$(l.ground),w.fillRect(0,0,y,y);const v=x=>{w.beginPath(),x.forEach(_=>{_.forEach(([k,F],H)=>H?w.lineTo(L(k),L(F)):w.moveTo(L(k),L(F))),w.closePath()})},g={park:l.park,garden:l.park,forest:l.forest,grass:l.grass,golf:l.grass,pitch:l.pitch},T=cs(w);[...o.green].sort((x,_)=>_.outer.length-x.outer.length).forEach(x=>{v([x.outer,...x.holes||[]]),w.fillStyle=$(g[x.kind]||l.grass),w.fill("evenodd"),w.fillStyle=T,w.fill("evenodd")}),o.water.forEach(x=>{v([x.outer,...x.holes||[]]),w.fillStyle=$(l.water),w.fill("evenodd"),w.lineWidth=Math.max(1.5,7*D),w.strokeStyle=$(l.bank),w.stroke()}),w.lineCap="round",w.lineJoin="round",o.streams.forEach(x=>{w.beginPath(),x.pts.forEach(([_,k],F)=>F?w.lineTo(L(_),L(k)):w.moveTo(L(_),L(k))),w.strokeStyle=$(l.park),w.lineWidth=Math.max(2,(x.w+14)*D),w.stroke(),w.strokeStyle=$(l.water),w.lineWidth=Math.max(1.2,x.w*D),w.stroke()});const A=[[i.u0,i.v0],[i.u1,i.v0],[i.u1,i.v1],[i.u0,i.v1]].map(([x,_])=>e.toWorld(x,_));v([A]),w.fillStyle=$(l.site),w.fill(),G.needsUpdate=!0}Z(a);const ie=o.peaks.length>0||!!r.rolling,fe=new qo(2*ge,2*ge,ie?n?120:200:1,ie?n?120:200:1);if(fe.rotateX(-Math.PI/2),ie){const l=fe.attributes.position;for(let v=0;v<l.count;v++)l.setY(v,r(l.getX(v),l.getZ(v)));fe.computeVertexNormals()}c.ground=xa(et({map:G},1),.2,.05);const Ie=N(new ke(fe,c.ground));Ie.receiveShadow=!0,Ie.name="ground",s.add(Ie),c.outer=et({color:a.ground.clone()},1);const ae=new Qo(ge*.999,4e4,8,1);ae.rotateX(-Math.PI/2),ae.rotateY(Math.PI/8);const _e=N(new ke(ae,c.outer));_e.position.y=-.05,_e.receiveShadow=!0,s.add(_e);let Te=null;if(o.water.length){const l=o.water.map(A=>{const x=new Jo(A.outer.map(([_,k])=>new le(_,-k)));return(A.holes||[]).forEach(_=>x.holes.push(new en(_.map(([k,F])=>new le(k,-F))))),x}),v=new tn(l);v.rotateX(-Math.PI/2);const g=ls();P.push(g),c.water=et({color:a.water.clone(),normalMap:g,normalScale:new le(.22,.22)},.1,.02);const T=Yn(o.water,n?1200:1600,n?512:768);T&&P.push(T.tex),ko(c.water,{shore:T,flow:o.water.some(A=>A.sea)?[.014,.008]:[.009,.005]}),Te=N(new ke(v,c.water)),Te.position.y=.12,Te.receiveShadow=!0,Te.name="water",s.add(Te)}const me={contour:[],shore:[],rail:[],railing:[]};o.peaks.forEach(l=>{for(let v=20;v<l.h;v+=20){const g=l.r*Math.sqrt(-Math.log(v/l.h)),T=Math.max(48,Math.round(g/18));let A=null;for(let x=0;x<=T;x++){const _=x/T*Math.PI*2,k=l.x+Math.cos(_)*g,F=l.z+Math.sin(_)*g,H=r(k,F),W=Math.abs(H-v)<6&&Math.abs(k)<ge&&Math.abs(F)<ge;A&&W&&me.contour.push(A[0],A[1]+.6,A[2],k,H+.6,F),A=W?[k,H,F]:null}}}),o.water.forEach(l=>[l.outer,...l.holes||[]].forEach(v=>{for(let g=0;g<v.length;g++){const T=v[g],A=v[(g+1)%v.length];Math.hypot(T[0],T[1])>3200||me.shore.push(T[0],.35,T[1],A[0],.35,A[1])}}));const We=(o.crossings&&o.crossings.length?o.crossings:Qn(o.roads)).filter(l=>!u(l.x,l.z,6)),$e=new Map,Ge=60;We.forEach(l=>{l.trim=Math.max(...l.arms.map(T=>T.w/2))+1.5;const v=Math.floor(l.x/Ge)*100003+Math.floor(l.z/Ge),g=$e.get(v);g?g.push(l):$e.set(v,[l])});const tt=(l,v,g=0)=>{const T=Math.floor(l/Ge),A=Math.floor(v/Ge);for(let x=-1;x<=1;x++)for(let _=-1;_<=1;_++){const k=$e.get((T+x)*100003+A+_);if(k){for(const F of k)if(Math.hypot(l-F.x,v-F.z)<F.trim+g)return F}}return null},De=new zt,Ae=new zt,Se=new zt,ne=new zt,at=[],ft=[],Fe=o.roads.filter(l=>l.bridge).map(l=>({r:l,kind:"road"})).concat(o.rails.filter(l=>l.bridge).map(l=>({r:l,kind:"rail"})));{const l=x=>Math.round(x[0])+":"+Math.round(x[1]),v=new Map;Fe.forEach((x,_)=>{[x.r.pts[0],x.r.pts[x.r.pts.length-1]].forEach(k=>{const F=l(k),H=v.get(F);H?H.push(_):v.set(F,[_])})});const g=Fe.map((x,_)=>_),T=x=>g[x]===x?x:g[x]=T(g[x]);v.forEach(x=>{for(let _=1;_<x.length;_++)g[T(x[_])]=T(x[0])});const A=new Map;Fe.forEach((x,_)=>{const k=T(_);A.has(k)||A.set(k,{wet:!1,free:[]});const F=A.get(k);x.chain=F,F.wet||(F.wet=x.r.pts.some((H,W)=>W%3===1&&z(H[0],H[1]))||z(...x.r.pts[Math.floor(x.r.pts.length/2)]))}),v.forEach((x,_)=>{if(x.length===1){const k=Fe[x[0]],[F,H]=_.split(":").map(Number);k.chain.free.push([F,H])}}),A.forEach(x=>{x.H=x.wet?13:7,x.ramp=x.wet?90:55})}const ot=l=>(v,g)=>{const T=l.chain;let A=1/0;return T.free.forEach(([x,_])=>{A=Math.min(A,Math.hypot(v-x,g-_))}),T.free.length||(A=T.ramp),r(v,g)*(1-ia(A/T.ramp))+T.H*ia(A/T.ramp)},Be={white:a.mark,yellow:a.markY};function xt(l,v,g,T,A){const x=l.w,_=Math.max(1,l.lanes||1),k=x/_,F=(V,X,B)=>T(V,X,B)+.06,H=[],W=!l.oneway;if(l.rank>=2&&x>=5.5){if(W){l.rank>=5?H.push([-.2,.15,"yellow",null],[.2,.15,"yellow",null]):x>=6.5&&H.push([0,.15,"yellow",null]);const V=Math.floor(_/2);for(let X=1;X<V;X++)H.push([X*k,.15,"white",[8,.375]],[-X*k,.15,"white",[8,.375]])}else for(let V=1;V<_;V++)H.push([-x/2+V*k,.15,"white",[8,.375]]);l.rank>=6&&H.push([x/2-.4,.15,"white",null],[-x/2+.4,.15,"white",null])}if(!H.length)return;const K=[];let Y=[];v.forEach((V,X)=>{!A&&tt(V[0],V[1],1)?(Y.length>1&&K.push(Y),Y=[]):Y.push(X)}),Y.length>1&&K.push(Y),K.forEach(V=>{const X=V.map(te=>v[te]),B={nx:V.map(te=>g.nx[te]),nz:V.map(te=>g.nz[te]),s:V.map(te=>g.s[te])};H.forEach(([te,Ne,Qe,Pe])=>Kt(Se,X,B,te-Ne/2,te+Ne/2,(xe,se,gt)=>F(xe,se,V[gt]),Be[Qe],Pe||[0,1]))})}o.roads.forEach((l,v)=>{if(l.pts.length<2)return;const g=l.rank||3,T=l.sw||0,A=mo(ss,Mt("st"+(l.id||v)+":"+(l.name||""))%1e3/1e3),x=l.bridge?Fe.find(B=>B.r===l):null,_=l.pts.some(B=>Math.hypot(B[0],B[1])<d),k=ie||x?ua(l.pts,20):l.pts,F=ba(k),H=_?ua(l.pts,6):null,W=H?ba(H):null,K=x?ot(x):(B,te)=>r(B,te),Y=(B,te)=>K(B,te)+.12+g*.002,V=(B,te)=>K(B,te)+.2+g*.003,X=l.w/2;if(T>0&&Kt(De,k,F,-X-T,X+T,Y,a.walk),Kt(Ae,k,F,-X,X,V,a.asphalt),_&&xt(l,H,W,V,!!x),x&&ut(k,F,X+T+.3,K,l.w),!x&&g>=3&&g<=7&&T>=1.5&&_)for(let B=0;B<H.length;B++){if(B%2)continue;const[te,Ne]=H[B];Math.hypot(te,Ne)>M||[1,-1].forEach(Qe=>{const Pe=Qe*(X+T*.62),xe=te+W.nx[B]*Pe,se=Ne+W.nz[B]*Pe;tt(xe,se,7)||u(xe,se,2)||I(xe,se,.8)||z(xe,se)||ft.push([xe,r(xe,se)+.12,se,A[2]+Mt(B+":"+Qe+":"+Math.round(te))%100/100*(A[3]-A[2]),A[0]])})}}),o.rails.forEach(l=>{if(l.pts.length<2)return;const v=l.bridge?Fe.find(_=>_.r===l):null,g=ua(l.pts,v||ie?14:60),T=ba(g),A=v?ot(v):(_,k)=>r(_,k),x=(l.w||3.6)/2;Kt(De,g,T,-x,x,(_,k)=>A(_,k)+.15,a.ballast);for(let _=1;_<g.length;_++)[-.72,.72].forEach(k=>{const F=[g[_-1][0]+T.nx[_-1]*k,g[_-1][1]+T.nz[_-1]*k],H=[g[_][0]+T.nx[_]*k,g[_][1]+T.nz[_]*k];me.rail.push(F[0],A(F[0],F[1])+.45,F[1],H[0],A(H[0],H[1])+.45,H[1])});v&&ut(g,T,x+.8,A,x*2)});function ut(l,v,g,T,A){const _=a.bridge;for(const W of[1,-1]){let K=-1,Y=-1;for(let V=0;V<l.length;V++){const X=l[V][0]+v.nx[V]*g*W,B=l[V][1]+v.nz[V]*g*W,te=T(l[V][0],l[V][1]),Ne=v.nx[V]*W,Qe=v.nz[V]*W,Pe=Math.hypot(Ne,Qe)||1,xe=ne.v(X,te+.45,B,Ne/Pe,0,Qe/Pe,_),se=ne.v(X,te-1.9,B,Ne/Pe,0,Qe/Pe,_);if(V&&(W>0?(ne.tri(K,Y,xe),ne.tri(Y,se,xe)):(ne.tri(K,xe,Y),ne.tri(Y,xe,se))),K=xe,Y=se,V){const gt=l[V-1][0]+v.nx[V-1]*g*W,O=l[V-1][1]+v.nz[V-1]*g*W;me.railing.push(gt,T(l[V-1][0],l[V-1][1])+1.3,O,X,te+1.3,B)}}}let k=-1,F=-1;for(let W=0;W<l.length;W++){const K=T(l[W][0],l[W][1])-1.9,Y=ne.v(l[W][0]+v.nx[W]*g,K,l[W][1]+v.nz[W]*g,0,-1,0,_),V=ne.v(l[W][0]-v.nx[W]*g,K,l[W][1]-v.nz[W]*g,0,-1,0,_);W&&(ne.tri(k,F,Y),ne.tri(F,V,Y)),k=Y,F=V}let H=25;for(let W=1;W<l.length;W++){if(v.s[W]<H)continue;H=v.s[W]+50;const[K,Y]=l[W],V=T(K,Y)-1.9,X=r(K,Y);V-X<3||at.push([K,X-1,Y,V-X+1,Math.max(4,A*.62),Math.atan2(v.nz[W],v.nx[W])])}}We.forEach(l=>{if(Math.hypot(l.x,l.z)>d)return;const v=r(l.x,l.z)+.29;l.arms.forEach(g=>{if(g.rank<3||g.rank>7||g.len<10||g.w<5.5)return;const T=l.trim+.6,A=T+4,x=-g.dz,_=g.dx,k=g.w/2,F=[[T,-k],[A,-k],[A,k],[T,k]].map(([X,B])=>[l.x+g.dx*X+x*B,l.z+g.dz*X+_*B]);ro(Se,F,v,Be.white,[-k,-k,k,k],[.9,.5]);const H=g.dz,W=-g.dx,K=A+1.2,Y=K+.45,V=[[K,0],[Y,0],[Y,k-.3],[K,k-.3]].map(([X,B])=>[l.x+g.dx*X+H*B,l.z+g.dz*X+W*B]);ro(Se,V,v,Be.white)})}),c.walk=xa(et({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2},.95),.08,.015),c.asph=xa(et({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-5},.88),.12,.01),c.mark=qn({polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-9}),c.deck=et({vertexColors:!0},.85);const Ye=N(new ke(De.geo(),c.walk));Ye.receiveShadow=!0,s.add(Ye);const je=N(new ke(Ae.geo(),c.asph));je.receiveShadow=!0,s.add(je);const Oe=N(new ke(Se.geo({aDash:3}),c.mark));Oe.receiveShadow=!0,s.add(Oe);const Ze=N(new ke(ne.geo(),c.deck));Ze.castShadow=!0,Ze.receiveShadow=!0,s.add(Ze);const He=new an(1,1,1);He.translate(0,.5,0),b.push(He);const nt=new Vt,Xe=new oa,ht=new ee,dt=new ee,mt=new ee(0,1,0),Ue=(l,v,g,T,A,x,_,k,F)=>{Xe.setFromAxisAngle(mt,-F),ht.set(x,_,k),dt.set(g,T,A),nt.compose(dt,Xe,ht),l.setMatrixAt(v,nt)};if(c.pier=et({color:a.bridge.clone()},.85),at.length){const l=new Gt(He,c.pier,at.length);at.forEach(([v,g,T,A,x,_],k)=>Ue(l,k,v,g,T,x,A,2.4,_)),l.castShadow=!0,s.add(l)}const pe=new zt,Me=new zt,ye=[],f=[],j=[],q=[],Q=[],ue=[9417679,14273973,15263972,7315400,13222576],we=[],re=new ve;o.buildings.forEach((l,v)=>{const g=l.ring;if(!g||g.length<3){ye.push(null);return}const[T,A]=wt(g);let x=l.onHill?r(T,A):1/0;if(l.onHill||g.forEach(([O,Ce])=>{x=Math.min(x,r(O,Ce))}),isFinite(x)||(x=0),l.onHill){j.push({x:T,z:A,y:x,h:l.h,name:l.name}),ye.push(null);return}const _=It(Mt("b"+(l.id||v))),k=Ca[l.kind]?l.kind:"com",F=uo(a,k,_),H=a.roof.clone().multiplyScalar(.93+_()*.07),W=Math.max(1,l.levels||Math.round(l.h/es[k])),K=Math.max(2.6,Math.min(6.5,l.h/W)),Y=l.h<4?0:Jn[k],V=_(),X=x-.3,B=x+l.h,te=pe.n,Ne=Me.n,Qe=[g,...l.holes||[]],Pe=Math.hypot(T,A)>E;Qe.forEach((O,Ce)=>{let Ve=0;for(let oe=0;oe<O.length;oe++){const J=O[oe],Ee=O[(oe+1)%O.length];Ve+=J[0]*Ee[1]-Ee[0]*J[1]}const he=Ce===0==Ve>0?O:[...O].reverse();let de=0;for(let oe=0;oe<he.length;oe++){const J=he[oe],Ee=he[(oe+1)%he.length],vt=Ee[0]-J[0],Ct=Ee[1]-J[1],Je=Math.hypot(vt,Ct);if(Je<.05)continue;const Lt=Ct/Je,Wt=-vt/Je,Ua=pe.v(J[0],X,J[1],Lt,0,Wt,F),Uo=pe.v(Ee[0],X,Ee[1],Lt,0,Wt,F),La=pe.v(Ee[0],B,Ee[1],Lt,0,Wt,F),Lo=pe.v(J[0],B,J[1],Lt,0,Wt,F);if(pe.a("aFm",de,-.3,1,de+Je,-.3,1,de+Je,l.h,1,de,l.h,1),pe.a("aFac",Y,K,6,V,Y,K,6,V,Y,K,6,V,Y,K,6,V),pe.tri(Ua,La,Uo),pe.tri(Ua,Lo,La),de+=Je,!Pe){we.push(J[0],B,J[1],Ee[0],B,Ee[1]);const Ga=he[(oe+he.length-1)%he.length],ja=J[0]-Ga[0],Ha=J[1]-Ga[1],Go=Math.hypot(ja,Ha)||1;Math.abs((ja*vt+Ha*Ct)/(Go*Je))<.9&&we.push(J[0],x,J[1],J[0],B,J[1])}}});try{const O=g.map(([oe,J])=>new le(oe,J)),Ce=(l.holes||[]).map(oe=>oe.map(([J,Ee])=>new le(J,Ee))),Ve=on.triangulateShape(O,Ce),he=[...O,...Ce.flat()],de=he.map(oe=>Me.v(oe.x,B,oe.y,0,1,0,H));Ve.forEach(([oe,J,Ee])=>{const vt=he[oe],Ct=he[J],Je=he[Ee];(Ct.y-vt.y)*(Je.x-vt.x)-(Ct.x-vt.x)*(Je.y-vt.y)>=0?Me.tri(de[oe],de[J],de[Ee]):Me.tri(de[oe],de[Ee],de[J])})}catch{}const xe=Me.n-Ne,se=It(Mt("r"+(l.id||v)));let gt=null;if(!Pe&&k==="house"&&l.h<13&&se()<.62){const O=qt(g);O.w*O.d<520&&O.w>3&&O.d>3&&(gt=new ve(fo[Math.floor(se()*fo.length)]).multiplyScalar(.9+se()*.15),ns(Me,O,B,Math.min(O.w,O.d)*(.24+se()*.14),.45,gt))}if(!Pe&&!gt&&(k==="res"||k==="house")&&l.h<24&&se()<.55){const O=qt(g);if(O.w*O.d>40){const Ce=.7+se()*.35;q.push([O.x+Math.cos(O.a)*O.w*.22,B,O.z+Math.sin(O.a)*O.w*.22,Ce,1.3+se()*.6,ue[Math.floor(se()*ue.length)]])}}if(!Pe&&(k==="com"||k==="tower"||k==="civic")&&l.h>9){const O=qt(g);if(O.w*O.d>120){const Ce=2+Math.floor(se()*5),Ve=Math.cos(O.a),he=Math.sin(O.a);for(let de=0;de<Ce;de++){const oe=-O.w*.3+de%3*1.4,J=O.d*.22+Math.floor(de/3)*1.3;Q.push([O.x+oe*Ve-J*he,B,O.z+oe*he+J*Ve,1,.95,.75,O.a])}l.h>30&&se()<.5&&q.push([O.x-Ve*O.w*.25,B,O.z-he*O.w*.25,1.6,2.6,13817046])}}if(ye.push([te,pe.n-te,Ne,xe,F,H,Ne+xe,Me.n-Ne-xe,gt]),l.h>7&&!Pe){const O=qt(g);if(O.w*O.d<90)return;const Ce=H.clone().multiplyScalar(.92);if(k==="res"){const Ve=O.w>55?2:1;for(let he=0;he<Ve;he++){const de=Ve>1?(he?1:-1)*O.w/4:0;f.push([O.x+Math.cos(O.a)*de,B,O.z+Math.sin(O.a)*de,Math.min(7,O.w*.15),3.2,Math.min(O.d*.55,6),O.a,Ce])}}else k==="house"?f.push([O.x,B,O.z,Math.min(3.4,O.w*.3),2.6,Math.min(3,O.d*.4),O.a,Ce]):(f.push([O.x,B,O.z,O.w*.34,3.6,O.d*.34,O.a,Ce]),O.w>24&&O.d>18&&f.push([O.x+Math.cos(O.a)*O.w*.3,B,O.z+Math.sin(O.a)*O.w*.3,4.2,2.6,4.2,O.a,Ce]))}}),c.wall=$n({vertexColors:!0},{instanced:!1}),c.roof=et({vertexColors:!0},.82);const st=pe.geo({aFm:3,aFac:4}),Ke=Me.geo(),Re=N(new ke(st,c.wall));Re.castShadow=!0,Re.receiveShadow=!0,Re.name="ctx-walls",s.add(Re);const Le=N(new ke(Ke,c.roof));if(Le.castShadow=!0,Le.receiveShadow=!0,s.add(Le),c.rbox=et({color:16777215},.7),f.length){const l=new Gt(He,c.rbox,f.length);f.forEach(([v,g,T,A,x,_,k,F],H)=>{Ue(l,H,v,g,T,A,x,_,k),l.setColorAt(H,F)}),l.castShadow=!0,l.receiveShadow=!0,s.add(l)}if(q.length){const l=new Ht(.5,.5,1,12);l.translate(0,.5,0),b.push(l);const v=new Gt(l,c.rbox,q.length);q.forEach(([g,T,A,x,_,k],F)=>{Ue(v,F,g,T,A,2*x,_,2*x,0),v.setColorAt(F,re.setHex(k))}),v.castShadow=!0,v.receiveShadow=!0,s.add(v)}if(Q.length){const l=new Gt(He,c.rbox,Q.length);Q.forEach(([v,g,T,A,x,_,k],F)=>{Ue(l,F,v,g,T,A,x,_,k),l.setColorAt(F,re.setHex(14474456))}),l.castShadow=!0,s.add(l)}j.forEach(l=>{const v=new $a,g=c.pier,T=new ke(new Ht(5,7.5,135,14),g);T.position.y=67.5;const A=new ke(new Ht(15,12,24,18),g);A.position.y=122;const x=Math.max(40,l.h-140),_=new ke(new Ht(1.4,2.6,x,8),g);_.position.y=136+x/2,[T,A,_].forEach(k=>{k.castShadow=!0,b.push(k.geometry),v.add(k)}),v.position.set(l.x,l.y-2,l.z),s.add(v)});const ze=[...ft],bt=n?4500:16e3;o.green.filter(l=>/^(park|forest|garden|golf)$/.test(l.kind)).map(l=>({g:l,c:wt(l.outer)})).filter(l=>Math.hypot(l.c[0],l.c[1])<p).sort((l,v)=>Math.hypot(l.c[0],l.c[1])-Math.hypot(v.c[0],v.c[1])).forEach(({g:l})=>{if(ze.length>=bt)return;let v=1/0,g=-1/0,T=1/0,A=-1/0;l.outer.forEach(([H,W])=>{v=Math.min(v,H),g=Math.max(g,H),T=Math.min(T,W),A=Math.max(A,W)});const x=It(Mt("g"+Math.round(v)+":"+Math.round(T))),_=(g-v)*(A-T),k=l.kind==="forest"?70:l.kind==="golf"?900:160,F=Math.min(l.kind==="forest"?1400:700,Math.round(_/k));for(let H=0,W=0;H<F*3&&W<F&&ze.length<bt;H++){const K=v+x()*(g-v),Y=T+x()*(A-T);if(!lt(K,Y,l.outer)||(l.holes||[]).some(X=>lt(K,Y,X))||u(K,Y,3)||z(K,Y)||I(K,Y))continue;const V=mo(l.kind==="forest"?rs:is,x());ze.push([K,r(K,Y),Y,V[2]+x()*(V[3]-V[2]),V[0]]),W++}});const qe=ho(a),pt=ho(a,0),zo=320;[...Object.values(qe),...Object.values(pt)].forEach(l=>b.push(l)),c.tree=et({vertexColors:!0},.95);const za=[];let Na=0;{const l={};ze.slice(0,bt).forEach(v=>{const g=(qe[v[4]]?v[4]:"zelkova")+(Math.hypot(v[0],v[2])<zo?"":"~");(l[g]||(l[g]=[])).push(v)}),Object.entries(l).forEach(([v,g])=>{const T=v.endsWith("~"),A=new Gt(T?pt[v.slice(0,-1)]:qe[v],c.tree,g.length);g.forEach(([x,_,k,F],H)=>{const W=((x*13.1+k*7.7)%1+1)%1,K=((x*3.7-k*11.3)%1+1)%1,Y=((x*5.9+k*2.3)%1+1)%1,V=.82+K*.38;Ue(A,H,x,_,k,F*V,F,F*(.86+Y*.3),(x*7.3+k)%6.28);const X=.84+W*.28;A.setColorAt(H,re.setRGB(X*(1+(K-.5)*.08),X*(1+(Y-.5)*.06),X*(1-(K-.5)*.1)))}),A.castShadow=!0,A.receiveShadow=!0,A.name="trees-"+v,s.add(A),za.push(A),Na+=g.length})}c.edge=new jt({color:a.edge.clone(),transparent:!0,opacity:.16}),c.contour=new jt({color:a.edge.clone(),transparent:!0,opacity:.12}),c.shore=new jt({color:a.edge.clone(),transparent:!0,opacity:.28}),c.rail=new jt({color:a.rail.clone()}),c.railing=new jt({color:a.edge.clone(),transparent:!0,opacity:.35});const Ut=(l,v)=>{l.length&&s.add(N(new nn(Kn(l),v)))};Ut(we,c.edge),Ut(me.contour,c.contour),Ut(me.shore,c.shore),Ut(me.rail,c.rail),Ut(me.railing,c.railing);const No=(o.labels||[]).map(l=>({...l,y:(l.y||0)+r(l.x,l.z)}));function Ia(l){const v=l.flat??1;["ground","walk","asph","mark","deck"].forEach(g=>c[g].color.setScalar(v)),c.outer.color.copy(l.ground).multiplyScalar(v)}Ia(a);function Io(l){a=l,Z(l),c.pier.color.copy(l.bridge),Ia(l),c.water&&c.water.color.copy(l.water),["edge","contour","shore","railing"].forEach(g=>c[g].color.copy(l.edge)),c.rail.color.copy(l.rail),fa(Ye.geometry,l.walk),fa(je.geometry,l.asphalt),fa(Ze.geometry,l.bridge);const v=Oe.geometry.attributes.color;for(let g=0;g<v.count;g++){const A=v.getX(g)>v.getZ(g)+.15?l.markY:l.mark;v.setXYZ(g,A.r,A.g,A.b)}v.needsUpdate=!0,o.buildings.forEach((g,T)=>{const A=ye[T];if(!A)return;const x=Ca[g.kind]?g.kind:"com",_=It(Mt("b"+(g.id||T)));A[4]=uo(l,x,_),A[5]=l.roof.clone().multiplyScalar(.93+_()*.07)}),Oa(Fa),[...Object.values(qe),...Object.values(pt)].forEach(g=>Do(g,l))}function fa(l,v){const g=l.attributes.color;for(let T=0;T<g.count;T++)g.setXYZ(T,v.r,v.g,v.b);g.needsUpdate=!0}let Fa=null;function Oa(l){Fa=l;const v=st.attributes.color,g=Ke.attributes.color;ye.forEach((T,A)=>{if(!T)return;const x=l?l(A):null,_=x||T[4],k=x||T[5];for(let F=T[0];F<T[0]+T[1];F++)v.setXYZ(F,_.r,_.g,_.b);for(let F=T[2];F<T[2]+T[3];F++)g.setXYZ(F,k.r,k.g,k.b);if(T[7]){const F=x||T[8]||T[5];for(let H=T[6];H<T[6]+T[7];H++)g.setXYZ(H,F.r,F.g,F.b)}}),v.needsUpdate=!0,g.needsUpdate=!0}function Fo(){b.forEach(l=>l.dispose()),P.forEach(l=>l.dispose()),Object.values(c).forEach(l=>l.dispose()),s.traverse(l=>{l.isInstancedMesh&&l.dispose()})}const Oo=[c.ground,c.outer];return{group:s,terrain:r,labels:No,update:Io,setHeat:Oa,dispose:Fo,stencilMats:Oo,walls:Re,stats:{buildings:o.buildings.length,roads:o.roads.length,trees:Na,species:new Set(za.map(l=>l.name.replace("~",""))).size,crossings:We.length,source:o.source}}}const us={scene:"#f4f5f6",skyTop:"#c9dbea",skyHor:"#f4f6f8",ground:"#e9e6e0",asphalt:"#cac8c4",walk:"#dedad3",curb:"#bdb9b2",mark:"#ffffff",markY:"#e3b341",water:"#b7cad1",bank:"#d3cfc7",park:"#d2dbc4",forest:"#bccab0",grass:"#dbe2cf",pitch:"#c9d9b6",sand:"#e6dcc6",wRes:"#f3f1ed",wCom:"#e9e6e1",wHouse:"#e6ded2",wTower:"#dfe4e7",wInd:"#dfdcd6",wCivic:"#ebe2d3",roof:"#f6f5f2",pjRes:"#ece2d2",pjBase:"#b8a792",pjOffice:"#d3dce3",pjMech:"#8b9197",pjGlass:"#4f7088",glass:"#8ea2ad",film:"#8cc6be",interior:"#f1e9d6",lit:"#ffcf8a",frame:"#4a4d50",crown:"#a7bb96",trunk:"#8a7865",concrete:"#cbc8c2",form:"#e98a3c",ply:"#d7b27c",duct:"#b8bdc1",pipeR:"#cf4637",pipeB:"#3d7bc4",tray:"#ddb03a",soil:"#b69b7c",pitWall:"#a9a59d",steel:"#55626e",crane:"#efb12a",fence:"#f1f0ec",fenceBand:"#2f6f5e",container:"#dfe5ea",site:"#f1efea",lot:"#ecebe6",edge:"#2a2825",ballast:"#c5bfb5",rail:"#6b6660",bridge:"#d9d6d0"},hs={scene:"#f4f5f6",skyTop:"#c9dbea",skyHor:"#f4f6f8",ground:"#e9eaeb",asphalt:"#b9bcc0",walk:"#dcdddf",curb:"#c3c5c8",mark:"#ffffff",markY:"#e2b23c",water:"#8fb0c2",bank:"#d2d3d4",park:"#c5d3b3",forest:"#a9bd97",grass:"#d3ddc4",pitch:"#b9d09e",sand:"#e3dccb",wRes:"#f2f2f1",wCom:"#e7e8e9",wHouse:"#e6e2dc",wTower:"#dfe4e8",wInd:"#e0e0df",wCivic:"#eae5dc",roof:"#f2f2f2",pjRes:"#ece2d2",pjBase:"#b8a792",pjOffice:"#d3dce3",pjMech:"#8b9197",pjGlass:"#4f7088",glass:"#7f97a6",film:"#84c1b9",interior:"#efe8d6",lit:"#ffcf8a",frame:"#45484c",crown:"#8fae79",trunk:"#7a6a59",concrete:"#c6c5c1",form:"#e9853a",ply:"#d8b27a",duct:"#b3b9be",pipeR:"#cf4637",pipeB:"#3d7bc4",tray:"#ddb03a",soil:"#ad9273",pitWall:"#a3a29e",steel:"#4f5b67",crane:"#f0b323",fence:"#f3f3f2",fenceBand:"#2f6f5e",container:"#dde4ea",site:"#efeff0",lot:"#e9e9ea",edge:"#1f2023",ballast:"#c4c1bc",rail:"#66666a",bridge:"#d6d6d8"},go={"--model":"#ffffff","--model-na":"#e8e8ea","--heat-lo":"#f0f0f1","--heat-hi":"#0c6f68"},ds=o=>"--s-"+o.replace(/[A-Z]/g,e=>"-"+e.toLowerCase());function Vs({day:o=!1,light:e=!1}={}){const a=typeof document<"u"?getComputedStyle(document.documentElement):null,t={};for(const[s,i]of Object.entries(us)){const r=e?hs[s]:a&&!o?a.getPropertyValue(ds(s)).trim():"";t[s]=new ve(r||i)}const n=(s,i)=>{const r=e&&go[s]?go[s]:a?a.getPropertyValue(s).trim():"";return new ve(r||i)};return t.accent=n("--accent","#eb6834"),t.use={res:n("--res","#1f9e95"),officetel:n("--officetel","#8fcfc7"),office:n("--office","#2a78d6"),retail:n("--retail","#d6d2c6"),lobby:n("--retail","#d6d2c6"),refuge:n("--refuge","#eb6834"),mech:n("--mech","#57554f")},Object.entries($o).forEach(([s,i])=>{t.use[s]||(t.use[s]=n(i.tok,"#9a9aa0"))}),t.model=n("--model","#ffffff"),t.na=n("--model-na","#e7e4df"),t.heatLo=n("--heat-lo","#efede7"),t.heatHi=n("--heat-hi","#0c6f68"),t.dark=o||e?!1:ms(),t.flat=1,t}function ms(){return typeof document>"u"?!1:document.documentElement.dataset.theme!=="light"}const ta={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class Ot{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const ps=new rn(-1,1,1,-1,0,1);class gs extends ra{constructor(){super(),this.setAttribute("position",new Tt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Tt([0,2,0,0,2,0],2))}}const vs=new gs;class Ra{constructor(e){this._mesh=new ke(vs,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,ps)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class ys extends Ot{constructor(e,a){super(),this.textureID=a!==void 0?a:"tDiffuse",e instanceof yt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=St.clone(e.uniforms),this.material=new yt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Ra(this.material)}render(e,a,t){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=t.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(a),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class vo extends Ot{constructor(e,a){super(),this.scene=e,this.camera=a,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,a,t){const n=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let i,r;this.inverse?(i=0,r=1):(i=1,r=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),s.buffers.stencil.setFunc(n.ALWAYS,i,4294967295),s.buffers.stencil.setClear(r),s.buffers.stencil.setLocked(!0),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(a),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(n.EQUAL,1,4294967295),s.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),s.buffers.stencil.setLocked(!0)}}class ws extends Ot{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class xs{constructor(e,a){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),a===void 0){const t=e.getSize(new le);this._width=t.width,this._height=t.height,a=new na(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:sa}),a.texture.name="EffectComposer.rt1"}else this._width=a.width,this._height=a.height;this.renderTarget1=a,this.renderTarget2=a.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ys(ta),this.copyPass.material.blending=it,this.clock=new ln}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,a){this.passes.splice(a,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const a=this.passes.indexOf(e);a!==-1&&this.passes.splice(a,1)}isLastEnabledPass(e){for(let a=e+1;a<this.passes.length;a++)if(this.passes[a].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const a=this.renderer.getRenderTarget();let t=!1;for(let n=0,s=this.passes.length;n<s;n++){const i=this.passes[n];if(i.enabled!==!1){if(i.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),i.render(this.renderer,this.writeBuffer,this.readBuffer,e,t),i.needsSwap){if(t){const r=this.renderer.getContext(),u=this.renderer.state.buffers.stencil;u.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),u.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}vo!==void 0&&(i instanceof vo?t=!0:i instanceof ws&&(t=!1))}}this.renderer.setRenderTarget(a)}reset(e){if(e===void 0){const a=this.renderer.getSize(new le);this._pixelRatio=this.renderer.getPixelRatio(),this._width=a.width,this._height=a.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,a){this._width=e,this._height=a;const t=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(t,n),this.renderTarget2.setSize(t,n);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(t,n)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class bs extends Ot{constructor(e,a,t=null,n=null,s=null){super(),this.scene=e,this.camera=a,this.overrideMaterial=t,this.clearColor=n,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new ve}render(e,a,t){const n=e.autoClear;e.autoClear=!1;let s,i;this.overrideMaterial!==null&&(i=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:t),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=i),e.autoClear=n}}const Qt={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:"x",SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new le},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Vt},cameraProjectionMatrixInverse:{value:new Vt},cameraWorldMatrix:{value:new Vt},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new ee(-1,-1,-1)},sceneBoxMax:{value:new ee(1,1,1)}},vertexShader:`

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
		}`};function Ms(o=5){const e=Math.floor(o)%2===0?Math.floor(o)+1:Math.floor(o),a=Es(e),t=a.length,n=new Uint8Array(t*4);for(let i=0;i<t;++i){const r=a[i],u=2*Math.PI*r/t,h=new ee(Math.cos(u),Math.sin(u),0).normalize();n[i*4]=(h.x*.5+.5)*255,n[i*4+1]=(h.y*.5+.5)*255,n[i*4+2]=127,n[i*4+3]=255}const s=new _a(n,e,e);return s.wrapS=Ft,s.wrapT=Ft,s.needsUpdate=!0,s}function Es(o){const e=Math.floor(o)%2===0?Math.floor(o)+1:Math.floor(o),a=e*e,t=Array(a).fill(0);let n=Math.floor(e/2),s=e-1;for(let i=1;i<=a;){if(n===-1&&s===e?(s=e-2,n=0):(s===e&&(s=0),n<0&&(n=e-1)),t[n*e+s]!==0){s-=2,n++;continue}else t[n*e+s]=i++;s++,n--}return t}const ea={defines:{SAMPLES:16,SAMPLE_VECTORS:Ao(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new le},cameraProjectionMatrixInverse:{value:new Vt},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function Ao(o,e,a){const t=Ss(o,e,a);let n="vec3[SAMPLES](";for(let s=0;s<o;s++){const i=t[s];n+=`vec3(${i.x}, ${i.y}, ${i.z})${s<o-1?",":")"}`}return n}function Ss(o,e,a){const t=[];for(let n=0;n<o;n++){const s=2*Math.PI*e*n/o,i=Math.pow(n/(o-1),a);t.push(new ee(Math.cos(s),Math.sin(s),i))}return t}class Ts{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let a=0;a<256;a++)this.p[a]=Math.floor(e.random()*256);this.perm=[];for(let a=0;a<512;a++)this.perm[a]=this.p[a&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}dot(e,a,t){return e[0]*a+e[1]*t}dot3(e,a,t,n){return e[0]*a+e[1]*t+e[2]*n}dot4(e,a,t,n,s){return e[0]*a+e[1]*t+e[2]*n+e[3]*s}noise(e,a){let t,n,s;const i=.5*(Math.sqrt(3)-1),r=(e+a)*i,u=Math.floor(e+r),h=Math.floor(a+r),d=(3-Math.sqrt(3))/6,M=(u+h)*d,E=u-M,p=h-M,c=e-E,b=a-p;let P,N;c>b?(P=1,N=0):(P=0,N=1);const z=c-P+d,U=b-N+d,S=c-1+2*d,R=b-1+2*d,I=u&255,m=h&255,y=this.perm[I+this.perm[m]]%12,C=this.perm[I+P+this.perm[m+N]]%12,w=this.perm[I+1+this.perm[m+1]]%12;let D=.5-c*c-b*b;D<0?t=0:(D*=D,t=D*D*this.dot(this.grad3[y],c,b));let L=.5-z*z-U*U;L<0?n=0:(L*=L,n=L*L*this.dot(this.grad3[C],z,U));let G=.5-S*S-R*R;return G<0?s=0:(G*=G,s=G*G*this.dot(this.grad3[w],S,R)),70*(t+n+s)}noise3d(e,a,t){let n,s,i,r;const h=(e+a+t)*.3333333333333333,d=Math.floor(e+h),M=Math.floor(a+h),E=Math.floor(t+h),p=1/6,c=(d+M+E)*p,b=d-c,P=M-c,N=E-c,z=e-b,U=a-P,S=t-N;let R,I,m,y,C,w;z>=U?U>=S?(R=1,I=0,m=0,y=1,C=1,w=0):z>=S?(R=1,I=0,m=0,y=1,C=0,w=1):(R=0,I=0,m=1,y=1,C=0,w=1):U<S?(R=0,I=0,m=1,y=0,C=1,w=1):z<S?(R=0,I=1,m=0,y=0,C=1,w=1):(R=0,I=1,m=0,y=1,C=1,w=0);const D=z-R+p,L=U-I+p,G=S-m+p,$=z-y+2*p,Z=U-C+2*p,ie=S-w+2*p,fe=z-1+3*p,Ie=U-1+3*p,ae=S-1+3*p,_e=d&255,Te=M&255,me=E&255,We=this.perm[_e+this.perm[Te+this.perm[me]]]%12,$e=this.perm[_e+R+this.perm[Te+I+this.perm[me+m]]]%12,Ge=this.perm[_e+y+this.perm[Te+C+this.perm[me+w]]]%12,tt=this.perm[_e+1+this.perm[Te+1+this.perm[me+1]]]%12;let De=.6-z*z-U*U-S*S;De<0?n=0:(De*=De,n=De*De*this.dot3(this.grad3[We],z,U,S));let Ae=.6-D*D-L*L-G*G;Ae<0?s=0:(Ae*=Ae,s=Ae*Ae*this.dot3(this.grad3[$e],D,L,G));let Se=.6-$*$-Z*Z-ie*ie;Se<0?i=0:(Se*=Se,i=Se*Se*this.dot3(this.grad3[Ge],$,Z,ie));let ne=.6-fe*fe-Ie*Ie-ae*ae;return ne<0?r=0:(ne*=ne,r=ne*ne*this.dot3(this.grad3[tt],fe,Ie,ae)),32*(n+s+i+r)}noise4d(e,a,t,n){const s=this.grad4,i=this.simplex,r=this.perm,u=(Math.sqrt(5)-1)/4,h=(5-Math.sqrt(5))/20;let d,M,E,p,c;const b=(e+a+t+n)*u,P=Math.floor(e+b),N=Math.floor(a+b),z=Math.floor(t+b),U=Math.floor(n+b),S=(P+N+z+U)*h,R=P-S,I=N-S,m=z-S,y=U-S,C=e-R,w=a-I,D=t-m,L=n-y,G=C>w?32:0,$=C>D?16:0,Z=w>D?8:0,ie=C>L?4:0,fe=w>L?2:0,Ie=D>L?1:0,ae=G+$+Z+ie+fe+Ie,_e=i[ae][0]>=3?1:0,Te=i[ae][1]>=3?1:0,me=i[ae][2]>=3?1:0,We=i[ae][3]>=3?1:0,$e=i[ae][0]>=2?1:0,Ge=i[ae][1]>=2?1:0,tt=i[ae][2]>=2?1:0,De=i[ae][3]>=2?1:0,Ae=i[ae][0]>=1?1:0,Se=i[ae][1]>=1?1:0,ne=i[ae][2]>=1?1:0,at=i[ae][3]>=1?1:0,ft=C-_e+h,Fe=w-Te+h,ot=D-me+h,Be=L-We+h,xt=C-$e+2*h,ut=w-Ge+2*h,Ye=D-tt+2*h,je=L-De+2*h,Oe=C-Ae+3*h,Ze=w-Se+3*h,He=D-ne+3*h,nt=L-at+3*h,Xe=C-1+4*h,ht=w-1+4*h,dt=D-1+4*h,mt=L-1+4*h,Ue=P&255,pe=N&255,Me=z&255,ye=U&255,f=r[Ue+r[pe+r[Me+r[ye]]]]%32,j=r[Ue+_e+r[pe+Te+r[Me+me+r[ye+We]]]]%32,q=r[Ue+$e+r[pe+Ge+r[Me+tt+r[ye+De]]]]%32,Q=r[Ue+Ae+r[pe+Se+r[Me+ne+r[ye+at]]]]%32,ue=r[Ue+1+r[pe+1+r[Me+1+r[ye+1]]]]%32;let we=.6-C*C-w*w-D*D-L*L;we<0?d=0:(we*=we,d=we*we*this.dot4(s[f],C,w,D,L));let re=.6-ft*ft-Fe*Fe-ot*ot-Be*Be;re<0?M=0:(re*=re,M=re*re*this.dot4(s[j],ft,Fe,ot,Be));let st=.6-xt*xt-ut*ut-Ye*Ye-je*je;st<0?E=0:(st*=st,E=st*st*this.dot4(s[q],xt,ut,Ye,je));let Ke=.6-Oe*Oe-Ze*Ze-He*He-nt*nt;Ke<0?p=0:(Ke*=Ke,p=Ke*Ke*this.dot4(s[Q],Oe,Ze,He,nt));let Re=.6-Xe*Xe-ht*ht-dt*dt-mt*mt;return Re<0?c=0:(Re*=Re,c=Re*Re*this.dot4(s[ue],Xe,ht,dt,mt)),27*(d+M+E+p+c)}}class rt extends Ot{constructor(e,a,t,n,s,i,r){super(),this.width=t!==void 0?t:512,this.height=n!==void 0?n:512,this.clear=!0,this.camera=a,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=new Map,this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Ms(),this.pdNoiseTexture=this.generateNoise(),this.gtaoRenderTarget=new na(this.width,this.height,{type:sa}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new yt({defines:Object.assign({},Qt.defines),uniforms:St.clone(Qt.uniforms),vertexShader:Qt.vertexShader,fragmentShader:Qt.fragmentShader,blending:it,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.definesPERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new cn,this.normalMaterial.blending=it,this.pdMaterial=new yt({defines:Object.assign({},ea.defines),uniforms:St.clone(ea.uniforms),vertexShader:ea.vertexShader,fragmentShader:ea.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new yt({defines:Object.assign({},Jt.defines),uniforms:St.clone(Jt.uniforms),vertexShader:Jt.vertexShader,fragmentShader:Jt.fragmentShader,blending:it}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new yt({uniforms:St.clone(ta.uniforms),vertexShader:ta.vertexShader,fragmentShader:ta.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:Ya,blendDst:Bt,blendEquation:$t,blendSrcAlpha:Ba,blendDstAlpha:Bt,blendEquationAlpha:$t}),this.blendMaterial=new yt({uniforms:St.clone(Ea.uniforms),vertexShader:Ea.vertexShader,fragmentShader:Ea.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:fn,blendSrc:Ya,blendDst:Bt,blendEquation:$t,blendSrcAlpha:Ba,blendDstAlpha:Bt,blendEquationAlpha:$t}),this.fsQuad=new Ra(null),this.originalClearColor=new ve,this.setGBuffer(s?s.depthTexture:void 0,s?s.normalTexture:void 0),i!==void 0&&this.updateGtaoMaterial(i),r!==void 0&&this.updatePdMaterial(r)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this.fsQuad.dispose()}setGBuffer(e,a){e!==void 0?(this.depthTexture=e,this.normalTexture=a,this._renderGBuffer=!1):(this.depthTexture=new un,this.depthTexture.format=hn,this.depthTexture.type=dn,this.normalRenderTarget=new na(this.width,this.height,{minFilter:Za,magFilter:Za,type:sa,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0);const t=this.normalTexture?1:0,n=this.depthTexture===this.normalTexture?"w":"x";this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=t,this.gtaoMaterial.defines.DEPTH_SWIZZLING=n,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=t,this.pdMaterial.defines.DEPTH_SWIZZLING=n,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let a=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,a=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,a=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,a=!0),a&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Ao(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,a,t){switch(this._renderGBuffer&&(this.overrideVisibility(),this.renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this.restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this.renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case rt.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=t.texture,this.copyMaterial.blending=it,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:a);break;case rt.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=it,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:a);break;case rt.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=it,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:a);break;case rt.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:a);break;case rt.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=it,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:a);break;case rt.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=t.texture,this.copyMaterial.blending=it,this.renderPass(e,this.copyMaterial,this.renderToScreen?null:a),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.renderPass(e,this.blendMaterial,this.renderToScreen?null:a);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}renderPass(e,a,t,n,s){e.getClearColor(this.originalClearColor);const i=e.getClearAlpha(),r=e.autoClear;e.setRenderTarget(t),e.autoClear=!1,n!=null&&(e.setClearColor(n),e.setClearAlpha(s||0),e.clear()),this.fsQuad.material=a,this.fsQuad.render(e),e.autoClear=r,e.setClearColor(this.originalClearColor),e.setClearAlpha(i)}renderOverride(e,a,t,n,s){e.getClearColor(this.originalClearColor);const i=e.getClearAlpha(),r=e.autoClear;e.setRenderTarget(t),e.autoClear=!1,n=a.clearColor||n,s=a.clearAlpha||s,n!=null&&(e.setClearColor(n),e.setClearAlpha(s||0),e.clear()),this.scene.overrideMaterial=a,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=r,e.setClearColor(this.originalClearColor),e.setClearAlpha(i)}setSize(e,a){this.width=e,this.height=a,this.gtaoRenderTarget.setSize(e,a),this.normalRenderTarget.setSize(e,a),this.pdRenderTarget.setSize(e,a),this.gtaoMaterial.uniforms.resolution.value.set(e,a),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,a),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}overrideVisibility(){const e=this.scene,a=this._visibilityCache;e.traverse(function(t){a.set(t,t.visible),(t.isPoints||t.isLine)&&(t.visible=!1)})}restoreVisibility(){const e=this.scene,a=this._visibilityCache;e.traverse(function(t){const n=a.get(t);t.visible=n}),a.clear()}generateNoise(e=64){const a=new Ts,t=e*e*4,n=new Uint8Array(t);for(let i=0;i<e;i++)for(let r=0;r<e;r++){const u=i,h=r;n[(i*e+r)*4]=(a.noise(u,h)*.5+.5)*255,n[(i*e+r)*4+1]=(a.noise(u+e,h)*.5+.5)*255,n[(i*e+r)*4+2]=(a.noise(u,h+e)*.5+.5)*255,n[(i*e+r)*4+3]=(a.noise(u+e,h+e)*.5+.5)*255}const s=new _a(n,e,e,bo,mn);return s.wrapS=Ft,s.wrapT=Ft,s.needsUpdate=!0,s}}rt.OUTPUT={Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const Ps={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};class Cs extends Ot{constructor(){super();const e=Ps;this.uniforms=St.clone(e.uniforms),this.material=new pn({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Ra(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,a,t){this.uniforms.tDiffuse.value=t.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},gn.getTransfer(this._outputColorSpace)===vn&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===yn?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===wn?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===xn?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Eo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===bn&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(a),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const ks=`
varying vec3 vDir;
void main() {
  vDir = normalize(position);
  vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  gl_Position = p.xyww;
}`,_s=`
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
}`,Ro="bim-gl-lite";function Ws(){const o=typeof navigator<"u"?navigator:{},e=typeof window<"u"?window:{},a=(o.maxTouchPoints||0)>1&&!!(e.matchMedia&&e.matchMedia("(pointer: coarse)").matches),t=/iPad|iPhone|iPod/.test(o.userAgent||"")||/Macintosh/.test(o.userAgent||"")&&(o.maxTouchPoints||0)>1,n=!!(o.deviceMemory&&o.deviceMemory<=4);let s=!1;try{s=sessionStorage.getItem(Ro)==="1"}catch{}const i=(e.innerWidth||1200)<700;return{lite:i||a||t||n||s,mobile:a||t,lost:s,dprMax:s?1:a||t||i?1.5:2,shadow:s?1024:i||a||t||n?2048:4096}}function $s(o,e,{onLost:a,onRestored:t}={}){let n=null;const s=r=>{r.preventDefault();try{sessionStorage.setItem(Ro,"1")}catch{}e&&!n&&(n=document.createElement("div"),n.className="gl-lost",n.setAttribute("role","status"),n.textContent="3D 화면을 다시 불러오는 중입니다 (그래픽 메모리 부족). 잠시 뒤에도 비어 있으면 화면을 새로 고쳐 주세요.",e.appendChild(n)),a&&a()},i=()=>{n&&(n.remove(),n=null),t&&t()};return o.addEventListener("webglcontextlost",s,!1),o.addEventListener("webglcontextrestored",i,!1),()=>{o.removeEventListener("webglcontextlost",s),o.removeEventListener("webglcontextrestored",i),n&&n.remove()}}function Ds(o){try{const e=o.getContext(),a=e.getExtension("WEBGL_debug_renderer_info"),t=a?e.getParameter(a.UNMASKED_RENDERER_WEBGL):e.getParameter(e.RENDERER);return/swiftshader|llvmpipe|softpipe|software|basic render/i.test(String(t))}catch{return!1}}function yo(){return new yt({uniforms:{uTop:{value:new ve},uHor:{value:new ve},uGround:{value:new ve},uSun:{value:new ee(.3,.6,.4)},uSunCol:{value:new ve(1,.95,.85)},uScale:{value:1},uCloud:{value:0}},vertexShader:ks,fragmentShader:_s,side:Tn,depthWrite:!1,depthTest:!1,fog:!1})}function Bs(o,e,{lite:a=!1}={}){o.toneMapping=Eo,o.toneMappingExposure=1,o.outputColorSpace=Mo;const t=yo(),n=new ke(new Xa(1,48,24),t);n.renderOrder=-1e3,n.frustumCulled=!1,n.scale.setScalar(2e4),n.onBeforeRender=(y,C,w)=>{n.position.copy(w.position),n.updateMatrixWorld()},e.add(n);const s=new Mn(o),i=new En,r=yo();r.depthTest=!0,i.add(new ke(new Xa(50,48,24),r));let u=null;e.fog=new Sn(16777215,0);let h=11e-5,d=null,M=null,E=null,p=null,c=null;const b=typeof location<"u"&&/[?&]ao=1/.test(location.search);if(!a&&o.capabilities.isWebGL2&&!Ds(o)||b)try{const y=new na(2,2,{type:sa,depthBuffer:!0,stencilBuffer:!0,samples:4});d=new xs(o,y),M=new bs(e,new Ka),d.addPass(M),E=new rt(e,new Ka,2,2),E.updateGtaoMaterial({radius:6,distanceExponent:1.4,thickness:6,distanceFallOff:1,scale:1.05,samples:16}),E.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:6,rings:2,samples:16}),E.blendIntensity=.85,E.overrideVisibility=function(){const C=this._visibilityCache;this.scene.traverse(w=>{C.set(w,w.visible);const D=w.material;(w.isPoints||w.isLine||w.isSprite||w.userData.noAO||w===n||D&&!Array.isArray(D)&&(D.colorWrite===!1||D.transparent&&D.opacity<.6))&&(w.visible=!1)})},d.addPass(E),p=new Cs,d.addPass(p)}catch{d=null}function P(y){if(c===y||(c=y,e.fog.density=y.isPerspectiveCamera?h:0,!d))return;M.camera=y,E.camera=y;const C=y.isPerspectiveCamera?1:0;E.gtaoMaterial.defines.PERSPECTIVE_CAMERA!==C&&(E.gtaoMaterial.defines.PERSPECTIVE_CAMERA=C,E.gtaoMaterial.needsUpdate=!0,E.depthRenderMaterial.defines.PERSPECTIVE_CAMERA=C,E.depthRenderMaterial.needsUpdate=!0)}function N(y,C,w=!0){const D=y.dark,L=y.skyTop.clone(),G=y.skyHor.clone(),$=y.ground.clone().multiplyScalar(D?.6:.55);[t,r].forEach(Z=>{Z.uniforms.uTop.value.copy(L),Z.uniforms.uHor.value.copy(G),Z.uniforms.uGround.value.copy($),C&&Z.uniforms.uSun.value.copy(C),Z.uniforms.uSunCol.value.setRGB(1,.94,.84).multiplyScalar(w&&!D?1:0)}),r.uniforms.uScale.value=D?2.2:.5,t.uniforms.uScale.value=1,t.uniforms.uCloud.value=D?0:1,e.fog.color.copy(G),h=D?16e-5:11e-5,c&&(e.fog.density=c.isPerspectiveCamera?h:0),o.toneMappingExposure=D?.95:1,u&&u.dispose(),u=s.fromScene(i,.02),e.environment=u.texture,E&&(E.blendIntensity=D?.7:.85)}let z="";function U(y,C,w){if(!d)return;const D=y+"x"+C+"@"+w;D!==z&&(z=D,d.setPixelRatio(Math.min(w,1.5)),d.setSize(y,C))}let S=!0;function R(y){S=!!y}function I(y){P(y),d&&S?d.render():o.render(e,y)}function m(){u&&u.dispose(),s.dispose(),t.dispose(),r.dispose(),n.geometry.dispose(),d&&(E.dispose(),d.dispose()),e.remove(n)}return{applyTheme:N,setSize:U,render:I,setCamera:P,setAO:R,dispose:m,get ao(){return!!d&&S},get hasAO(){return!!d}}}export{zt as B,Hn as F,Xn as N,Us as O,At as P,ss as S,Is as a,Os as b,$n as c,qn as d,ts as e,Ns as f,ba as g,Kt as h,Ws as i,Bs as j,zs as k,ms as l,$s as m,Vs as n,Fs as o,Ls as p,ro as q,Ln as r,et as s,js as t,Hs as u,jn as v,ho as w,mo as x,Gs as y,Ds as z};
