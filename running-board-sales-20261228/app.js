(() => {
  const D = window.REPORT_DATA;
  const $ = (selector, root = document) => root.querySelector(selector);
  const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const intFmt = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });
  const fmtInt = (n) => intFmt.format(Math.round(Number(n || 0)));
  const fmtK = (n) => {
    const v = Number(n || 0);
    if (Math.abs(v) >= 1000000) return `$${(v / 1000000).toFixed(2)}M`;
    if (Math.abs(v) >= 1000) return `$${(v / 1000).toFixed(1)}k`;
    return `$${Math.round(v).toLocaleString('en-US')}`;
  };
  const fmtPrice = (n) => n == null ? '价格待补' : `$${Number(n).toFixed(2)}`;
  const fmtPct = (v) => `${(Number(v || 0) * 100).toFixed(1)}%`;
  const statusClass = { '在售': 'active', '清货中': 'clearance', '待上市': 'pending' };
  const statusChip = (status) => `<span class="chip ${statusClass[status] || 'pending'}">${esc(status)}</span>`;
  const targetVehicles = new Set(D.newProducts.map((p) => p.vehicle));
  const clearanceAsinInfo = Object.fromEntries(D.skus.filter((s) => s.effectiveStatus === '清货中' && s.asin).map((s) => [s.asin, { sku: s.sku, confidence: s.asinConfidence }]));
  const vehicleAnchor = (name) => `bubble-${String(name).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`;
  const marketShare26 = Object.fromEntries(D.marketVehicles.map((v) => [v.vehicle, v.marketShare]));

  function renderKpis() {
    const t = D.totals;
    const cards = [
      { cls: 'navy', label: '内部脚踏 · 30 天 GMV', value: fmtK(t.gmv30), sub: `${fmtInt(t.units30)} 件 · 均价 $${t.aov30.toFixed(2)} · ${t.skuCount} 个 SKU` },
      { cls: 'teal', label: '正常在售', value: `${t.normalActiveSkus} SKU`, sub: `${fmtInt(t.activeUnits30)} 台 · ${fmtK(t.activeGmv30)} · 占 GMV ${fmtPct(t.activeGmv30 / t.gmv30)}` },
      { cls: 'orange', label: '清货中 · 仍有销售', value: `${t.clearanceSkus} SKU`, sub: `${fmtInt(t.clearanceUnits30)} 台 · ${fmtK(t.clearanceGmv30)} · 占 GMV ${fmtPct(t.clearanceGmv30 / t.gmv30)}` },
      { cls: '', label: '待上市 · 零销售正常 SKU', value: `${t.pendingSkus} SKU`, sub: `${D.upcomingProducts.length} 个 2027 待上市产品，已补初始售价与图片` },
      { cls: 'orange', label: '识别到的 JOYTUTUS ASIN', value: `${D.focusTotals.publicJoyAsins} 个`, sub: `15 个有价格/图片，2 个仅保留链接` }
    ];
    $('#kpiGrid').innerHTML = cards.map((c) => `<div class="kpi ${c.cls}"><div class="label">${esc(c.label)}</div><div class="value">${c.value}</div><div class="sub">${c.sub}</div></div>`).join('');
    const top3 = D.groups.slice(0, 3).reduce((sum, g) => sum + g.gmv30, 0);
    $('#insightStrip').innerHTML = `
      <div class="insight accent"><strong>${fmtPct(top3 / t.gmv30)} 的 30 天销售额来自前三车型组</strong><span>Wrangler JL、Gladiator JT、Silverado / Sierra 合计贡献 ${fmtK(top3)}。其中 JL 单组 ${fmtK(D.groups[0].gmv30)}，是当前最稳的现金牛；但其中也包含 4 个清货 SKU。</span></div>
      <div class="insight"><strong>清货不等于没需求</strong><span>8 个清货 SKU 仍在 30 天卖出 ${fmtInt(t.clearanceUnits30)} 台、贡献 ${fmtK(t.clearanceGmv30)}，占整体 GMV 的 ${fmtPct(t.clearanceGmv30 / t.gmv30)}。JK 基础款与 RAM 09–18 都是“需求在、旧成本/旧款退出”。</span></div>
      <div class="insight"><strong>空白和补位并存</strong><span>Tundra、Colorado / Canyon、F-150 内部销售均为 $0；Bronco 已有 ${fmtK(D.skus.find((s) => s.sku === 'A1333-00011-BK').gmv.d30)} 的 30 天销售，但公开 JOYTUTUS ASIN 尚未匹配。4 款新品分别处理扩张、补位、降本三类问题。</span></div>`;
  }

  function renderInternalChart() {
    const max = Math.max(...D.groups.map((g) => g.gmv30), 1);
    const targetInternal = new Set(['Wrangler JK', 'Ram 1500', 'Bronco', 'Tundra']);
    $('#internalSalesChart').innerHTML = `<div class="bar-list">${D.groups.map((g) => {
      const width = g.gmv30 > 0 ? Math.max((g.gmv30 / max) * 100, 2) : 0;
      const rowClass = ['bar-row', targetInternal.has(g.name) ? 'target' : '', g.gmv30 === 0 ? 'zero' : ''].filter(Boolean).join(' ');
      return `<div class="${rowClass}"><div class="bar-label">${esc(g.name)}<small>${g.skuCount} 个 SKU · ${g.clearanceCount} 清货 / ${g.pendingCount} 待上市</small></div><div class="bar-track"><div class="bar-fill" style="width:${width.toFixed(1)}%"></div></div><div class="bar-value"><strong>${g.gmv30 ? fmtK(g.gmv30) : '$0'}</strong><small>${fmtInt(g.units30)} 台 · ${fmtPct(g.gmvShare)}</small></div></div>`;
    }).join('')}</div><div class="footnote">橙色为本轮新品相关车型组；Tundra 内部 30 天销售为 $0，仅保留零值行显示。内部 SKU 与公开 ASIN 的时间窗不同，故此处只做车型结构判断。</div>`;
  }

  function renderStatusFunnel() {
    const t = D.totals;
    const activeShare = t.activeGmv30 / t.gmv30;
    const clearanceShare = t.clearanceGmv30 / t.gmv30;
    const pendingShare = 0;
    const stack = [
      ['active', activeShare], ['clearance', clearanceShare], ['pending', pendingShare]
    ].filter(([, share]) => share > 0).map(([cls, share]) => `<div class="seg ${cls}" style="width:${(share * 100).toFixed(1)}%"></div>`).join('');
    const items = [
      { dot: 'var(--teal)', label: '正常在售', num: `${t.normalActiveSkus} SKU`, sub: `${fmtInt(t.activeUnits30)} 台 · ${fmtK(t.activeGmv30)} · ${fmtPct(activeShare)} GMV` },
      { dot: 'var(--orange)', label: '清货中', num: `${t.clearanceSkus} SKU`, sub: `${fmtInt(t.clearanceUnits30)} 台 · ${fmtK(t.clearanceGmv30)} · ${fmtPct(clearanceShare)} GMV` },
      { dot: '#b9b1a4', label: '待上市', num: `${t.pendingSkus} SKU`, sub: `0 台 · $0 · 0.0% GMV` }
    ];
    $('#statusFunnel').innerHTML = `<div class="status-stack">${stack}</div><div class="status-legend">${items.map((x) => `<div class="status-item"><strong><span class="dot" style="background:${x.dot}"></span>${x.label}</strong><span class="num">${x.num}</span><span class="sub">${x.sub}</span></div>`).join('')}</div>`;
  }

  const bubbleBandSpecs = [
    { label: '$0–100', sources: ['$0-100'] },
    { label: '$100–150', sources: ['$100-150'] },
    { label: '$150–200', sources: ['$150-200'] },
    { label: '$200–250', sources: ['$200-250'] },
    { label: '$250–300', sources: ['$250-300'] },
    { label: '$300–400', sources: ['$300-400'] },
    { label: '$400+', sources: ['$400-500', '$500+'] }
  ];
  function bubbleBands(v) {
    return bubbleBandSpecs.map((spec) => {
      const matched = v.priceBands.filter((b) => spec.sources.includes(b.label));
      return {
        label: spec.label,
        gmv: matched.reduce((sum, b) => sum + b.gmv2026, 0),
        asin: matched.reduce((sum, b) => sum + b.asinCount, 0)
      };
    });
  }
  function bubblePriceIndex(price) {
    if (price < 100) return 0;
    if (price < 150) return 1;
    if (price < 200) return 2;
    if (price < 250) return 3;
    if (price < 300) return 4;
    if (price < 400) return 5;
    return 6;
  }
  function vehicleAction(v) {
    const item = D.newProducts.find((p) => p.vehicle === v.vehicle);
    if (item) {
      const actions = {
        'bronco-base': '本轮新品：已有产品验证销量，本次开发基础款拓展中低价格段',
        'tundra-2021plus-base': '本轮新品：已开发2007-2021 Toyota Tundra，本次开发2022年-2026年新车型脚踏',
        'ram-0918-three-step': '本轮新品：09–18 三台阶，补位并修复利润',
        'jk-costdown-base': '本轮新品：JK 基础款降本迭代开发，已有市场验证销量'
      };
      return actions[item.id] || '本轮新品推进';
    }
    if (v.vehicle === 'Jeep Gladiator') return '已有六角管新管型款式，待27年上市';
    if (v.vehicle === 'Chevrolet Silverado') return '开发新品：已有19–25 Silverado脚踏，开发其他年份车型基础款';
    if (v.vehicle === 'Ford F-150') return '开发，待上市售卖；开发150-200左右的F150基础款，成本低、利润较好';
    if (v.vehicle === 'Toyota Tacoma') return '已开发2款覆盖2003–2026年车型，开发不同管型、不同价格段的新品';
    if (v.vehicle === 'Chevrolet Colorado') return '27年将上市2款不同价格段产品，车型市场占比为4.4%，暂缓等产品上市表现';
    if (v.action) return v.action;
    if (v.clearance.length) return `清货补位：${v.clearance.map((c) => c[2] || c[0]).join(' / ')}`;
    if (v.planned.length) return `计划：${v.planned.join(' / ')}`;
    if (v.publicAsins.length) return '已有公开 ASIN，继续做价格带与利润优化';
    return '暂无公开 ASIN，保持观察或补位';
  }
  function renderVehicleBubbles() {
    const GMV_AXIS_MAX = 10000000;
    const GMV_AXIS_MID = GMV_AXIS_MAX / 2;
    const ordered = [...D.marketVehicles].sort((a, b) => (marketShare26[b.vehicle] ?? 0) - (marketShare26[a.vehicle] ?? 0));
    $('#vehicleBubbleGrid').innerHTML = ordered.map((v, vi) => {
      const bands = bubbleBands(v);
      const mainIndex = bands.reduce((best, b, i) => b.gmv > bands[best].gmv ? i : best, 0);
      const maxAsin = Math.max(...bands.map((b) => b.asin), 1);
      const W = 420, H = 220, left = 42, right = 400, top = 28, bottom = 158, plotW = right - left, plotH = bottom - top, step = plotW / bands.length;
      const gmvMidY = bottom - (GMV_AXIS_MID / GMV_AXIS_MAX) * plotH;
      const xOf = (i) => left + (i + 0.5) * step;
      const yLine = (a) => bottom - (a / maxAsin) * plotH;
      const bars = bands.map((b, i) => {
        const h = Math.min(Math.max((b.gmv / GMV_AXIS_MAX) * plotH, 0), plotH);
        const bw = step * 0.64;
        const x = xOf(i) - bw / 2;
        const y = bottom - h;
        return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${bw.toFixed(1)}" height="${Math.max(h, 0).toFixed(1)}" rx="2" fill="${i === mainIndex ? '#77838b' : '#b6bdc1'}" fill-opacity=".82"></rect>`;
      }).join('');
      const points = bands.map((b, i) => `${xOf(i).toFixed(1)},${yLine(b.asin).toFixed(1)}`).join(' ');
      const dots = bands.map((b, i) => b.asin ? `<circle cx="${xOf(i).toFixed(1)}" cy="${yLine(b.asin).toFixed(1)}" r="3.6" fill="#fff" stroke="#1f7a78" stroke-width="2"></circle><text x="${xOf(i).toFixed(1)}" y="${(yLine(b.asin) - 8).toFixed(1)}" text-anchor="middle" font-size="9" font-weight="700" fill="#1f7a78">${b.asin}</text>` : '').join('');
      const xLabels = bands.map((b, i) => `<text x="${xOf(i).toFixed(1)}" y="174" text-anchor="middle" font-size="8.2" fill="#66737d">${b.label.replace('$', '')}</text>`).join('');
      const priced = v.publicAsins.filter((p) => p.price != null && p.image).sort((a, b) => a.price - b.price);
      const byBand = new Map();
      for (const p of priced) {
        const bi = bubblePriceIndex(p.price);
        if (!byBand.has(bi)) byBand.set(bi, []);
        byBand.get(bi).push(p);
      }
      const clipDefs = [];
      const bubbles = [];
      let bubbleCounter = 0;
      for (const [bi, items] of byBand.entries()) {
        items.forEach((p, j) => {
          const dx = (j - (items.length - 1) / 2) * 16;
          const dy = items.length > 1 ? (j % 2 ? 6 : -6) : -2;
          const bx = Math.max(left + 16, Math.min(right - 16, xOf(bi) + dx));
          const by = Math.max(top + 16, Math.min(bottom - 14, yLine(bands[bi].asin) + dy));
          const id = `bc-${vi}-${bubbleCounter++}`;
          clipDefs.push(`<clipPath id="${id}"><circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="13"></circle></clipPath>`);
          const clearInfo = clearanceAsinInfo[p.asin] || (p.status === '清货淘汰' ? { sku: '', confidence: '明确' } : null);
          const clearBadge = clearInfo ? `<circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="13" fill="rgba(18,33,45,.48)"></circle><path d="M${(bx - 5.8).toFixed(1)} ${(by - 5.8).toFixed(1)} L${(bx + 5.8).toFixed(1)} ${(by + 5.8).toFixed(1)} M${(bx + 5.8).toFixed(1)} ${(by - 5.8).toFixed(1)} L${(bx - 5.8).toFixed(1)} ${(by + 5.8).toFixed(1)}" stroke="#fff" stroke-width="2.7" stroke-linecap="round"></path>` : '';
          bubbles.push(`<a href="${esc(p.link)}" target="_blank" rel="noopener"><title>${esc(p.asin)} · ${fmtPrice(p.price)}${clearInfo ? ' · 清货淘汰' : ''}</title><circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="14.5" fill="#fffaf2" stroke="#e4682b" stroke-width="1.8"></circle><image href="${esc(p.image)}" x="${(bx - 13).toFixed(1)}" y="${(by - 13).toFixed(1)}" width="26" height="26" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"></image>${clearBadge}</a>`);
        });
      }
      const upcoming = D.upcomingProducts.filter((u) => u.marketVehicles.includes(v.vehicle) && u.image);
      const upcomingByBand = new Map();
      for (const u of upcoming) {
        const bi = bubblePriceIndex(u.price);
        if (!upcomingByBand.has(bi)) upcomingByBand.set(bi, []);
        upcomingByBand.get(bi).push(u);
      }
      const upcomingEls = [];
      let upcomingCounter = 0;
      for (const [bi, items] of upcomingByBand.entries()) {
        items.sort((a, b) => a.price - b.price).forEach((u, j) => {
          const dx = items.length > 1 ? (j - (items.length - 1) / 2) * 18 : 0;
          const bx = Math.max(left + 18, Math.min(right - 18, xOf(bi) + dx));
          const by = top + 25 + (j % 2) * 31;
          const id = `up-${vi}-${upcomingCounter++}`;
          clipDefs.push(`<clipPath id="${id}"><circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="11.5"></circle></clipPath>`);
          upcomingEls.push(`<g class="upcoming-bubble"><title>${esc(u.sku)} · ${esc(u.name)} · 2027待上市 · 初始售价 ${fmtPrice(u.price)}</title><circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="15" fill="#fffaf2" fill-opacity=".94" stroke="#7456a6" stroke-width="1.8" stroke-dasharray="3.2 2.4"></circle><image href="${esc(u.image)}" x="${(bx - 11.5).toFixed(1)}" y="${(by - 11.5).toFixed(1)}" width="23" height="23" preserveAspectRatio="xMidYMid slice" clip-path="url(#${id})"></image><text x="${bx.toFixed(1)}" y="${(by + 24).toFixed(1)}" text-anchor="middle" font-size="7.8" font-weight="700" fill="#6d4c9c">${fmtPrice(u.price)}</text></g>`);
        });
      }
      const newProduct = D.newProducts.find((p) => p.vehicle === v.vehicle && p.price != null);
      const newProductEls = [];
      if (newProduct) {
        const bi = bubblePriceIndex(newProduct.price);
        const bx = Math.max(left + 20, Math.min(right - 20, xOf(bi)));
        const by = bottom - 18;
        newProductEls.push(`<g class="new-product-bubble"><title>${esc(newProduct.name)} · 2027新品 · 售价 ${fmtPrice(newProduct.price)}</title><rect x="${(bx - 19).toFixed(1)}" y="${(by - 32).toFixed(1)}" width="38" height="12" rx="4" fill="#fffaf2" fill-opacity=".94"></rect><text x="${bx.toFixed(1)}" y="${(by - 23).toFixed(1)}" text-anchor="middle" font-size="7.8" font-weight="800" fill="#23704e">${fmtPrice(newProduct.price)}</text><circle cx="${bx.toFixed(1)}" cy="${by.toFixed(1)}" r="14" fill="#2c7a57" stroke="#fff" stroke-width="1.8"></circle><text x="${bx.toFixed(1)}" y="${(by + 4).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">新</text></g>`);
      }
      const gmvAxis = `<line x1="${left}" y1="${gmvMidY.toFixed(1)}" x2="${right}" y2="${gmvMidY.toFixed(1)}" stroke="#e6dfd4" stroke-width=".7" stroke-dasharray="2 3"></line><line x1="${left - 3}" y1="${top}" x2="${left}" y2="${top}" stroke="#b8b0a3"></line><line x1="${left - 3}" y1="${gmvMidY.toFixed(1)}" x2="${left}" y2="${gmvMidY.toFixed(1)}" stroke="#b8b0a3"></line><text x="${left - 4}" y="${top + 3}" text-anchor="end" font-size="8" fill="#66737d">$10M</text><text x="${left - 4}" y="${(gmvMidY + 3).toFixed(1)}" text-anchor="end" font-size="8" fill="#66737d">$5M</text><text x="${left - 4}" y="${bottom + 3}" text-anchor="end" font-size="8" fill="#66737d">$0</text>`;
      const svg = `<svg viewBox="0 0 ${W} ${H}" role="img" data-gmv-axis-max="${GMV_AXIS_MAX}" aria-label="${esc(v.vehicle)} 价格带 GMV 与 ASIN 气泡图，GMV 纵轴统一上限 $10M"><defs>${clipDefs.join('')}</defs><line x1="${left}" y1="${bottom}" x2="${right}" y2="${bottom}" stroke="#b8b0a3"></line><line x1="${left}" y1="${top}" x2="${left}" y2="${bottom}" stroke="#ded8cd" stroke-dasharray="2 3"></line><line x1="${right}" y1="${top}" x2="${right}" y2="${bottom}" stroke="#ded8cd" stroke-dasharray="2 3"></line><text x="8" y="14" font-size="8.5" font-weight="700" fill="#66737d">GMV</text><text x="${W - 8}" y="14" text-anchor="end" font-size="8.5" font-weight="700" fill="#66737d">ASIN 数</text>${gmvAxis}<text x="${right}" y="${top + 3}" text-anchor="end" font-size="8" fill="#66737d">${fmtInt(maxAsin)}</text>${bars}<polyline points="${points}" fill="none" stroke="#1f7a78" stroke-width="2.2" stroke-linejoin="round"></polyline>${dots}${bubbles.join('')}${upcomingEls.join('')}${newProductEls.join('')}${xLabels}</svg>`;
      const main = v.mainPriceBand;
      const efficiency = main.asinCount ? main.gmv2026 / main.asinCount : 0;
      const internal = v.internalGmv30 > 0 ? `${fmtK(v.internalGmv30)} / ${fmtInt(v.internalUnits30)}台` : '$0';
      const asinItems = v.publicAsins.map((p) => {
        const clearInfo = clearanceAsinInfo[p.asin] || (p.status === '清货淘汰' ? { sku: '', confidence: '明确' } : null);
        const thumb = p.image ? `<img src="${esc(p.image)}" alt="" loading="lazy">` : '<span class="mini-fallback">ASIN</span>';
        const priceText = p.price != null ? fmtPrice(p.price) : '价格待补';
        const monthText = p.latestGmvUsd != null ? `最新月 ${fmtK(p.latestGmvUsd)}` : p.panelGmv30 != null ? `30天 ${fmtK(p.panelGmv30)}` : `累计 ${fmtK(p.gmv2026)}`;
        return `<a class="asin-mini${clearInfo ? ' is-clearance' : ''}" href="${esc(p.link)}" target="_blank" rel="noopener"${clearInfo ? ' title="清货淘汰"' : ''}><span class="asin-mini-thumb">${thumb}</span><span class="asin-mini-text"><strong>${esc(p.asin)}</strong><small>${priceText} · ${monthText}</small></span></a>`;
      }).join('');
      const asinBlock = v.publicAsins.length ? `<div class="asins-list">${asinItems}</div>` : `<div class="asin-empty">公开快照暂无 JOYTUTUS 在售 ASIN${v.internalGmv30 > 0 ? `；内部 30 天销售 ${fmtK(v.internalGmv30)}` : ''}</div>`;
      return `<article class="bubble-card ${targetVehicles.has(v.vehicle) ? 'target' : ''}" id="${vehicleAnchor(v.vehicle)}"><div class="bubble-head"><div><h3>${esc(v.vehicle)}</h3><div class="bubble-meta">${fmtInt(v.asinCount)} 关联 ASIN · 2026年1–11月 GMV ${fmtK(v.gmvH1)} · 26年大盘占比 ${fmtPct(marketShare26[v.vehicle] || 0)}${upcoming.length ? ` · 2027待上市 ${upcoming.length} 款` : ''}</div></div><span class="bubble-badge">${targetVehicles.has(v.vehicle) ? '新品相关' : '市场参考'}</span></div><div class="bubble-chart">${svg}</div><div class="bubble-stats"><div class="bubble-stat"><span>主力价格带</span><strong>${esc(main.label)} · ${fmtK(main.gmv2026)}</strong></div><div class="bubble-stat"><span>GMV / ASIN</span><strong>${fmtK(efficiency)}</strong></div><div class="bubble-stat"><span>内部 30 天</span><strong>${internal}</strong></div></div><div class="bubble-action"><b>动作</b> ${esc(vehicleAction(v))}</div><div class="bubble-asins"><div class="asins-title">JOYTUTUS 公开 ASIN${v.publicAsins.length ? ` · ${v.publicAsins.length} 个` : ''}</div>${asinBlock}</div></article>`;
    }).join('');
  }

  function metricsFor(p) {
    const d = p.demand;
    if (p.id === 'bronco-base') return [
      { label: '内部已有销售 · 30天', value: `${fmtK(d.internalGmv30)} / ${fmtInt(d.internalUnits30)}台`, sub: `A1333-00011-BK · 均价 $${d.internalAov30.toFixed(2)}` },
      { label: 'Bronco 主力细分（2026 H1）', value: fmtK(d.targetSegment.gmvH1), sub: `${d.targetSegment.yearRange} 4 Door · ${d.targetSegment.asinCount} ASIN` },
      { label: 'Bronco 市场 2026年1–11月', value: fmtK(d.marketGmvH1), sub: `${d.marketAsins} ASIN · 主力 ${d.topPriceBands[0].label}` }
    ];
    if (p.id === 'tundra-2021plus-base') return [
      { label: '内部 2021+ 专用 SKU', value: '0 个', sub: 'A1333-00022 仅覆盖 2007–2021 且待上市' },
      { label: '第三代 CrewMax 细分（2026 H1）', value: fmtK(d.targetSegment.gmvH1), sub: `${d.targetSegment.asinCount} ASIN · 2022–2026` },
      { label: 'Tundra 市场 2026年1–11月', value: fmtK(d.marketGmvH1), sub: `${d.marketAsins} ASIN · 主力 ${d.topPriceBands[0].label}` }
    ];
    if (p.id === 'ram-0918-three-step') return [
      { label: '清货仍销售 · 30天', value: `${fmtK(d.internalGmv30)} / ${fmtInt(d.internalUnits30)}台`, sub: `A1333-00010-BK · 均价 $${d.internalAov30.toFixed(2)}` },
      { label: 'RAM 09–18 细分（2026 H1）', value: fmtK(d.targetSegment.gmvH1), sub: `${d.targetSegment.asinCount} ASIN · 6个月参考` },
      { label: '对标竞品表现', value: `月销 ${d.competitor.monthlyUnits}`, sub: `售价 ${fmtPrice(d.competitor.price)} · ${d.competitor.stockStatus}` }
    ];
    return [
      { label: '清货仍销售 · 30天', value: `${fmtK(d.internalGmv30)} / ${fmtInt(d.internalUnits30)}台`, sub: `A1333-00003-BK · 均价 $${d.internalAov30.toFixed(2)}` },
      { label: 'JK 4门细分（2026 H1）', value: fmtK(d.targetSegment.gmvH1), sub: `${d.targetSegment.asinCount} ASIN · 2007–2018` },
      { label: '旧款 FBM 利润率', value: fmtPct(d.history.margin), sub: `累计利润 $${Math.round(d.history.profit).toLocaleString('en-US')} · ${d.history.months}个月`, negative: true }
    ];
  }

  function renderNewProducts() {
    $('#newProductCards').innerHTML = D.newProducts.map((p, i) => {
      const metrics = metricsFor(p).map((m) => `<div class="new-metric"><span>${esc(m.label)}</span><strong${m.negative ? ' style="color:var(--red)"' : ''}>${esc(m.value)}</strong><small>${esc(m.sub)}</small></div>`).join('');
      const gate = p.targets ? `<div class="new-block gate"><div class="label">立项目标</div><div class="new-targets"><div class="new-target"><span>利润率</span><strong>${(p.targets.margin * 100).toFixed(0)}%</strong></div><div class="new-target"><span>年 GMV</span><strong>$${fmtInt(p.targets.annualGmv)}</strong></div><div class="new-target"><span>ROI</span><strong>${(p.targets.roi * 100).toFixed(0)}%</strong></div></div></div>` : `<div class="new-block gate"><div class="label">立项门槛与停止条件</div><p>${esc(p.guardrail)}</p></div>`;
      const hasImage = ['bronco-base', 'tundra-2021plus-base', 'jk-costdown-base'].includes(p.id);
      const hasReference = p.id === 'bronco-base';
      const hasCompetitor = p.id === 'tundra-2021plus-base';
      let media = '';
      if (hasReference) {
        media = `<div class="new-card-media-pair"><figure class="new-card-figure product-figure"><img src="assets/new-products/base-reference.png" alt="${esc(p.name)} 产品图" loading="lazy"><figcaption>我们的参考款式</figcaption></figure><figure class="new-card-figure reference-figure"><img src="assets/new-products/bronco-reference-model.png" alt="${esc(p.name)} 参考模型图片" loading="lazy"><figcaption>参考模型图片</figcaption></figure></div>`;
      } else if (hasCompetitor) {
        media = `<div class="new-card-media-pair competitor-pair"><figure class="new-card-figure product-figure"><img src="assets/new-products/base-reference.png" alt="${esc(p.name)} 产品图" loading="lazy"><figcaption>我们的参考款式</figcaption></figure><figure class="new-card-figure competitor-figure"><img src="assets/new-products/tundra-competitor.png" alt="市场参考竞品" loading="lazy"><figcaption class="competitor-caption"><span>市场参考竞品</span><a class="competitor-link" href="https://www.amazon.com/dp/B0FGDSN1SB" target="_blank" rel="noopener" title="打开市场参考竞品 Amazon 链接" aria-label="打开市场参考竞品 Amazon 链接">↗</a></figcaption></figure></div>`;
      } else if (p.id === 'jk-costdown-base') {
        media = `<div class="new-card-media"><figure class="new-card-figure product-figure single-product-figure"><img src="assets/new-products/jk-old-product-reference.png" alt="${esc(p.name)} 参考老品图片" loading="lazy"><figcaption class="competitor-caption"><span>参考老品图片</span><a class="competitor-link" href="${esc(p.oldProductLink)}" target="_blank" rel="noopener" title="打开参考老品 Amazon 链接" aria-label="打开参考老品 Amazon 链接">↗</a></figcaption></figure></div>`;
      } else if (hasImage) {
        media = `<div class="new-card-media"><figure class="new-card-figure product-figure single-product-figure"><img src="assets/new-products/base-reference.png" alt="${esc(p.name)} 产品图" loading="lazy"><figcaption>我们的参考款式</figcaption></figure></div>`;
      }
      const jump = `<a class="jump-arrow" href="#${vehicleAnchor(p.vehicle)}" title="查看${esc(p.vehicle)}气泡图" aria-label="查看${esc(p.vehicle)}气泡图">↑</a>`;
      const belowMedia = p.id === 'ram-0918-three-step' ? `<div class=\"new-card-media-pair ram-reference-pair\"><figure class=\"new-card-figure ram-reference-figure\"><img src=\"assets/new-products/ram-three-step-reference.png\" alt=\"三台阶脚踏参考图案\" loading=\"lazy\"><figcaption>三台阶脚踏参考图案</figcaption></figure><figure class=\"new-card-figure ram-reference-figure ram-competitor-figure\"><img src=\"assets/new-products/ram-competitor.png\" alt=\"对标竞品图片\" loading=\"lazy\"><figcaption class=\"competitor-caption\"><span>对标竞品图片</span><a class=\"competitor-link\" href=\"https://www.amazon.com/dp/B0H45K9W38\" target=\"_blank\" rel=\"noopener\" title=\"打开对标竞品 Amazon 链接\" aria-label=\"打开对标竞品 Amazon 链接\">↗</a></figcaption></figure></div>` : '';
      const cardClass = `new-card${hasImage ? ' has-image' : ''}${hasReference ? ' has-reference' : ''}${hasCompetitor ? ' has-competitor' : ''}`;
      return `<article class="${cardClass}" data-index="0${i + 1}"><div class="new-card-head"><div class="new-card-heading"><div class="new-card-top"><span class="tag">${esc(p.tag)}</span>${jump}</div><h3>${esc(p.name)}</h3><div class="vehicle-line">${esc(p.vehicle)} · 第 ${i + 1} 款</div></div>${media}</div>${belowMedia}<div class="new-metrics">${metrics}</div><div class="new-block"><div class="label">需求证据</div><p>${esc(p.gap)}</p></div><div class="new-block"><div class="label">开发逻辑</div><p>${esc(p.rationale)}</p></div>${gate}</article>`;
    }).join('');
  }

  const skuState = { status: 'all', vehicle: 'all', query: '' };
  const statusOrder = ['all', '在售', '清货中', '待上市'];
  const statusLabels = { all: '全部', '在售': '在售', '清货中': '清货中', '待上市': '待上市' };
  function renderSkuFilters() {
    const counts = { all: D.skus.length };
    for (const status of statusOrder.slice(1)) counts[status] = D.skus.filter((s) => s.effectiveStatus === status).length;
    $('#skuStatusFilters').innerHTML = statusOrder.map((status) => `<button class="filter-btn ${skuState.status === status ? 'active' : ''}" data-status="${status}">${statusLabels[status]} ${counts[status]}</button>`).join('');
    const vehicleSelect = $('#skuVehicleFilter');
    if (vehicleSelect.options.length === 1) {
      for (const group of [...new Set(D.skus.map((s) => s.vehicleGroup))]) {
        const option = document.createElement('option');
        option.value = group; option.textContent = group; vehicleSelect.appendChild(option);
      }
    }
  }

  function renderSkuTable() {
    const q = skuState.query.trim().toLowerCase();
    const rows = D.skus.filter((s) => {
      if (skuState.status !== 'all' && s.effectiveStatus !== skuState.status) return false;
      if (skuState.vehicle !== 'all' && s.vehicleGroup !== skuState.vehicle) return false;
      if (q && ![s.sku, s.name, s.vehicleGroup, s.asin || '', s.asinTitle || ''].join(' ').toLowerCase().includes(q)) return false;
      return true;
    }).sort((a, b) => (b.gmv.d30 - a.gmv.d30) || (b.units.d30 - a.units.d30));
    $('#skuCount').textContent = `显示 ${rows.length} / ${D.skus.length} 个 SKU · 当前筛选销售合计 ${fmtK(rows.reduce((sum, s) => sum + s.gmv.d30, 0))} · ${fmtInt(rows.reduce((sum, s) => sum + s.units.d30, 0))} 台`;
    $('#skuTableBody').innerHTML = rows.map((s) => {
      let matchCell = '<span class="subline">公开 13 个 JOYTUTUS ASIN 中未匹配到唯一项</span>';
      if (s.asin) {
        const confClass = s.asinConfidence === '明确' ? 'conf-explicit' : s.asinConfidence === '高' ? 'conf-high' : 'conf-mid';
        matchCell = `<a class="asin-chip" href="${esc(s.amazonLink)}" target="_blank" rel="noopener" title="${esc(s.asinBasis)}">${esc(s.asin)} ↗</a><span class="subline"><span class="chip ${confClass}">${esc(s.asinConfidence)}</span> ${esc(s.asinBasis)}</span>`;
      } else if (s.asinConfidence === '明确未绑定') {
        matchCell = `<span class="subline">${esc(s.asinBasis)}</span>`;
      }
      return `<tr><td class="num">${s.index}</td><td><strong>${esc(s.vehicleGroup)}</strong></td><td><strong>${esc(s.sku)}</strong><span class="subline">${esc(s.name)}</span></td><td>${statusChip(s.effectiveStatus)}<span class="subline">原状态：${esc(s.statusRaw)}</span></td><td class="num">${fmtInt(s.units.d30)}</td><td class="num"><strong>${fmtK(s.gmv.d30)}</strong></td><td class="num">${s.aov30 == null ? '—' : `$${s.aov30.toFixed(2)}`}</td><td>${matchCell}</td></tr>`;
    }).join('');
  }

  renderKpis();
  renderInternalChart();
  renderStatusFunnel();
  renderVehicleBubbles();
  renderNewProducts();
  renderSkuFilters();
  renderSkuTable();

  $('#skuStatusFilters').addEventListener('click', (event) => {
    const button = event.target.closest('button[data-status]');
    if (!button) return;
    skuState.status = button.dataset.status;
    renderSkuFilters();
    renderSkuTable();
  });
  $('#skuVehicleFilter').addEventListener('change', (event) => { skuState.vehicle = event.target.value; renderSkuTable(); });
  $('#skuSearch').addEventListener('input', (event) => { skuState.query = event.target.value; renderSkuTable(); });
})();
