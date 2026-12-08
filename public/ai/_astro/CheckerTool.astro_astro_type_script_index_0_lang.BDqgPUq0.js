var e={pass:`통과`,warn:`주의`,fail:`실패`,info:`해당 없음`},t={invalid_url:[`주소 형식이 올바르지 않습니다`,`주소를 다시 확인해 주세요. 예: example.co.kr 또는 https://example.co.kr/about`],blocked_target:[`점검할 수 없는 주소입니다`,`인터넷에 공개된 홈페이지 주소(80, 443 포트)만 점검할 수 있습니다. 내부망, 이 컴퓨터, 서버 관리 주소는 점검하지 않습니다.`],unreachable:[`사이트에 접속하지 못했습니다`,`주소 철자가 맞는지, 사이트가 지금 열려 있는지 브라우저에서 먼저 확인해 보세요.`],tls:[`보안 연결(인증서)에 문제가 있습니다`,`인증서가 만료됐거나 설정이 잘못됐을 수 있습니다. 브라우저에서도 경고가 나오는지 확인해 보세요.`],timeout:[`시간이 초과되었습니다`,`사이트가 10초 안에 응답하지 않았습니다. 잠시 뒤 다시 시도해 주세요.`],bot_blocked:[`사이트가 자동 점검을 막았습니다`,`방화벽이나 봇 차단 설정이 이 도구의 접속을 거부한 경우입니다(응답 코드 403 등). 브라우저에서는 열리는데 계속 이 메시지가 나오면, 점검할 때만 차단을 풀어야 합니다.`],http_error:[`사이트가 오류를 돌려주었습니다`,`주소가 맞는지 확인해 주세요. 없는 페이지(404)이거나 서버 오류일 수 있습니다.`],not_html:[`웹페이지가 아닙니다`,`PDF, 이미지, 파일 주소가 아니라 홈페이지(웹페이지) 주소를 넣어 주세요.`],redirect_loop:[`주소 이동이 끝나지 않습니다`,`사이트가 주소를 계속 다른 주소로 돌려보내고 있습니다(리다이렉트 반복). 사이트 설정을 확인해야 합니다.`],too_many_redirects:[`주소 이동이 너무 많습니다`,`사이트가 주소를 5번 넘게 다른 주소로 돌려보냈습니다. 최종 주소를 직접 넣어 보세요.`],rate_limited:[`점검 요청이 너무 많습니다(한도 초과)`,`잠시 기다렸다가 다시 시도해 주세요. 같은 사이트나 같은 곳에서 짧은 시간에 여러 번 점검하면 한도에 걸립니다.`],origin_not_allowed:[`이 주소에서는 점검 서버를 쓸 수 없습니다`,`점검 서버는 ai.syinnovation.net 과 syinnovation.net 에서만 호출할 수 있습니다.`],network:[`점검 서버에 연결하지 못했습니다`,`인터넷 연결을 확인하고 잠시 뒤 다시 시도해 주세요. 계속되면 상담 문의로 알려 주세요.`],client_timeout:[`점검이 너무 오래 걸립니다`,`제한 시간 안에 결과를 받지 못했습니다. 잠시 뒤 다시 시도해 주세요.`],internal:[`점검 중 예상하지 못한 오류가 났습니다`,`잠시 뒤 다시 시도해 주세요. 같은 주소에서 계속 나면 상담 문의로 알려 주세요.`]},n=e=>String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),r=e=>(Math.round(e*10)/10).toLocaleString(`ko-KR`),i=e=>e>=80?{t:`양호`,c:`g-ok`}:e>=60?{t:`보통`,c:`g-warn`}:{t:`개선 필요`,c:`g-bad`},a=e=>{let t=new Date(e);return Number.isNaN(+t)?``:t.toLocaleString(`ko-KR`,{dateStyle:`medium`,timeStyle:`short`})};function o(o){let s=e=>document.getElementById(e),c=o.dataset.tool,l=o.dataset.title??``,u=o.dataset.endpoint,d=JSON.parse(o.dataset.steps??`[]`),f=Number(o.dataset.timeout??45)*1e3,p=(o.dataset.api??``).trim(),m=(o.dataset.devApi??``).trim(),h=(p||m).replace(/\/+$/,``),g=s(`ck-form`),_=s(`ck-url`),v=s(`ck-go`),y=s(`ck-field-err`),b=s(`ck-prog`),x=s(`ck-steps`),S=s(`ck-elapsed`),C=s(`ck-prog-note`),w=s(`ck-err`),T=s(`ck-result`),E=null,D=0,O=null;h?!p&&m&&(s(`ck-devnote`).hidden=!1):(s(`ck-offline`).hidden=!1,_.disabled=!0,v.disabled=!0);let k=new URLSearchParams(location.search).get(`url`);k&&(_.value=k.slice(0,300));let A=e=>{v.disabled=e||!h,_.disabled=e||!h},j=(e,n)=>{let[r,i]=t[e]??t.internal;s(`ck-err-t`).textContent=r,s(`ck-err-m`).textContent=n&&n!==r?n:``,s(`ck-err-m`).hidden=!s(`ck-err-m`).textContent,s(`ck-err-h`).textContent=i,w.hidden=!1,w.scrollIntoView({block:`nearest`,behavior:M()?`auto`:`smooth`})},M=()=>matchMedia(`(prefers-reduced-motion: reduce)`).matches,N=()=>{let e=Date.now(),t=0,r=()=>{x.innerHTML=d.map((e,r)=>`<li data-s="${r<t?`done`:r===t?`now`:`todo`}">${n(e)}</li>`).join(``)};r(),b.hidden=!1,C.textContent=c===`uiux`?`구글 PageSpeed가 모바일 화면을 직접 열어 측정합니다. 보통 20~60초 걸립니다. 끝나면 바로 결과가 나옵니다.`:`서버가 위 순서로 페이지를 읽고 있습니다. 보통 몇 초 안에 끝납니다.`;let i=c===`uiux`?1800:1300;D=window.setInterval(()=>{let n=Math.floor((Date.now()-e)/1e3);S.textContent=`${n}초`;let a=Math.min(d.length-1,Math.floor((Date.now()-e)/i));a!==t&&(t=a,r())},250)},P=()=>{window.clearInterval(D),b.hidden=!0,S.textContent=`0초`},F=e=>{if(!e)return`주소를 입력해 주세요. 예: example.co.kr`;if(/\s/.test(e))return`주소에 공백이 들어 있습니다. 주소만 붙여 넣어 주세요.`;if(/^(javascript|data|file|ftp|mailto|tel):/i.test(e))return`http:// 또는 https:// 로 시작하는 홈페이지 주소만 점검할 수 있습니다.`;let t=e.replace(/^[a-z][a-z0-9+.-]*:\/\//i,``).split(/[/?#]/)[0];return!/^[^.\s]+(\.[^.\s]+)+$/.test(t)&&!/^\[[0-9a-f:.]+\]$/i.test(t)?`주소 형식이 올바르지 않습니다. 예: example.co.kr`:null};async function I(e){y.hidden=!0,w.hidden=!0,T.hidden=!0;let t=e.trim(),n=F(t);if(n){y.textContent=n,y.hidden=!1,_.focus();return}E?.abort(),E=new AbortController;let r=E,i=window.setTimeout(()=>r.abort(new DOMException(`timeout`,`TimeoutError`)),f);A(!0),N();try{let e=await fetch(`${h}/api/${u}?url=${encodeURIComponent(t)}`,{signal:r.signal,headers:{accept:`application/json`}}),n=await e.json().catch(()=>null);if(!e.ok||!n||n.error){let t=n?.error?.code??(e.status===429?`rate_limited`:e.status===403?`origin_not_allowed`:`internal`);P(),j(t,n?.error?.message);return}P(),R(n)}catch(e){if(P(),r.signal.aborted&&e?.name!==`TimeoutError`&&r.signal.reason?.name!==`TimeoutError`)return;j(r.signal.reason?.name===`TimeoutError`||e?.name===`TimeoutError`?`client_timeout`:`network`)}finally{window.clearTimeout(i),A(!1)}}g.addEventListener(`submit`,e=>{e.preventDefault(),I(_.value)}),s(`ck-retry`).addEventListener(`click`,()=>{w.hidden=!0,_.focus(),_.select(),_.value.trim()&&I(_.value)}),s(`ck-cancel`).addEventListener(`click`,()=>{E?.abort(),P(),A(!1),_.focus()});function L(e){let t=[];for(let n of e)for(let e of n.items)(e.status===`fail`||e.status===`warn`)&&e.max-e.points>.05&&t.push({g:n,i:e,loss:e.max-e.points});return t.sort((e,t)=>t.loss-e.loss||(e.i.status===`fail`?-1:1)),t}function R(t){let o=i(t.score),u=L(t.groups),d=u.slice(0,6),f=!!t.extra?.partial,p=typeof t.extra?.screenshot==`string`&&t.extra.screenshot.startsWith(`data:image/`)?t.extra.screenshot:null,m=t.extra?.lighthouse,h=f?t.notes.slice(1):t.notes,v=2*Math.PI*78,y=c,b=`/ai/contact?site=${encodeURIComponent(t.finalUrl)}&score=${t.score}&type=${y}`,x=t.groups.map(e=>`
      <li>
        <div class="ck-bar-top"><b>${n(e.name)}</b><span>${e.percent===null?`해당 항목 없음`:`${r(e.score)} / ${r(e.max)}점 · ${e.percent}%`}</span></div>
        <div class="ck-track" role="img" aria-label="${n(e.name)} ${e.percent??0}%"><span class="ck-fill" data-w="${e.percent??0}"></span></div>
      </li>`).join(``),S=m?`<ul class="ck-lh" aria-label="구글 Lighthouse 측정값">
      ${m.performance==null?``:`<li>성능 <b>${m.performance}</b></li>`}${m.accessibility==null?``:`<li>접근성 <b>${m.accessibility}</b></li>`}${m.bestPractices==null?``:`<li>권장사항 <b>${m.bestPractices}</b></li>`}
      ${m.lcpMs==null?``:`<li>LCP <b>${(m.lcpMs/1e3).toFixed(1)}초</b></li>`}${m.cls==null?``:`<li>CLS <b>${m.cls}</b></li>`}${m.tbtMs==null?``:`<li>TBT <b>${m.tbtMs}ms</b></li>`}
    </ul>`:``,C=d.length?`<ol>${d.map(({g:e,i:t,loss:i})=>`
      <li>
        <div class="ck-prio-t">${n(t.label)}<small>${n(e.name)}</small></div>
        <div class="ck-prio-loss ${t.status}">-${r(i)}점</div>
        <p class="ck-prio-d">${n(t.detail)}</p>
        <button type="button" class="ck-prio-go" data-open="ck-${n(e.id)}-${n(t.id)}">고치는 방법 보기</button>
      </li>`).join(``)}</ol>${u.length>d.length?`<p class="ck-hint">이 밖에 ${u.length-d.length}개 항목이 더 있습니다. 아래 영역별 목록에서 볼 수 있습니다.</p>`:``}`:`<p class="ck-ok-line">고칠 항목이 없습니다. 측정한 항목이 모두 통과했습니다.</p>`,w=t.groups.map(t=>`
      <section class="ck-card ck-group" aria-labelledby="ck-gh-${n(t.id)}">
        <div class="ck-group-head"><h3 class="ck-title" id="ck-gh-${n(t.id)}">${n(t.name)}</h3><span class="pt">${t.percent===null?`해당 항목 없음`:`${r(t.score)} / ${r(t.max)}점`}</span></div>
        ${t.sub?`<p class="ck-sub">${n(t.sub)}</p>`:``}
        <div class="ck-items">${t.items.map(i=>`
          <details class="ck-item" id="ck-${n(t.id)}-${n(i.id)}" data-st="${i.status}">
            <summary><span class="ck-badge ${i.status}">${e[i.status]}</span><span class="lab">${n(i.label)}</span><span class="pts">${i.status===`info`?`점수 제외`:`${r(i.points)} / ${r(i.max)}점`}</span></summary>
            <div class="ck-body">
              <div><h4>확인한 내용</h4><p>${n(i.detail)}</p></div>
              ${i.why?`<div><h4>왜 보나요</h4><p>${n(i.why)}</p></div>`:``}
              ${i.fix?`<div><h4>어떻게 고치나</h4><pre class="ck-fix">${n(i.fix)}</pre></div>`:``}
            </div>
          </details>`).join(``)}
        </div>
      </section>`).join(``);T.innerHTML=`
      <div class="ck-card ck-sum${p?` shot`:``}">
        <div class="ck-gauge" role="img" aria-label="종합 ${t.score}점, ${o.t}">
          <svg viewBox="0 0 180 180" aria-hidden="true"><circle class="bg" cx="90" cy="90" r="78"/><circle class="fg" id="ck-arc" cx="90" cy="90" r="78" stroke-dasharray="0 ${v.toFixed(1)}"/></svg>
          <div class="ck-gauge-num"><b>${t.score}</b><small class="${o.c}">${f?`참고 점수 · `:``}${o.t}</small></div>
        </div>
        <div class="ck-meta">
          <div class="ck-meta-top"><h2 class="ck-title">${n(l)}</h2><p class="ck-sub">${n(t.finalUrl)} · ${n(a(t.checkedAt))} 점검</p></div>
          <ul class="ck-bars">${x}</ul>
          ${S}
        </div>
        ${p?`<figure class="ck-shot"><img src="${n(p)}" alt="구글 PageSpeed가 휴대폰 화면으로 찍은 첫 화면" width="168" height="300" /><figcaption>모바일 첫 화면<br />(구글 PageSpeed가 캡처)</figcaption></figure>`:``}
      </div>

      ${f?`<div class="ck-note warn"><b>일부 항목만 측정한 참고 점수입니다</b><p>${n(t.notes[0]??``)}</p></div>`:``}

      <div class="ck-actions ck-no-print">
        <button type="button" class="ck-btn-sm" id="ck-copy">결과 복사</button>
        <button type="button" class="ck-btn-sm" id="ck-print">인쇄</button>
        <button type="button" class="ck-btn-sm" id="ck-again">다시 점검</button>
        <span class="ck-live" id="ck-live" role="status"></span>
      </div>

      <section class="ck-card ck-prio" aria-labelledby="ck-prio-h">
        <div><h2 class="ck-title" id="ck-prio-h">먼저 고칠 것</h2><p class="ck-sub">잃은 점수가 큰 순서입니다.</p></div>
        ${C}
      </section>

      <div class="ck-no-print"><label class="ck-filter"><input type="checkbox" id="ck-only" /> 통과한 항목과 해당 없는 항목 숨기기</label></div>
      ${w}

      ${h.length?`<section class="ck-card ck-notes"><h2 class="ck-title">읽을 때 참고하세요</h2><ul>${h.map(e=>`<li>${n(e)}</li>`).join(``)}</ul></section>`:``}

      ${t.score<80?`<section class="ck-card ck-cta"><h2 class="ck-title">고칠 순서를 함께 정리해 드립니다</h2><p>위 결과에서 점수를 많이 잃은 항목부터 어떻게 고칠지, 비용과 기간이 얼마나 드는지 상담에서 알려 드립니다. 사전 컨설팅은 무료입니다.</p><a class="btn primary" href="${n(b)}">이 결과로 상담 문의</a></section>`:``}
    `,T.hidden=!1,requestAnimationFrame(()=>requestAnimationFrame(()=>{document.getElementById(`ck-arc`)?.setAttribute(`stroke-dasharray`,`${(v*t.score/100).toFixed(1)} ${v.toFixed(1)}`),T.querySelectorAll(`.ck-fill`).forEach(e=>{e.style.width=`${e.dataset.w}%`})})),T.focus({preventScroll:!0}),T.scrollIntoView({block:`start`,behavior:M()?`auto`:`smooth`}),O={r:t,text:z(t,d)};let E=s(`ck-live`);s(`ck-copy`).addEventListener(`click`,async()=>{try{await navigator.clipboard.writeText(O.text),E.textContent=`복사했습니다`}catch{let e=document.createElement(`textarea`);e.value=O.text,document.body.appendChild(e),e.select();try{document.execCommand(`copy`),E.textContent=`복사했습니다`}catch{E.textContent=`복사하지 못했습니다`}e.remove()}window.setTimeout(()=>{E.textContent=``},2500)}),s(`ck-print`).addEventListener(`click`,()=>window.print()),s(`ck-again`).addEventListener(`click`,()=>{T.hidden=!0,_.focus(),_.select(),window.scrollTo({top:g.getBoundingClientRect().top+window.scrollY-24,behavior:M()?`auto`:`smooth`})});let D=s(`ck-only`);D.addEventListener(`change`,()=>T.querySelectorAll(`.ck-item`).forEach(e=>{e.hidden=D.checked&&(e.dataset.st===`pass`||e.dataset.st===`info`)})),T.querySelectorAll(`[data-open]`).forEach(e=>e.addEventListener(`click`,()=>{let t=document.getElementById(e.dataset.open);t&&(t.hidden=!1,t.open=!0,t.scrollIntoView({block:`center`,behavior:M()?`auto`:`smooth`}),t.querySelector(`summary`)?.focus({preventScroll:!0}))}))}function z(t,n){let o=[`[${l}] ${t.finalUrl}`,`종합 ${t.score}점 (${i(t.score).t}) · ${a(t.checkedAt)} 점검 · ai.syinnovation.net`];t.extra?.partial&&o.push(`※ 일부 항목을 측정하지 못한 참고 점수입니다.`),o.push(``,`영역별 점수`);for(let e of t.groups)o.push(`- ${e.name}: ${e.percent===null?`해당 항목 없음`:`${e.percent}% (${r(e.score)}/${r(e.max)}점)`}`);o.push(``,`먼저 고칠 것`),n.length||o.push(`- 없음. 측정한 항목이 모두 통과했습니다.`),n.forEach(({g:e,i:t,loss:n},i)=>{o.push(`${i+1}. ${t.label} (${e.name}, -${r(n)}점)`,`   확인: ${t.detail}`),t.fix&&o.push(`   고치는 방법: ${t.fix.replace(/\n/g,`
   `)}`)}),o.push(``,`전체 항목`);for(let n of t.groups)for(let t of n.items)o.push(`- [${e[t.status]}] ${n.name} / ${t.label}: ${t.status===`info`?`점수 제외`:`${r(t.points)}/${r(t.max)}점`}`);return o.join(`
`)}let B=[];window.addEventListener(`beforeprint`,()=>{B=[...document.querySelectorAll(`#ck-result details:not([open])`)],B.forEach(e=>{e.open=!0})}),window.addEventListener(`afterprint`,()=>{B.forEach(e=>{e.open=!1}),B=[]})}var s=document.getElementById(`ck`);s&&o(s);