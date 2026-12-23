(() => {
  const data = window.RAIN_REPORT;
  if (!data) return;
  const $ = (s, root=document) => root.querySelector(s);
  const $$$ = (s, root=document) => [...root.querySelectorAll(s)];
  const publicData = data.amazon_public;

  $('#ratingValue').textContent = publicData.rating.toFixed(1);
  $('#ratingsCount').textContent = publicData.ratings_count;
  $('#aiSummary').textContent = publicData.asin_ai_summary;

  const ratingBars = $('#ratingBars');
  [5,4,3,2,1].forEach(star => {
    const pct = publicData.rating_distribution[String(star)];
    const row = document.createElement('div');
    row.className = 'rating-bar';
    row.innerHTML = `<span>${star} 星</span><div class="track"><div class="fill" style="width:${pct}%"></div></div><b>${pct}%</b>`;
    ratingBars.appendChild(row);
  });

  const aspects = [...publicData.aspects].sort((a,b) => b.mentions - a.mentions || b.negative - a.negative);
  const maxMentions = Math.max(...aspects.map(a => a.mentions));
  const chart = $('#aspectChart');
  aspects.forEach(a => {
    const row = document.createElement('div');
    row.className = `aspect-row${a.name === 'Water protection' ? ' water' : ''}`;
    row.dataset.aspect = a.name;
    const posPct = (a.positive / maxMentions) * 100;
    const negPct = (a.negative / maxMentions) * 100;
    row.innerHTML = `<div class="aspect-name">${a.zh}<small>${a.name}</small></div><div class="aspect-track" aria-label="${a.zh}：${a.positive} 条正向，${a.negative} 条负向"><i class="pos" style="width:0"></i><i class="neg" style="width:0"></i></div><div class="aspect-count"><b>${a.mentions}</b> 提及</div>`;
    chart.appendChild(row);
    requestAnimationFrame(() => setTimeout(() => {
      row.querySelector('.pos').style.width = `${posPct}%`;
      row.querySelector('.neg').style.width = `${negPct}%`;
    }, 100));
  });

  const waterBtn = $('#highlightWater');
  waterBtn.addEventListener('click', () => {
    const active = waterBtn.getAttribute('aria-pressed') === 'true';
    waterBtn.setAttribute('aria-pressed', String(!active));
    waterBtn.textContent = !active ? '取消突出显示' : '突出显示防水话题';
    const waterRow = $('.aspect-row.water');
    waterRow.classList.toggle('flash', !active);
    if (!active) {
      waterRow.scrollIntoView({behavior:'smooth', block:'center'});
      $('#waterPanel').animate([{boxShadow:'0 0 0 0 rgba(28,120,144,.35)'},{boxShadow:'0 0 0 8px rgba(28,120,144,0)'}],{duration:900});
    }
  });

  const quotes = $('#quoteGrid');
  publicData.water_quotes.forEach(q => {
    const card = document.createElement('article');
    card.className = 'quote-card';
    card.innerHTML = `<div class="quote-mark">“</div><blockquote></blockquote><p class="zh"></p><span class="signal"></span>`;
    card.querySelector('blockquote').textContent = `“${q.text}”`;
    card.querySelector('.zh').textContent = q.zh;
    card.querySelector('.signal').textContent = q.signal;
    quotes.appendChild(card);
  });

  const lightbox = $('#lightbox');
  const lightboxImg = $('#lightboxImg');
  const lightboxCap = $('#lightboxCap');
  const closeLightbox = () => { lightbox.hidden = true; lightboxImg.src = ''; };
  const openLightbox = (src, title) => {
    lightboxImg.src = src;
    lightboxImg.alt = title || '';
    lightboxCap.textContent = title || '';
    lightbox.hidden = false;
    $('.lightbox-close').focus();
  };
  document.addEventListener('click', e => {
    const opener = e.target.closest('[data-lightbox]');
    if (opener) { e.preventDefault(); openLightbox(opener.dataset.lightbox, opener.dataset.title); }
    if (e.target === lightbox || e.target.closest('.lightbox-close')) closeLightbox();
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !lightbox.hidden) closeLightbox(); });
})();
