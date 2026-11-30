import{U as c,e as A,s as $,K as f,C as w,a as h,r as S,u as j,b as v,f as m}from"./index-CRE83koW.js";import{h as x,s as E,c as R,t as I,e as k,d as L,g as C}from"./sys-DC6e4f9a.js";const D="01 용도";function H(i){const r=Object.fromEntries(c.map(s=>[s.id,A(s.id)]));let l="all",o=$.get().use||"housing";const p=s=>i.querySelector("#"+s);i.innerHTML=x({title:"무엇을 지을까",dim:`${c.length}개 시설 용도 · ${h.length}개 분류 · 전국 후보지 ${f.length}곳`,desc:"용도를 고르면 입지 평가 기준과 가중치, 부지 규모, 매스 생성 규칙, 구조·공법 후보, 공사비·공기 기준이 함께 정해집니다. 다음 단계에서 이 용도에 맞는 전국 후보지를 순위로 봅니다.",stats:[["용도",`<b data-cu="${c.length}">0</b>`,"USE TYPES"],["후보지",`<b data-cu="${f.length}">0</b>`,"SITES · 18 REGIONS"],["평가 기준",`<b data-cu="${w.length}">0</b>`,"CRITERIA"]]})+`
  <div class="wrap">
    <section class="sx-sec" aria-label="용도 목록">
      ${E("01.1","시설 용도","카드를 누르면 고릅니다. 숫자는 이 용도로 갈 수 있는 전국 후보지 수입니다.")}
      <div id="u-tabs"></div>
      <div class="u-grid" id="u-grid" role="listbox" aria-label="시설 용도"></div>
    </section>
    <section class="sx-sec u-detail" id="u-detail" aria-live="polite"></section>
  </div>`,i.querySelectorAll("[data-cu]").forEach(s=>R(s,+s.dataset.cu));function b(){const s=[{k:"all",name:"전체",n:c.length},...h.map(t=>({k:t.k,name:t.name,n:c.filter(e=>e.cat===t.k).length}))];p("u-tabs").innerHTML=I(s,l,"data-cat","용도 분류")}function y(s){const t=s.id===o,e=Object.entries(s.w).sort((a,n)=>n[1]-a[1]).slice(0,4),d=Object.values(s.w).reduce((a,n)=>a+n,0)||1;return`<button type="button" class="u-card${t?" on":""}" data-use="${s.id}" role="option" aria-selected="${t}">
      <span class="u-top"><span class="u-code">${s.code}</span>${t?L("SELECTED"):`<span class="u-cat">${h.find(a=>a.k===s.cat).en}</span>`}</span>
      <span class="u-gl">${C(s,64)}</span>
      <span class="u-name">${s.name}</span>
      <span class="u-en">${s.en}</span>
      <span class="u-w">${e.map(([a,n])=>`<span><em>${v[a].name}</em><i style="width:${(n/d*100*2.2).toFixed(0)}%"></i></span>`).join("")}</span>
      <span class="u-foot"><span><b>${r[s.id]}</b> 후보지</span><span>${s.months[0]}–${s.months[1]}개월</span></span>
    </button>`}function u(){const s=c.filter(t=>l==="all"||t.cat===l);p("u-grid").innerHTML=s.map(y).join("")}function g(){const s=j(o),t=Object.values(s.w).reduce((a,n)=>a+n,0)||1,e=S(s.id).slice(0,5),d=w.map(a=>[a,s.w[a]||0]).sort((a,n)=>n[1]-a[1]);p("u-detail").innerHTML=`${E("01.2",`${s.name} <span class="muted">${s.code}</span>`,s.desc)}
      <div class="u-dgrid">
        <div class="panel pad">
          <div class="sec-h"><h2>입지 평가 가중치</h2><span class="hint">합계 100 · 다음 단계에서 바꿀 수 있습니다</span></div>
          <div class="u-wlist">${d.map(([a,n])=>`<div class="${n?"":"z"}"><span class="k">${v[a].name}<em>${v[a].en}</em></span><span class="sx-hbar acc"><i style="width:${(n/t*100*2.5).toFixed(1)}%"></i></span><span class="v">${n?Math.round(n/t*100):"—"}</span></div>`).join("")}</div>
        </div>
        <div class="panel pad">
          <div class="sec-h"><h2>계획 기준</h2><span class="hint">시뮬레이션 기본값</span></div>
          <dl class="kv">
            <div><dt>부지 규모</dt><dd>최소 ${m(s.area[0]/1e4,1)}ha · 적정 ${m(s.area[1]/1e4,1)}ha</dd></div>
            <div><dt>구조 형식</dt><dd>${s.struct}</dd></div>
            <div><dt>기본 용적률</dt><dd>${s.far}% · 가용 ${s.net}%</dd></div>
            <div><dt>공사비 기준</dt><dd>${m(s.cost)}만원/㎡ (연면적, 설비 구입비 제외)</dd></div>
            <div><dt>대표 공기</dt><dd>${s.months[0]}–${s.months[1]}개월</dd></div>
            <div><dt>성과 지표</dt><dd>${s.kpi}</dd></div>
          </dl>
          <span class="label-sm" style="display:block;margin-top:14px">필수 조건</span>
          <ul class="u-needs">${s.needs.map(a=>`<li>${k(a)}</li>`).join("")}</ul>
        </div>
        <div class="panel pad">
          <div class="sec-h"><h2>적합도 상위 후보지</h2><span class="hint">${r[s.id]}곳 중 · 기본 가중치</span></div>
          <ol class="u-top5">${e.map((a,n)=>`<li><span class="rk">${String(n+1).padStart(2,"0")}</span><span class="nm">${k(a.site.name)}<em>${a.site.region} · ${a.site.city}</em></span><span class="sc">${a.score}</span></li>`).join("")}</ol>
          <a class="btn acc wide" href="#/site">입지 후보 ${r[s.id]}곳 보기 <span class="ar">→</span></a>
        </div>
      </div>`}function T(s){if(s===o)return;o=s;const t=$.get(),e=S(s),d=t.site&&e.some(a=>a.site.id===t.site.id);$.set({use:s,site:d?t.site:e[0]?{id:e[0].site.id}:null}),u(),g()}i.addEventListener("click",s=>{const t=s.target.closest("[data-cat]");if(t){l=t.dataset.cat,b(),u();return}const e=s.target.closest("[data-use]");e&&T(e.dataset.use)}),i.addEventListener("keydown",s=>{const t=s.target.closest("[data-use]");if(!t||!["ArrowRight","ArrowLeft","ArrowDown","ArrowUp"].includes(s.key))return;const e=[...i.querySelectorAll("[data-use]")],d=e.indexOf(t);e[(d+(s.key==="ArrowRight"||s.key==="ArrowDown"?1:-1)+e.length)%e.length].focus(),s.preventDefault()}),b(),u(),g()}export{H as mount,D as title};
