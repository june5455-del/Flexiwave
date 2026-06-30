/* FlexiWave Admin — Visitors (목업 데이터)
   실데이터는 공개 후 Cloudflare Web Analytics 연동 시 교체. 쿠키리스·익명 집계. */
(function(){
  let range = 30;

  /* deterministic pseudo-random so numbers are stable per range */
  function seeded(n){ let x = Math.sin(n) * 10000; return x - Math.floor(x); }

  function dataFor(days){
    const daily = [];
    for(let i = days - 1; i >= 0; i--){
      const base = days === 7 ? 34 : days === 30 ? 28 : 22;
      const v = Math.round(base + seeded(i + days) * 46 + (i % 7 < 2 ? -10 : 6));
      daily.push(Math.max(6, v));
    }
    const visitors = daily.reduce((a,b) => a + b, 0);
    const views = Math.round(visitors * 2.7);
    return {
      daily, visitors, views,
      avgTime: days === 7 ? '1m 52s' : days === 30 ? '2m 06s' : '1m 47s',
      bounce: days === 7 ? 48 : days === 30 ? 51 : 54,
      delta: days === 7 ? +18 : days === 30 ? +12 : -4,
      pages: [
        {name:'/works', v: Math.round(views*0.31)},
        {name:'/ (Main)', v: Math.round(views*0.26)},
        {name:'/awards', v: Math.round(views*0.15)},
        {name:'/project?id=rayface', v: Math.round(views*0.09)},
        {name:'/project?id=k6', v: Math.round(views*0.07)},
        {name:'/contact', v: Math.round(views*0.06)},
      ],
      refs: [
        {name:'Direct', v: Math.round(visitors*0.42)},
        {name:'Instagram', v: Math.round(visitors*0.27)},
        {name:'Google', v: Math.round(visitors*0.18)},
        {name:'Naver', v: Math.round(visitors*0.09)},
        {name:'Other', v: Math.round(visitors*0.04)},
      ],
      devices: [
        {name:'Mobile', v: 58, color:'#111'},
        {name:'Desktop', v: 36, color:'#888'},
        {name:'Tablet', v: 6, color:'#ccc'},
      ],
      recent: [
        {t:'2분 전',  p:'/works',                s:'Instagram', d:'Mobile',  c:'🇰🇷 KR'},
        {t:'8분 전',  p:'/ (Main)',              s:'Direct',    d:'Desktop', c:'🇰🇷 KR'},
        {t:'15분 전', p:'/project?id=rayface',   s:'Google',    d:'Mobile',  c:'🇺🇸 US'},
        {t:'23분 전', p:'/awards',               s:'Instagram', d:'Mobile',  c:'🇰🇷 KR'},
        {t:'41분 전', p:'/contact',              s:'Direct',    d:'Desktop', c:'🇯🇵 JP'},
        {t:'1시간 전', p:'/works',               s:'Naver',     d:'Mobile',  c:'🇰🇷 KR'},
        {t:'1시간 전', p:'/project?id=k6',        s:'Google',    d:'Desktop', c:'🇩🇪 DE'},
        {t:'2시간 전', p:'/ (Main)',             s:'Instagram', d:'Mobile',  c:'🇰🇷 KR'},
      ],
    };
  }

  const $ = id => document.getElementById(id);

  function render(){
    const d = dataFor(range);

    /* KPIs */
    const dir = d.delta >= 0 ? 'up' : 'down';
    const sign = d.delta >= 0 ? '▲' : '▼';
    $('kpis').innerHTML = `
      ${kpi('Visitors', d.visitors.toLocaleString(), `${sign} ${Math.abs(d.delta)}% vs prev`, dir)}
      ${kpi('Page views', d.views.toLocaleString(), `${(d.views/d.visitors).toFixed(1)} per visit`, '')}
      ${kpi('Avg. time', d.avgTime, 'per session', '')}
      ${kpi('Bounce rate', d.bounce + '%', 'single-page visits', '')}
    `;

    /* daily chart */
    const max = Math.max(...d.daily);
    $('chart-days').innerHTML = d.daily.map(v =>
      `<div class="bar" style="height:${Math.round(v/max*100)}%"><span>${v}</span></div>`
    ).join('');
    const step = range <= 7 ? 1 : range <= 30 ? 6 : 15;
    $('chart-xaxis').innerHTML = d.daily.map((_,i) =>
      `<div>${(i % step === 0 || i === d.daily.length-1) ? dayLabel(d.daily.length-1-i) : ''}</div>`
    ).join('');

    /* devices donut */
    let acc = 0;
    const segs = d.devices.map(x => { const start = acc; acc += x.v; return `${x.color} ${start}% ${acc}%`; }).join(', ');
    $('donut').style.background = `conic-gradient(${segs})`;
    $('donut').style.webkitMask = 'radial-gradient(circle 30px at center, transparent 98%, #000 100%)';
    $('donut').style.mask = 'radial-gradient(circle 30px at center, transparent 98%, #000 100%)';
    $('donut-legend').innerHTML = d.devices.map(x =>
      `<div><span class="dot" style="background:${x.color}"></span>${x.name} <span class="hbar__val" style="margin-left:4px">${x.v}%</span></div>`
    ).join('');

    /* top pages + referrers */
    $('top-pages').innerHTML = hbars(d.pages);
    $('referrers').innerHTML = hbars(d.refs);

    /* recent */
    $('recent').innerHTML = d.recent.map(r => `
      <tr>
        <td class="muted">${r.t}</td>
        <td>${r.p}</td>
        <td><span class="pill">${r.s}</span></td>
        <td class="muted">${r.d}</td>
        <td class="muted">${r.c}</td>
      </tr>
    `).join('');
  }

  function kpi(label, value, delta, dir){
    return `<div class="kpi">
      <div class="kpi__label">${label}</div>
      <div class="kpi__value">${value}</div>
      <div class="kpi__delta ${dir}">${delta}</div>
    </div>`;
  }
  function hbars(list){
    const max = Math.max(...list.map(x => x.v));
    return list.map(x => `
      <div class="hbar">
        <div class="hbar__row"><span class="hbar__name">${x.name}</span><span class="hbar__val">${x.v.toLocaleString()}</span></div>
        <div class="hbar__track"><div class="hbar__fill" style="width:${Math.round(x.v/max*100)}%"></div></div>
      </div>`).join('');
  }
  function dayLabel(daysAgo){
    const dt = new Date(); dt.setDate(dt.getDate() - daysAgo);
    return (dt.getMonth()+1) + '/' + dt.getDate();
  }

  /* range switch */
  document.getElementById('range').addEventListener('click', e => {
    const b = e.target.closest('button'); if(!b) return;
    range = parseInt(b.dataset.r);
    document.querySelectorAll('#range button').forEach(x => x.classList.toggle('is-active', x === b));
    render();
  });

  render();
})();
