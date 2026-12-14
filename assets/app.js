"use strict";(()=>{var u=[{key:"sat",date:"1/30",short:"\uD1A0",type:"weekend"},{key:"sun",date:"1/31",short:"\uC77C",type:"weekend"},{key:"mon",date:"2/1",short:"\uC6D4",type:"weekday"}],y={title:"\uC6A9\uD3C9 \uC2A4\uD0A4 2\uBC15 3\uC77C",period:"1\uC6D4 30\uC77C(\uD1A0) ~ 2\uC6D4 1\uC77C(\uC6D4)",place:"\uBAA8\uB098 \uC6A9\uD3C9"},K=[{key:"sat",items:[{time:"12:00",text:"\uC9D1\uACB0 \uBC0F \uC810\uC2EC \uC2DD\uC0AC"},{time:"13:00",text:"\uC7A5\uBE44 \uB80C\uD0C8 \uBC0F \uC2A4\uD0A4 \uC2DC\uC791"},{text:"\uC800\uB141 \uC2DD\uC0AC"},{time:"21:30",text:"\uC2A4\uD0A4 \uC885\uB8CC \uBC0F \uC219\uC18C \uBCF5\uADC0"},{time:"22:00",text:"\uC815\uB9AC \uBC0F \uCE5C\uBAA9 \uC2DC\uAC04 (+ \uC57C\uC2DD \uD0C0\uC784~)"}]},{key:"sun",items:[{text:"\uCEE8\uB514\uC158\uC5D0 \uB530\uB77C \uC720\uB3D9\uC801\uC73C\uB85C \uC9C4\uD589"},{text:"\uC804\uC77C\uACFC \uC720\uC0AC\uD55C \uC77C\uC815\uC73C\uB85C \uC6B4\uC601 \uC608\uC815"}]},{key:"mon",items:[{time:"10:30",text:"\uCCB4\uD06C\uC544\uC6C3"},{time:"11:30",text:"\uC810\uC2EC \uC2DD\uC0AC \uD6C4 \uADC0\uAC00"},{text:"\uC774\uD6C4 \uC2A4\uD0A4 \uCD94\uAC00 \uC774\uC6A9 \uD76C\uB9DD\uC790\uB294 \uC790\uC720\uB86D\uAC8C \uC774\uC6A9 \uD6C4 \uADC0\uAC00"}]}],j="\uC219\uC18C\uB294 \uC2A4\uD0A4\uC7A5\uC5D0\uC11C \uD0DD\uC2DC\uB85C \uC57D 10\uBD84 \uAC70\uB9AC\uC608\uC694. \uC219\uC18C\uC640 \uC2A4\uD0A4\uC7A5 \uC0AC\uC774\uB294 \uD0DD\uC2DC\uB85C \uC624\uAC08 \uC608\uC815\uC785\uB2C8\uB2E4.",S="\uC704\uB294 \uAE30\uBCF8 \uC77C\uC815\uC785\uB2C8\uB2E4. 4\uC2DC\uAC04\xB76\uC2DC\uAC04\uAD8C\uC744 \uC774\uC6A9\uD558\uAC70\uB098 \uD2B9\uC815 \uC77C\uC790\uC5D0 \uCC38\uC5EC\uD558\uC9C0 \uC54A\uB294 \uBD84\uC740 \uAC1C\uBCC4 \uC77C\uC815\uC774 \uB2E4\uB97C \uC218 \uC788\uC5B4\uC694.",v=[{id:"4h",label:"4\uC2DC\uAC04"},{id:"6h",label:"6\uC2DC\uAC04"},{id:"8h",label:"8\uC2DC\uAC04"}],R=[{id:"half",label:"\uBC18\uC77C"},{id:"mid",label:"\uC8FC\uAC04\xB7\uC624\uD6C4\uC57C\uAC04"},{id:"full",label:"\uC885\uC77C(\uC8FC\uC57C)"}],B=[{id:"standard",label:"\uC77C\uBC18 \uC2A4\uD0A4"},{id:"premium",label:"\uACE0\uAE09 \uC2A4\uD0A4"}],$=[{id:"2a",label:"2\uC77C\uAD8C",range:"1/30~1/31",price:77e3},{id:"2b",label:"2\uC77C\uAD8C",range:"1/31~2/1",price:77e3},{id:"3",label:"3\uC77C\uAD8C",range:"1/30~2/1",price:83e3}],q=[6,7,8,9,10];function k(e){return e<=6?541e3:e===7?561e3:581e3}var h=36e3,m={lift:{"4h":63200,"6h":71200,"8h":79200},equip:{standard:{"4h":33e3,"6h":36750,"8h":40500},premium:null},clothes:{half:22e3,mid:33e3,full:5e4}},g={lift:{weekday:{"6h":52e3,"8h":58e3},weekend:{"6h":61e3,"8h":68e3}},equip:{standard:{weekday:{"6h":25e3,"8h":28e3},weekend:{"6h":3e4,"8h":33e3}},premium:null},clothesFull:19e3},M=m.equip.premium!==null&&g.equip.premium!==null;var l=e=>"\u20A9"+Math.round(e).toLocaleString("ko-KR"),G=e=>Math.ceil(e/100)*100;function w(e,t,o){return e==="B"&&t!=="4h"?g.lift[o][t]:m.lift[t]}function P(e,t,o,n){let i=m.equip[t],r=g.equip[t];return!i||!r?0:e==="B"&&o!=="4h"?r[n][o]:i[o]}function D(e,t){return e==="B"&&t==="full"?g.clothesFull:m.clothes[t]}function E(e){return G(k(e)/e)}function A(e){let t=[];for(let{id:o}of v)for(let[n,i]of[[!1,!1],[!0,!1],[!1,!0],[!0,!0]]){let r=s=>w(s,o,e)+(n?P(s,"standard",o,e):0)+(i?D(s,"full"):0),p=r("B");t.push({hours:o,equip:n,clothes:i,a:r("A"),bExcl:p,bIncl:p+h})}return t}var I=e=>e.replace("h","\uC2DC\uAC04"),V={half:"\uBC18\uC77C",mid:"\uC8FC\uAC04\xB7\uC624\uD6C4\uC57C\uAC04",full:"\uC885\uC77C"};function b(e,t){let o=[],n=0,i=0,r=[],p=[];for(let s of u){let d=e.lift[s.key];if(d!=="none"&&(n+=w(t,d,s.type),r.push(`${s.short} ${I(d)}`),e.equip!=="none")){let x=P(t,e.equip,d,s.type);i+=x,p.push(`${s.short} ${I(d)}`)}}if(n>0&&o.push({name:"\uB9AC\uD504\uD2B8\uAD8C",note:r.join(" \xB7 "),amount:n}),i>0){let s=e.equip==="premium"?"\uACE0\uAE09 \uC2A4\uD0A4":"\uC77C\uBC18 \uC2A4\uD0A4";o.push({name:"\uC7A5\uBE44 \uB80C\uD0C8",note:`${s} \xB7 ${p.join(" \xB7 ")}`,amount:i})}if(e.clothesMode==="daily"){let s=0,d=[];for(let x of u){let z=e.clothesDaily[x.key];z!=="none"&&(s+=D(t,z),d.push(`${x.short} ${V[z]}`))}s>0&&o.push({name:"\uC758\uB958 \uB80C\uD0C8",note:d.join(" \xB7 "),amount:s})}else if(e.clothesMode==="multi"){let s=$.find(d=>d.id===e.clothesPack);s&&o.push({name:"\uC758\uB958 \uB80C\uD0C8",note:`\uC5F0\uBC15 ${s.label} (${s.range})`,amount:s.price})}return{lines:o,total:o.reduce((s,d)=>s+d.amount,0)}}function N(e,t,o){let n=b(e,t).total,i=t==="B"?h:0;return o.map(r=>{let p=e.stay?E(r):0,s=p+i+n;return{people:r,lodging:p,shuttle:i,ski:n,perPerson:s,all:s*r}})}function O(e){return b(e,"B").total-b(e,"A").total}var J=document.documentElement.hasAttribute("data-standalone"),a={stay:!0,shuttle:!1,lift:{sat:"8h",sun:"8h",mon:"none"},equip:"standard",clothesMode:"none",clothesDaily:{sat:"none",sun:"none",mon:"none"},clothesPack:"2a"},C="weekend",Q=()=>a.shuttle?"B":"A";function f(e,t,o,n=""){return`<div class="seg-group c${t.length} ${n}" role="radiogroup">${t.map(i=>{let r=i.price?`<small data-p="${i.price}"></small>`:i.sub?`<small>${i.sub}</small>`:"";return`<label class="seg"><input type="radio" name="${e}" value="${i.id}"${i.id===o?" checked":""}${i.disabled?" disabled":""}>
        <span>${i.label}${r}</span></label>`}).join("")}</div>`}var F=(e,t)=>[{id:"yes",label:e},{id:"no",label:t}],_=e=>{let t=u.find(o=>o.key===e);return t?`<span class="chip d-${t.key}">${t.date} ${t.short}</span>`:""};function X(){return K.map(e=>`
      <div class="day d-${e.key}">
        <div class="day-head">${_(e.key)}</div>
        <ul class="items">${e.items.map(t=>`<li><time>${t.time??"\xB7"}</time><span>${t.text}</span></li>`).join("")}</ul>
      </div>`).join("")}function Y(){return q.map(e=>`<tr><td>${e}\uC778</td><td>${l(k(e))}</td><td class="strong">${l(E(e))}</td></tr>`).join("")}function T(e,t,o,n=""){return`
  <div class="cat"${n?` id="${n}"`:""}>
    <div class="cat-head"><span class="cat-no">${e}</span><h3 class="cat-title">${t}</h3></div>
    ${o}
  </div>`}function H(e,t,o){return`
  <div class="subcat">
    <div class="sub-head"><span class="sub-no">${e}</span><span class="sub-title">${t}</span></div>
    ${o}
  </div>`}function U(e,t){return`<div class="daterow d-${e}">${_(e)}${t}</div>`}function Z(){return u.map(e=>U(e.key,f(`lift-${e.key}`,[{id:"none",label:"\uC548 \uD568"},...v.map(t=>({id:t.id,label:t.label,price:`lift|${e.key}|${t.id}`}))],a.lift[e.key]))).join("")}function ee(){let e=[{id:"none",label:"\uB80C\uD0C8 \uC548 \uD568"},...B.map(t=>({id:t.id,label:t.label,sub:t.id==="premium"&&!M?"\uC694\uAE08 \uC900\uBE44 \uC911":void 0,disabled:t.id==="premium"&&!M}))];return`${f("equip",e,a.equip)}<p class="hint" id="equipHint"></p>`}function te(){let e=u.map(o=>U(o.key,f(`clothes-${o.key}`,[{id:"none",label:"\uC548 \uD568"},...R.map(n=>({id:n.id,label:n.label,price:`clothes|${o.key}|${n.id}`}))],a.clothesDaily[o.key]))).join(""),t=f("clothesPack",$.map(o=>({id:o.id,label:o.label,sub:`${o.range}<br>${l(o.price)}`})),a.clothesPack);return`
    ${f("clothesMode",[{id:"none",label:"\uB80C\uD0C8 \uC548 \uD568"},{id:"daily",label:"\uB0A0\uC9DC\uBCC4"},{id:"multi",label:"\uC5F0\uBC15\uAD8C",sub:"\uC5F0\uC18D \uC774\uC6A9"}],a.clothesMode)}
    <div id="clothesDaily" class="panel" hidden>${e}</div>
    <div id="clothesPack" class="panel" hidden>${t}</div>`}function oe(){let e=`
    ${f("stay",F("\uC219\uBC15 \uC774\uC6A9","\uC774\uC6A9 \uC548 \uD568"),"yes","sm w240")}
    <div id="lodgingWrap">
      <table>
        <thead><tr><th>\uC219\uBC15 \uC778\uC6D0</th><th>\uC219\uBC15 \uCD1D\uC561 (2\uBC15)</th><th>1\uC778 \uC219\uBC15\uBE44 <span class="tag-pre">\uBBF8\uB9AC \uC785\uAE08</span></th></tr></thead>
        <tbody>${Y()}</tbody>
      </table>
      <p class="footnote">\uCD1D\uC561\uC744 \uC219\uBC15 \uC778\uC6D0\uC218\uB85C \uB098\uB220 100\uC6D0 \uB2E8\uC704\uB85C \uC62C\uB9BC\uD588\uC2B5\uB2C8\uB2E4. \uCD5C\uC885 \uC778\uC6D0\uC774 \uC815\uD574\uC9C0\uBA74 \uD574\uB2F9 \uC904\uC744 \uBCF4\uBA74 \uB429\uB2C8\uB2E4.</p>
    </div>`,t=`
    ${f("shuttle",F(`\uC154\uD2C0 \uC774\uC6A9 \xB7 \uC655\uBCF5 ${l(h)}`,"\uC774\uC6A9 \uC548 \uD568"),"no","sm w360")}
    <p class="hint">\uC154\uD2C0\uC744 \uC774\uC6A9\uD558\uBA74 \uB9AC\uD504\uD2B8\xB7\uC7A5\uBE44\xB7\uC758\uB958\uC5D0 <b>\uD328\uD0A4\uC9C0 \uD560\uC778\uAC00</b>\uAC00 \uC801\uC6A9\uB3FC\uC694. \uBBF8\uC774\uC6A9 \uC2DC\uC5D0\uB294 \uC81C\uD734\uCE74\uB4DC \uD560\uC778\uAC00\uC785\uB2C8\uB2E4.</p>`,o=`
    ${H("3-1","\uB9AC\uD504\uD2B8\uAD8C",`${Z()}<p class="hint">\uC2DC\uAC04\uC740 \uCCAB \uB9AC\uD504\uD2B8 \uD0D1\uC2B9 \uC2DC\uC810\uBD80\uD130 \uCC28\uAC10\uB3FC\uC694.</p>`)}
    ${H("3-2","\uC7A5\uBE44 \uB80C\uD0C8",ee())}
    ${H("3-3","\uC758\uB958 \uB80C\uD0C8",te())}`;return`
  <div class="page">
    ${J?"":'<a class="back" href="index.html">\u2190 \uC804\uCCB4 \uC77C\uC815</a>'}
    <p class="eyebrow">26/27 SKI</p>
    <h1>${y.title}</h1>
    <p class="period">${y.period} \xB7 ${y.place}</p>

    <section aria-labelledby="h-schedule">
      <h2 id="h-schedule">\uC608\uC0C1 \uC77C\uC815 <span class="hint">(\uAE30\uBCF8)</span></h2>
      ${X()}
      <p class="notice">\u{1F695} ${j}</p>
      <p class="footnote">${S}</p>
    </section>

    <section aria-labelledby="h-calc">
      <h2 id="h-calc">\uBE44\uC6A9 \uACC4\uC0B0\uAE30</h2>
      ${T("1","\uC219\uBC15",e)}
      ${T("2","\uC154\uD2C0",t)}
      ${T("3","\uC2A4\uD0A4",o)}
      ${T("4","\uCD1D \uBE44\uC6A9",`
    <div class="prepay">
      <span class="prepay-tag">\uBBF8\uB9AC \uC785\uAE08</span>
      <p><b>\uC219\uBC15\uBE44\uB9CC</b> \uBBF8\uB9AC \uB098\uC5D0\uAC8C \uC785\uAE08\uD574 \uC8FC\uC138\uC694. \uC2A4\uD0A4\xB7\uC154\uD2C0 \uBE44\uC6A9\uC740 \uAC01\uC790 \uD604\uC7A5\uC5D0\uC11C \uACB0\uC81C\uD569\uB2C8\uB2E4.</p>
    </div>
    <div class="people-grid" id="totals"></div>
    <p class="vs-diff" id="vsDiff"></p>
    <h4 class="mini">\uC2A4\uD0A4 \uBE44\uC6A9 \uB0B4\uC5ED <span class="hint" id="modeLabel"></span></h4>
    <ul class="lines" id="lines"></ul>`,"totalCat")}
      <p class="footnote">\uC694\uAE08 \uAD6C\uBD84\uC740 1/30(\uD1A0)\xB71/31(\uC77C) \uC8FC\uB9D0, 2/1(\uC6D4) \uC8FC\uC911\uC73C\uB85C \uC801\uC6A9\uD588\uC2B5\uB2C8\uB2E4. \uC5F0\uBC15 \uC758\uB958\uAD8C\uACFC \u2461 \uD328\uD0A4\uC9C0\uC5D0 \uC5C6\uB294 \uD56D\uBAA9\uC740 \u2460 \uC694\uAE08\uC744 \uC501\uB2C8\uB2E4.</p>
    </section>

    <section aria-labelledby="h-combo">
      <h2 id="h-combo">1\uC77C \uAE30\uC900 \uC635\uC158\uBCC4 1\uC778 \uBE44\uC6A9</h2>
      ${f("cmp",[{id:"weekend",label:"\uC8FC\uB9D0"},{id:"weekday",label:"\uC8FC\uC911"}],C,"sm w160")}
      <div class="table-scroll">
        <table class="combo">
          <thead>
            <tr><th rowspan="2">\uC635\uC158</th><th rowspan="2">\u2460 \uC154\uD2C0<br>\uBBF8\uC774\uC6A9</th><th colspan="2" class="center">\u2461 \uC154\uD2C0 \uD328\uD0A4\uC9C0</th></tr>
            <tr><th>\uC154\uD2C0\uBE44 \uBCC4\uB3C4</th><th>\uC154\uD2C0\uBE44 \uD3EC\uD568</th></tr>
          </thead>
          <tbody id="combo"></tbody>
        </table>
      </div>
      <p class="footnote">\uCD08\uB85D\uC0C9\uC740 \uC154\uD2C0\uBE44\uB97C \uBE80 \uAE08\uC561 \uC911 \uC800\uB834\uD55C \uCABD\uC785\uB2C8\uB2E4. \uC154\uD2C0\uBE44 ${l(h)}(\uC655\uBCF5)\uC740 "\uC154\uD2C0\uBE44 \uD3EC\uD568" \uC5F4\uC5D0\uB9CC \uB354\uD574\uC838 \uC788\uC5B4\uC694. \uC7A5\uBE44\uB294 \uC77C\uBC18 \uC2A4\uD0A4, \uC758\uB958\uB294 \uC885\uC77C(\uC8FC\uC57C) \uAE30\uC900\uC774\uBA70 4\uC2DC\uAC04\uAD8C\uC740 \u2461 \uC5D0\uC11C\uB3C4 \u2460 \uC694\uAE08\uC744 \uC801\uC6A9\uD569\uB2C8\uB2E4.</p>
    </section>
  </div>`}function c(e){let t=document.getElementById(e);if(!t)throw new Error(`#${e} \uC5C6\uC74C`);return t}var L=c("app");function ne(e){L.querySelectorAll("small[data-p]").forEach(t=>{let[o,n,i]=(t.dataset.p??"").split("|"),r=u.find(s=>s.key===n);if(!r)return;let p=0;o==="lift"?p=w(e,i,r.type):o==="clothes"&&(p=D(e,i)),t.textContent=l(p)})}function ie(e){if(a.equip==="none")return"\uC7A5\uBE44\uB97C \uB530\uB85C \uBE4C\uB9AC\uC9C0 \uC54A\uC544\uC694.";let t=a.equip,o=u.flatMap(n=>{let i=a.lift[n.key];return i==="none"?[]:[`${n.short} ${i.replace("h","\uC2DC\uAC04")} ${l(P(e,t,i,n.type))}`]});return o.length>0?`\uB9AC\uD504\uD2B8 \uC2DC\uAC04\uC5D0 \uB9DE\uCDB0 \uC801\uC6A9 \xB7 ${o.join(" \xB7 ")}`:"\uB9AC\uD504\uD2B8\uAD8C\uC744 \uC120\uD0DD\uD558\uBA74 \uC7A5\uBE44 \uC694\uAE08\uC774 \uACC4\uC0B0\uB3FC\uC694."}function se(e){return e.equip&&e.clothes?"+ \uC7A5\uBE44 + \uC758\uB958":e.equip?"+ \uC7A5\uBE44":e.clothes?"+ \uC758\uB958":"\uB9AC\uD504\uD2B8\uB9CC"}function ae(){let e="",t="";for(let o of A(C)){o.hours!==t&&(e+=`<tr class="grp"><td colspan="4">\uB9AC\uD504\uD2B8 ${o.hours.replace("h","\uC2DC\uAC04")}</td></tr>`,t=o.hours);let n=Math.min(o.a,o.bExcl),i=r=>o.a!==o.bExcl&&r===n?' class="best"':"";e+=`<tr><td class="opt">${se(o)}</td><td${i(o.a)}>${l(o.a)}</td><td${i(o.bExcl)}>${l(o.bExcl)}</td><td>${l(o.bIncl)}</td></tr>`}c("combo").innerHTML=e}function W(){let e=Q();ne(e),c("lodgingWrap").classList.toggle("off",!a.stay),c("clothesDaily").hidden=a.clothesMode!=="daily",c("clothesPack").hidden=a.clothesMode!=="multi",c("equipHint").textContent=ie(e);let t=b(a,e);c("totals").innerHTML=N(a,e,q).map(n=>{let i=n.perPerson-n.lodging;return`
      <div class="pcard">
        <div class="p-n">${n.people}\uC778</div>
        <div class="p-label">1\uC778 \uD569\uACC4</div>
        <div class="p-big">${l(n.perPerson)}</div>
        <dl class="p-split">
          <div class="pre"><dt>\uBBF8\uB9AC \uC785\uAE08 \xB7 \uC219\uBC15</dt><dd>${n.lodging>0?l(n.lodging):"\uC5C6\uC74C"}</dd></div>
          <div><dt>\uD604\uC7A5 \uACB0\uC81C \xB7 \uC2A4\uD0A4\xB7\uC154\uD2C0</dt><dd>${l(i)}</dd></div>
        </dl>
        <div class="p-all">\uC804\uCCB4 ${l(n.all)}</div>
      </div>`}).join("");let o=O(a);c("vsDiff").textContent=o===0?"\uC154\uD2C0\uBE44\uB97C \uBE80 \uC2A4\uD0A4 \uBE44\uC6A9\uC740 \u2460\uACFC \u2461\uAC00 \uAC19\uC544\uC694.":`\uC154\uD2C0\uBE44\uB97C \uBE80 \uC2A4\uD0A4 \uBE44\uC6A9\uB9CC \uBCF4\uBA74 \uC154\uD2C0 \uC774\uC6A9 \uC2DC 1\uC778\uB2F9 ${l(Math.abs(o))} ${o<0?"\uB35C \uB4E4\uC5B4\uC694":"\uB354 \uB4E4\uC5B4\uC694"}.`,c("modeLabel").textContent=a.shuttle?"\u2461 \uC154\uD2C0 \uD328\uD0A4\uC9C0 \uC694\uAE08 \uAE30\uC900":"\u2460 \uC154\uD2C0 \uBBF8\uC774\uC6A9 \uC694\uAE08 \uAE30\uC900",c("lines").innerHTML=t.lines.length===0?'<li class="empty">\uC120\uD0DD\uD55C \uC2A4\uD0A4 \uD56D\uBAA9\uC774 \uC5C6\uC5B4\uC694.</li>':t.lines.map(n=>`<li><span><span class="name">${n.name}</span><span class="note">${n.note}</span></span><span class="amt">${l(n.amount)}</span></li>`).join("")+`<li class="total"><span>\uC2A4\uD0A4 \uD569\uACC4</span><span class="amt">${l(t.total)}</span></li>`,ae()}L.innerHTML=oe();L.addEventListener("change",e=>{let t=e.target;if(t.type!=="radio")return;let[o,n]=t.name.split("-");t.name==="stay"?a.stay=t.value==="yes":t.name==="shuttle"?a.shuttle=t.value==="yes":t.name==="equip"?a.equip=t.value:t.name==="clothesMode"?a.clothesMode=t.value:t.name==="clothesPack"?a.clothesPack=t.value:t.name==="cmp"?C=t.value:n&&o==="lift"?a.lift[n]=t.value:n&&o==="clothes"&&(a.clothesDaily[n]=t.value),W()});W();})();
