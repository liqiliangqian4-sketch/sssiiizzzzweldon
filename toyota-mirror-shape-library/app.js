(() => {
  const D = window.TOYOTA_MIRROR_DATA;
  if (!D) return;
  const $ = (s, r=document) => r.querySelector(s);
  const $$ = (s, r=document) => [...r.querySelectorAll(s)];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const catsBy = Object.fromEntries(D.officialCategories.map(c => [c.key, c]));
  const modelsById = Object.fromEntries(D.models.map(m => [m.id, m]));
  const DEFAULT_FIT = D.supplier.defaultFit || {x:.70,y:.67,angle:0};
  const fitStates = new Map();
  let suppressClickUntil = 0;
  let state = {query:'', group:'all', sort:'sales'};
  const getFit = id => { if(!fitStates.has(id)) fitStates.set(id,{...DEFAULT_FIT}); return fitStates.get(id); };

  const uniqueTemplates = new Set(D.models.map(m => m.template)).size;
  $('#heroStats').innerHTML = `<div class="hero-stat"><b>${D.summary.models}</b><span>Toyota 车型记录</span></div><div class="hero-stat"><b>${D.summary.officialCategories}</b><span>Toyota 官方类别</span></div><div class="hero-stat"><b>${uniqueTemplates}</b><span>主镜模板族</span></div><div class="hero-stat"><b>${D.summary.templates}</b><span>平台镜面模板</span></div>`;
  $('#supplierAspect').textContent = D.supplier.aspect.toFixed(3);
  const overallEl=$('#overallSales'); if(overallEl&&D.sales) overallEl.textContent=D.sales.overall.through_nov_2026_total.toLocaleString('en-US');
  const aspect2=$('#supplierAspect2'); if(aspect2) aspect2.textContent=D.supplier.mirrorAspect.toFixed(3);

  function transformFor(fit,W,H){ return `translate(${(fit.x*W).toFixed(2)} ${(fit.y*H).toFixed(2)}) rotate(${fit.angle})`; }
  function shapeSvg(item, prefix='', interactive=false) {
    const W=item.glassW,H=item.glassH,gid=`${prefix}-${String(item.id||item.group).replace(/[^a-z0-9]/gi,'')}`;
    const fit=interactive?getFit(item.id):{...DEFAULT_FIT};
    const tf=transformFor(fit,W,H);
    const dataAttr=interactive?` data-model="${esc(item.id)}"`:'';
    return `<svg class="mirror-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(item.label||item.group)} 主镜与${interactive?'可拖动':''}中国外观专利镜面">
      <defs>
        <linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9eff1"/><stop offset=".42" stop-color="#a6d5dc"/><stop offset=".7" stop-color="#77b6c3"/><stop offset="1" stop-color="#b7dce0"/></linearGradient>
        <clipPath id="clip-${gid}" clipPathUnits="userSpaceOnUse"><path d="${item.mainPath}"/></clipPath>
      </defs>
      <path class="main-shape" d="${item.mainPath}" fill="url(#${gid})"/>
      <path class="inner-shine" d="${item.mainPath}" transform="translate(${W*.5} ${H*.5}) scale(.95) translate(${-W*.5} ${-H*.5})"/>
      <g clip-path="url(#clip-${gid})"><g class="fit-mirror${interactive?'':' static'}"${dataAttr} transform="${tf}"><path class="supplier-path" d="${D.supplier.mirrorPath}"/></g></g>
    </svg>`;
  }
  function salesNote(sa){const parts=[];if(sa.special.includes('家族合计'))parts.push('Prius家族合计·子款未单列');if(sa.partial)parts.push('*2026为1–11月');return parts.join(' · ');}
  function recChips(recs) { return recs.map(r => `<span class="rec-chip"><svg viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><path d="${r.path}"/></svg>${esc(r.zh)} ${r.mm[0]}×${r.mm[1]}mm</span>`).join(''); }
  function tierClass(t) { return t === '优先试装' ? 'primary' : t === '低优先级' ? 'low' : 'secondary'; }
  function controlsHtml(id, compact=false) {
    const f=getFit(id), p=Math.round(f.x*100), q=Math.round(f.y*100);
    return `<div class="fit-controls${compact?' dialog-controls':''}" data-fit-controls="${esc(id)}">
      <span class="fit-hint"><b>拖动洋红镜片</b><small>移动位置</small></span>
      <button type="button" class="rot-btn" data-rot="-15" title="逆时针旋转15°" aria-label="逆时针旋转15度">↺</button>
      <input class="angle-range" data-angle type="range" min="-180" max="180" step="1" value="${f.angle}" aria-label="旋转角度">
      <span class="angle-val" data-angle-value>${f.angle}°</span>
      <button type="button" class="rot-btn" data-rot="15" title="顺时针旋转15°" aria-label="顺时针旋转15度">↻</button>
      <button type="button" class="reset-btn" data-reset>复位</button>
      <span class="pos-val" data-pos-value>X ${p}% · Y ${q}%</span>
    </div>`;
  }

  $('#groupFilters').innerHTML = [`<button class="filter-chip active" data-group="all">全部 ${D.models.length}</button>`, ...D.officialCategories.map(c => `<button class="filter-chip" data-group="${c.key}">${esc(c.label)} · ${c.count}款</button>`)].join('');
  $('#groupFilters').addEventListener('click', e => { const b=e.target.closest('[data-group]'); if(!b)return; state.group=b.dataset.group; $$('.filter-chip').forEach(x=>x.classList.toggle('active',x===b)); renderModels(); });
  $('#searchInput').addEventListener('input', e => { state.query=e.target.value.trim().toLowerCase(); renderModels(); });
  $('#sortSelect').addEventListener('change', e => { state.sort=e.target.value; renderModels(); });
  function syncOverlayUI(){ document.body.classList.toggle('show-overlay',$('#overlayToggle').checked); }
  $('#overlayToggle').checked=true; syncOverlayUI();
  $('#overlayToggle').addEventListener('change',syncOverlayUI);

  function filteredModels(){ let arr=D.models.filter(m=>(state.group==='all'||m.officialCategoryKey===state.group)&&(!state.query||`${m.label} ${m.id} ${m.templateName} ${m.officialCategory} ${m.officialCategoryZh}`.toLowerCase().includes(state.query))); if(state.sort==='sales')arr.sort((a,b)=>b.sales.total-a.sales.total||a.label.localeCompare(b.label));else if(state.sort==='priority')arr.sort((a,b)=>a.priority-b.priority||a.label.localeCompare(b.label));else if(state.sort==='label')arr.sort((a,b)=>a.label.localeCompare(b.label));else if(state.sort==='combined')arr.sort((a,b)=>b.combined-a.combined||a.label.localeCompare(b.label));else if(state.sort==='area')arr.sort((a,b)=>b.glassW-a.glassW||b.glassH-a.glassH);return arr; }
  function renderModels(){ const arr=filteredModels(); $('#resultCount').textContent=`显示 ${arr.length} / ${D.models.length} 款 Toyota 车型`; $('#emptyState').hidden=arr.length>0; $('#modelGrid').innerHTML=arr.map(m=>{return `<article class="model-card" data-id="${m.id}" tabindex="0">
    <div class="model-card-head"><div><h3>${esc(m.label)}</h3><div class="model-sub">Toyota 官方分类 · ${esc(m.officialCategory)}</div></div><span class="group-pill official-pill">${esc(m.officialCategory)}</span></div>
    <div class="shape-stage"><span class="stage-label">主镜 ${m.glassW}×${m.glassH}mm</span>${shapeSvg(m,m.id+'card',true)}</div>
    ${controlsHtml(m.id)}
    <div class="model-metrics"><div><small>镜面宽 × 高</small><b>${m.glassW} × ${m.glassH} mm</b></div><div><small>专利镜面占比</small><b>${(D.supplier.mirrorWmm/m.glassW*100).toFixed(0)}% × ${(D.supplier.mirrorHmm/m.glassH*100).toFixed(0)}%</b></div><div class="sales-metric" title="${m.sales.start}–${m.sales.end} 美国累计销量（保有量代理）；来源GoodCarBadCar"><small>${m.sales.start}–${m.sales.end} 美国保有量代理${m.sales.partial?'*':''}</small><b>${m.sales.total.toLocaleString('en-US')} 辆</b>${salesNote(m.sales)?`<em>${salesNote(m.sales)}</em>`:''}</div></div>
    <div class="recommend-row"><span>平台默认推荐</span>${recChips(m.recommended)}</div>
    <div class="match-row"><div class="match-top"><b>原PPT镜面与主镜粗形态接近度</b><span>IoU ${m.iou.toFixed(3)} · 综合 ${m.combined.toFixed(3)}</span></div><div class="bar"><i style="width:${m.combined*100}%"></i></div></div>
    <div class="model-footer"><button class="details-btn" data-detail="${m.id}">查看轮廓详情 →</button></div>
  </article>`;}).join('');}
  $('#modelGrid').addEventListener('click',e=>{if(performance.now()<suppressClickUntil && !e.target.closest('[data-fit-controls]')){e.preventDefault();e.stopImmediatePropagation();}},true);
  $('#modelGrid').addEventListener('click',e=>{ if(performance.now()<suppressClickUntil || e.target.closest('[data-fit-controls],.fit-mirror'))return; const b=e.target.closest('[data-detail]');if(b)openDialog(b.dataset.detail);else{const c=e.target.closest('.model-card');if(c)openDialog(c.dataset.id);} });
  $('#modelGrid').addEventListener('keydown',e=>{if(e.key==='Enter'&&!e.target.closest('[data-fit-controls],.fit-mirror')){const c=e.target.closest('.model-card');if(c)openDialog(c.dataset.id);}});

  $('#groupGrid').innerHTML=D.officialCategories.map(cat=>{const ms=cat.models.map(id=>modelsById[id]);const names=[...new Set(ms.map(m=>m.label.split(' Toyota ')[1]))].sort();const reps=[];for(const m of ms){if(reps.length<3&&!reps.some(r=>r.template===m.template))reps.push(m);}if(reps.length<3){for(const m of ms){if(reps.length>=3)break;if(!reps.includes(m))reps.push(m);}}const desc=cat.key==='suv'?'跨界车与SUV：覆盖紧凑型、中型、大型及硬派越野车型。':cat.key==='car_minivan'?'轿车与厢式车：覆盖紧凑型轿车、中型轿车、大型轿车、混动车型及Sienna。':'皮卡：覆盖Toyota中型与全尺寸皮卡Tacoma、Tundra。';return `<article class="group-card official-category-card"><div class="group-shape category-mosaic">${reps.map((m,i)=>shapeSvg(m,'cat'+cat.key+i,false)).join('')}</div><div><div class="group-top"><div><span class="mini-label">TOYOTA OFFICIAL CATEGORY · ${esc(cat.zh)}</span><h3>${esc(cat.label)} <small>· ${cat.count}款</small></h3></div><span class="rank">${cat.count} 款记录</span></div><p>${desc}</p><div class="group-model-list">${names.map(esc).join('；')}</div><div class="group-meta"><span>官方车型类别</span><a href="${cat.sourceUrl}" target="_blank" rel="noreferrer">Toyota.com 官方分类来源 ↗</a><span>车型类别保持官方命名</span></div></div></article>`;}).join('');
  $('#shapeCandidates').innerHTML=[...D.supplier.candidates].sort((a,b)=>b.iouRot-a.iouRot).map(c=>`<div class="candidate-row ${c.id==='wedge2'?'highlight':''}"><div class="candidate-name"><b>${esc(c.name)}</b><small>${c.id} · ${c.w}×${c.h}mm · 比例${c.aspect.toFixed(2)}</small></div><div class="candidate-track"><i style="width:${c.iouRot*100}%"></i></div><div class="candidate-score">${c.iouRot.toFixed(3)}<small>无旋转 ${c.iou0.toFixed(3)} · ${c.angle}°</small></div></div>`).join('');

  const dialog=$('#modelDialog');
  function dialogHtml(m){const cat=catsBy[m.officialCategoryKey];return `<div class="dialog-grid"><div><div class="dialog-shape">${shapeSvg(m,'dlg',true)}</div>${controlsHtml(m.id,true)}<div class="dialog-overlay-note"><b>真实尺寸叠加：</b>形状仍为中国外观专利镜面原轮廓，尺寸按参考规格固定为 68.58×40.64mm，并与本车型 ${m.glassW}×${m.glassH}mm 主镜同比例绘制。按住洋红镜片拖动位置，用滑块或按钮旋转；超出主镜轮廓的部分会被裁切。</div></div><div class="dialog-copy"><span class="group-pill official-pill">${esc(m.officialCategory)}</span><h2>${esc(m.label)}</h2><p>Toyota美国官网官方分类：<b>${esc(m.officialCategory)}</b>（${esc(m.officialCategoryZh)}）。主镜轮廓参考模板：${esc(m.templateName)}。</p><div class="dialog-metrics"><div><small>主镜镜面</small><b>${m.glassW} × ${m.glassH} mm</b></div><div><small>专利镜面模拟尺寸</small><b>68.58 × 40.64 mm</b></div><div><small>盲点镜宽占比</small><b>${(68.58/m.glassW*100).toFixed(1)}%</b></div><div><small>原PPT轮廓粗IoU</small><b>${m.iou.toFixed(3)}</b></div><div><small>综合粗匹配</small><b>${m.combined.toFixed(3)}</b></div><div><small>最佳配准角</small><b>${m.angle}°</b></div><div><small>${m.sales.start}–${m.sales.end} 美国保有量代理${m.sales.partial?'*':''}</small><b>${m.sales.total.toLocaleString('en-US')} 辆</b></div></div>${salesNote(m.sales)?`<p class="sales-note">${salesNote(m.sales)} · 美国累计新车销量为保有量代理值，非车管所在籍口径。</p>`:'<p class="sales-note">美国累计新车销量为保有量代理值，非车管所在籍口径。</p>'}<div class="dialog-rec">${recChips(m.recommended)}</div><div class="dialog-section"><h4>平台默认推荐 vs 中国外观专利镜面</h4><p>推荐集中在${m.recommended.map(r=>r.zh).join('、')}；中国外观专利镜面样品属于圆角不对称凸形，未进入该车型默认推荐集合。</p></div><div class="dialog-section"><h4>Toyota 官方分类依据</h4><p>${esc(m.officialCategory)} · ${esc(m.officialCategoryZh)}。来源：<a href="${cat.sourceUrl}" target="_blank" rel="noreferrer">Toyota.com 官方车型页 ↗</a></p></div><div class="dialog-section"><h4>BlindSpotFitter归一化主镜轮廓</h4><pre class="outline-code">${esc(JSON.stringify(m.outline))}</pre></div><div class="dialog-section"><h4>结论</h4><p>形状分数只用于筛候选；此处拖动/旋转可帮助评估视觉位置与占位，但不能替代实车曲率、胶贴面积、左右舵、加热丝和BSM检查。</p></div></div></div>`;}
  function openDialog(id){const m=modelsById[id];if(!m)return;$('#dialogContent').innerHTML=dialogHtml(m);if(!dialog.open)dialog.showModal();history.replaceState(null,'',`#model=${encodeURIComponent(id)}`);dialog.scrollTop=0;}
  $('#dialogClose').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});dialog.addEventListener('close',()=>{if(location.hash.startsWith('#model='))history.replaceState(null,'',location.pathname+location.search);});
  function fromHash(){const m=/^#model=(.+)$/.exec(location.hash);if(m)openDialog(decodeURIComponent(m[1]));}window.addEventListener('hashchange',fromHash);

  // Fit position / rotation
  function updateFit(id){const f=getFit(id),m=modelsById[id];if(!m)return;$$(`.fit-mirror[data-model="${id}"]`).forEach(g=>g.setAttribute('transform',transformFor(f,m.glassW,m.glassH)));$$(`[data-fit-controls="${id}"]`).forEach(c=>{const r=$('[data-angle]',c),a=$('[data-angle-value]',c),p=$('[data-pos-value]',c);if(r)r.value=f.angle;if(a)a.textContent=`${f.angle}°`;if(p)p.textContent=`X ${Math.round(f.x*100)}% · Y ${Math.round(f.y*100)}%`;});}
  function handleControls(e){const c=e.target.closest('[data-fit-controls]');if(!c)return;const id=c.dataset.fitControls,f=getFit(id);if(e.target.matches('[data-angle]')){f.angle=Number(e.target.value);updateFit(id);}else{const rot=e.target.closest('[data-rot]');if(rot){f.angle=Math.max(-180,Math.min(180,f.angle+Number(rot.dataset.rot)));updateFit(id);}else if(e.target.closest('[data-reset]')){fitStates.set(id,{...DEFAULT_FIT});updateFit(id);}}}
  document.addEventListener('input',e=>{if(e.target.matches('[data-angle]'))handleControls(e);});
  document.addEventListener('click',e=>{if(e.target.closest('[data-fit-controls]'))handleControls(e);});

  let drag=null;
  document.addEventListener('pointerdown',e=>{const g=e.target.closest('.fit-mirror[data-model]');if(!g)return;const svg=g.closest('svg');const m=modelsById[g.dataset.model];if(!svg||!m)return;e.preventDefault();e.stopPropagation();suppressClickUntil=performance.now()+1000;drag={id:m.id,svg,W:m.glassW,H:m.glassH,rect:svg.getBoundingClientRect(),moved:false,sx:e.clientX,sy:e.clientY};g.classList.add('dragging');try{g.setPointerCapture(e.pointerId);}catch{}},{passive:false});
  document.addEventListener('pointermove',e=>{if(!drag)return;const f=getFit(drag.id);if(Math.hypot(e.clientX-drag.sx,e.clientY-drag.sy)>4)drag.moved=true;const x=(e.clientX-drag.rect.left)/drag.rect.width,y=(e.clientY-drag.rect.top)/drag.rect.height;f.x=Math.max(0,Math.min(1,x));f.y=Math.max(0,Math.min(1,y));updateFit(drag.id);},{passive:false});
  function endDrag(){if(!drag)return;if(drag.moved)suppressClickUntil=performance.now()+350;$$('.fit-mirror.dragging').forEach(g=>g.classList.remove('dragging'));drag=null;}
  document.addEventListener('pointerup',endDrag);document.addEventListener('pointercancel',endDrag);

  renderModels();fromHash();
})();
