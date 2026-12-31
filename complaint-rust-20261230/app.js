(() => {
  const data = window.REPORT;
  const records = data.records;
  const summary = data.summary;
  const $ = (s, root=document) => root.querySelector(s);
  const $$ = (s, root=document) => [...root.querySelectorAll(s)];
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const cats = {
    confirmed:{label:'明确指认生锈', order:1},
    risk:{label:'涂层破损/担忧将生锈', order:2},
    presale:{label:'售前防锈咨询', order:3},
    positive:{label:'防锈正向/期望/中性', order:4},
    non_product:{label:'非本品：车辆自身生锈', order:5}
  };
  const state = {filter:'all', query:'', imagesOnly:false};
  const sorted = [...records].sort((a,b)=> (cats[a.category].order-cats[b.category].order) || a.row-b.row);

  const pct = (a,b) => b ? (a/b*100).toFixed(2)+'%' : '/';
  const setText = (id,v) => { const el=document.getElementById(id); if(el) el.textContent=v; };
  setText('kpi-total',summary.sourceRows); setText('kpi-confirmed',summary.confirmed); setText('kpi-confirmed-pct',pct(summary.confirmed,summary.sourceRows)); setText('kpi-unique',summary.uniqueNarratives); setText('kpi-mentions',summary.keywordMentions); setText('kpi-mentions-pct',pct(summary.keywordMentions,summary.sourceRows)); setText('kpi-photos',summary.photosSelected); setText('kpi-visible',pct(summary.visibleConfirmed,summary.visibleRows));
  setText('note-confirmed',`占全部924条明细 ${pct(summary.confirmed,924)}；去重后 ${summary.uniqueNarratives} 条叙述，占 ${summary.uniquePct.toFixed(2)}%`);
  setText('note-mentions',`含正面、担忧、咨询与非本品提及，不等于已生锈`);
  setText('note-visible',`当前筛选视图可见 ${summary.visibleRows} 行，实见生锈 ${summary.visibleConfirmed} 行`);

  function renderCatBars(){
    const defs=[['confirmed','明确指认产品生锈',summary.confirmed,'#b42318'],['risk','涂层破损/漏涂，担忧将生锈',summary.risk,'#c2410c'],['presale','售前防锈保修咨询',summary.presale,'#1d4ed8'],['positive','防锈正向/期望/中性',summary.positive,'#15803d'],['non_product','车辆自身生锈（非本品）',summary.nonProduct,'#64748b']];
    $('#catBars').innerHTML=defs.map(d=>`<div class="bar-row"><span>${esc(d[1])}</span><div class="bar-track"><div class="bar-fill" style="width:${d[2]/summary.keywordMentions*100}%;background:${d[3]}"></div></div><span class="bar-value">${d[2]}</span></div>`).join('');
  }
  function countsToBars(id, obj, totalObj, color){
    const entries=Object.entries(obj).sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0]));
    const max=Math.max(...entries.map(e=>e[1]),1);
    $('#'+id).innerHTML=entries.map(([k,v])=>{ const rate=totalObj&&totalObj[k]?` · 该组客诉占比 ${pct(v,totalObj[k])}`:''; return `<div class="bar-row"><span title="${esc(k)}">${esc(k)}${esc(rate)}</span><div class="bar-track"><div class="bar-fill" style="width:${v/max*100}%;background:${color}"></div></div><span class="bar-value">${v}</span></div>`; }).join('');
  }
  function renderMonth(){
    const months=Object.entries(summary.byMonth); const max=Math.max(...months.map(m=>m[1]),1);
    $('#monthChart').innerHTML=months.map(([m,v])=>`<div class="month" title="${esc(m)}：${v}条"><div class="col" style="height:${Math.max(8,v/max*128)}px"></div><b>${v}</b><span>${esc(m.slice(2))}</span></div>`).join('');
  }

  function regexFor(terms){
    const unique=[...new Set(terms.filter(Boolean))].sort((a,b)=>b.length-a.length).map(t=>t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'));
    return new RegExp(unique.join('|'),'gi');
  }
  function highlightTerms(text, terms){
    if(!text) return '';
    const re=regexFor(terms); let out='',last=0,m;
    while((m=re.exec(text))!==null){ out+=esc(text.slice(last,m.index))+'<mark>'+esc(m[0])+'</mark>'; last=m.index+m[0].length; if(m[0].length===0) re.lastIndex++; }
    return out+esc(text.slice(last));
  }
  function excerpt(text, terms){
    if(!text) return '';
    const re=regexFor(terms); const m=re.exec(text); if(!m) return esc(text.slice(0,520))+(text.length>520?'…':'');
    let start=Math.max(0,m.index-200), end=Math.min(text.length,m.index+m[0].length+320);
    let s=(start>0?'…':'')+text.slice(start,end)+(end<text.length?'…':'');
    return highlightTerms(s,terms);
  }
  function galleryHtml(r){
    if(!r.images?.length) return '';
    return `<div class="record-gallery">${r.images.map(im=>`<button class="evidence" data-img="${esc(im.file)}" data-cap="${esc(im.caption)}" data-row="${r.row}"><img src="assets/img/${esc(im.file)}" alt="${esc(im.caption)}"><span class="cap">${esc(im.caption)}<span class="file">row${String(r.row).padStart(4,'0')} · ${esc(im.file)}</span></span></button>`).join('')}</div>`;
  }
  function recordHtml(r){
    const cat=r.category; const full=cat==='confirmed'||cat==='risk'||cat==='presale'||cat==='non_product';
    const text=r.comment||'（无买家评论）';
    const long=text.length>560;
    const commentHtml=full||!long ? highlightTerms(text,r.hits) : excerpt(text,r.hits);
    const tags=`${r.tagL1&&r.tagL1!=='None'?r.tagL1:'未打标'} / ${r.tagL2&&r.tagL2!=='None'?r.tagL2:'未打标'}`;
    const star=r.star===null||r.star===undefined||r.star===''?'星级未填（退货/咨询等记录）':`${r.star}★`;
    return `<article class="record ${esc(cat)}" data-cat="${esc(cat)}">
      <div class="record-head"><div class="record-title"><span class="rowid">ROW ${r.row}</span><h4>${esc(r.reason)}</h4><span class="tag ${cat==='confirmed'?'red':cat==='risk'?'orange':cat==='presale'?'blue':cat==='positive'?'green':''}">${esc(r.categoryLabel)}</span></div><span class="tag">${esc(star)}</span></div>
      <div class="meta"><span>系统SKU：${esc(r.sku)}</span><span>平台SKU：${esc(r.platformSku||'/')}</span><span>年月：${esc(r.month)}</span><span>供应商：${esc(r.supplier)}</span><span>标签：${esc(tags)}</span>${r.hidden?'<span>工作簿隐藏行</span>':'<span>当前可见行</span>'}${r.returnReason&&r.returnReason!=='None'?`<span>退货码：${esc(r.returnReason)}</span>`:''}</div>
      ${r.duplicateOf?`<div class="duplicate">疑似重复：本行与第 ${r.duplicateOf} 行买家评论完全相同，仅系统SKU映射不同；数量统计保留原始两行，趋势分析同时给出11条去重叙述。</div>`:''}
      ${full?`<div class="comment">${commentHtml}</div>`:`<div class="excerpt comment">${commentHtml}</div>${long?`<details><summary>展开完整原文</summary><div class="comment">${highlightTerms(text,r.hits)}</div></details>`:''}`}
      ${r.cnNote?`<div class="cn"><b>中文备注：</b>${highlightTerms(r.cnNote,r.hits)}</div>`:''}
      ${r.hits?.length?`<div class="meta">${r.hits.map(h=>`<span>匹配：${esc(h)}</span>`).join('')}</div>`:''}
      ${galleryHtml(r)}
      ${r.imageNote?`<div class="img-note">${esc(r.imageNote)}</div>`:''}
    </article>`;
  }

  function matches(r){
    if(state.filter!=='all' && r.category!==state.filter) return false;
    if(state.imagesOnly && !(r.images&&r.images.length)) return false;
    if(!state.query) return true;
    const q=state.query.toLowerCase(); const hay=[r.row,r.sku,r.platformSku,r.month,r.supplier,r.categoryLabel,r.reason,r.comment,r.cnNote,(r.hits||[]).join(' '),r.tagL1,r.tagL2].join(' ').toLowerCase(); return hay.includes(q);
  }
  function renderRecords(){
    const list=sorted.filter(matches); $('#recordGrid').innerHTML=list.map(recordHtml).join('') || '<div class="panel">没有符合当前筛选条件的记录。</div>'; $('#resultCount').textContent=`当前显示 ${list.length} / ${records.length} 条生锈相关提及；其中明确指认产品生锈/锈蚀 ${list.filter(r=>r.category==='confirmed').length} 条，内嵌 ${list.reduce((n,r)=>n+(r.images?.length||0),0)} 张实拍证据图。`;
  }
  function bindUI(){
    $$('.filter-btn').forEach(btn=>btn.addEventListener('click',()=>{ state.filter=btn.dataset.filter; $$('.filter-btn').forEach(b=>b.classList.toggle('active',b===btn)); renderRecords(); }));
    $('#searchBox').addEventListener('input',e=>{state.query=e.target.value.trim(); renderRecords();});
    $('#imagesOnly').addEventListener('change',e=>{state.imagesOnly=e.target.checked; renderRecords();});
    $('#recordGrid').addEventListener('click',e=>{const b=e.target.closest('.evidence'); if(!b)return; openLightbox(b.dataset.img,b.dataset.cap,b.dataset.row);});
    $('.lightbox .close').addEventListener('click',closeLightbox); $('.lightbox').addEventListener('click',e=>{if(e.target.classList.contains('lightbox'))closeLightbox();}); document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLightbox();});
    $('#jumpImages').addEventListener('click',e=>{e.preventDefault(); state.filter='confirmed'; state.imagesOnly=true; $('#imagesOnly').checked=true; $$('.filter-btn').forEach(b=>b.classList.toggle('active',b.dataset.filter==='confirmed')); renderRecords(); document.getElementById('records').scrollIntoView({behavior:'smooth'});});
  }
  function openLightbox(file,cap,row){ $('.lightbox img').src='assets/img/'+file; $('.lightbox img').alt=cap; $('.lightbox .lb-caption').textContent=`ROW ${row} · ${file} · ${cap}`; $('.lightbox').classList.add('open'); $('.lightbox .close').focus(); }
  function closeLightbox(){ $('.lightbox').classList.remove('open'); $('.lightbox img').src=''; }

  renderCatBars(); countsToBars('skuBars',summary.byPlatformSku,summary.platformAll,'#0f766e'); countsToBars('supplierBars',summary.bySupplier,summary.supplierAll,'#c2410c'); renderMonth(); renderRecords(); bindUI();
})();

