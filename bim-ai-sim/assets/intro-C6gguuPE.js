import{W as c,U as g,K as b,R as h,r as w,p as T,f as v,w as E}from"./index-1c0XchmQ.js";import{c as O}from"./sys-BWamd7GP.js";const y="BIM·AI 건설 시뮬레이터",p=[["01","용도","무엇을 지을지: 주거·오피스·반도체·박물관·플랜트","use","USE"],["02","입지","전국 후보지를 용도별 기준으로 평가","site","SITE"],["03","매스","형태를 고르고 동을 배치하고 물량 산출","mass","MASS"],["04","공법·재료","공종마다 AI가 공법을 추천하고 시공을 시뮬레이션","method","METHOD"],["05","4D·간섭","공정을 짜고 간섭을 찾아 AI가 최적화","process","CLASH"],["06","5D 예산","공정에 따라 쌓이는 공사비","budget","COST"],["07","위험 예측","위험 등록부와 몬테카를로 확률","risk","RISK"]],d=(l,r=0)=>{const a=Math.sin(l*12.9898+r*78.233)*43758.5453;return a-Math.floor(a)};function P(l){document.title="BIM·AI 건설 시뮬레이터";const r=c.reduce((s,i)=>s+i.opts.length,0);l.innerHTML=`<section class="intro sysx" aria-label="시작 화면">
    <aside class="ix-pipe" aria-hidden="true">
      <div class="ix-ph"><span class="ix-code">7단계 결과 예시</span><b id="ip-use">—</b><span class="ix-pct" id="ip-pct">000%</span></div>
      <div class="ix-pbar"><i id="ip-bar"></i></div>
      <ol class="ix-rows" id="ip-rows">${p.map(([s,i,,,e],t)=>`<li data-i="${t}"><span class="c">${s}</span><span class="n"><em>${e}</em><b>${i}</b></span><span class="o" id="ip-o${t}">—</span><span class="s" id="ip-s${t}">IDLE</span><i class="b"><i></i></i></li>${t<p.length-1?'<li class="ar" aria-hidden="true"><i></i><i></i><i></i></li>':""}`).join("")}</ol>
    </aside>
    <div class="intro-copy">
      <h1>Build it <em>before</em><br>you build it<span class="ix-dot">.</span></h1>
      <p>용도를 정하고, 전국에서 입지를 고르고, 형태를 만들고, 공법을 고르고,<br>공정·간섭·예산·위험까지 BIM 모델 하나로 계산합니다. 짓기 전에 화면 위에서 먼저 지어 봅니다.</p>
      <dl class="intro-stats">
        <div><dt>용도</dt><dd id="is-u">0</dd></div>
        <div><dt>전국 후보지</dt><dd id="is-s">0</dd></div>
        <div><dt>공법·기술</dt><dd id="is-m">0</dd></div>
        <div><dt>위험 모델</dt><dd id="is-r">0</dd></div>
      </dl>
      <div class="intro-cta">
        <a class="btn acc big ix-go" href="#/use" id="i-start">시작하기 <span class="ar" aria-hidden="true">→</span></a>
        <span class="note">01 용도부터 07 위험 예측까지, 7단계 <span class="ix-arrows" aria-hidden="true"><i>›</i><i>›</i><i>›</i></span></span>
      </div>
    </div>
    <ol class="intro-steps" id="i-steps">${p.map(([s,i,e,t])=>`<li><a href="#/${t}"><span class="n">${s}</span><b>${i}</b><span>${e}</span></a></li>`).join("")}</ol>
  </section>`;const a=s=>l.querySelector("#"+s);[["is-u",g.length],["is-s",b.length],["is-m",r],["is-r",h.length]].forEach(([s,i])=>O(a(s),i,{ms:1400}));const M=["office","fab","museum","hospital","dc","housing","logistics","hotel","arena","bio"].map(s=>g.find(i=>i.id===s)).filter(Boolean),x=a("ip-rows"),$=a("i-steps");function A(s,i){const e=w(s.id),t=e[0],n=t?T(t.site,s.id):null,o=c[Math.floor(d(i,3)*c.length)],u=o.opts[Math.floor(d(i,4)*o.opts.length)],f=6+Math.floor(d(i,5)*14),C=s.months?s.months[0]:30,R=s.months?s.months[1]:40,S=h[Math.floor(d(i,6)*h.length)];return{head:`${s.code} · ${s.en}`,out:[`${s.name}`,t?`${t.site.name} · ${t.score}점`:"—",n?`연면적 ${v(n.gfa/1e4,1)}만㎡ · 용적률 ${n.far}%`:"—",`${o.code} ${o.name} → ${u.name}`,`공기 ${Math.round((C+R)/2)}개월 · 간섭 ${f}→0건`,n?`공사비 ${E(n.cost)}`:"—",`P80 +${(4+d(i,7)*9).toFixed(1)}% · ${S.name}`],log:[`LOAD PROGRAM ${s.code} ${s.en} · 가중치 15항목`,`SITE.EVAL ${b.length} sites → ${e.length} eligible · TOP ${t?t.site.name:"—"}`,`MASS.GEN FAR ${n?n.far:"—"}% · GFA ${n?v(n.gfa):"—"}㎡`,`METHOD.REC ${c.length} WP × ${r} opts · ${o.code} → ${u.name}`,`CLASH.SCAN ${f} found → resequence → 0 open`,`COST.5D ${n?E(n.cost):"—"} · S-curve ok`,`RISK.MC n=2000 · ${S.name}`]}}function I(s,i,e){const t=x.querySelector(`li[data-i="${s}"]`);t&&(t.className=i,a("ip-s"+s).textContent="DONE ✓",e!=null&&(a("ip-o"+s).textContent=e),$.children[s]&&$.children[s].classList.toggle("live",i==="run"))}const m=A(M[0],1);return a("ip-use").textContent=m.head,p.forEach((s,i)=>I(i,"done",m.out[i])),a("ip-pct").textContent="",a("ip-bar").style.width="100%",()=>{}}export{P as mount,y as title};
