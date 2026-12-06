/* PREVIEW: re-lays-out the existing .aw-year data three ways. window.AW_MODE = 'timeline' | 'picker' | 'grid' */
(function(){
  const css=`
  .aw-container{max-width:1100px}
  .aw-container>.aw-page-title,.aw-container>.aw-year{display:none!important}
  #aw-alt{font-family:'Space Grotesk',sans-serif;color:#fff}
  #aw-alt .ttl{font-size:clamp(34px,5vw,56px);font-weight:700;letter-spacing:-.03em;margin:8px 0 6px}
  #aw-alt .sub{color:#9a9a9a;font-size:15px;margin-bottom:40px}
  #aw-alt .chips{display:flex;flex-wrap:wrap;gap:6px}
  #aw-alt .chip{font-size:11px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;border:1px solid #555;border-radius:999px;padding:3px 10px;color:#ddd}
  #aw-alt .soty{font-family:'Space Mono',monospace;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:#fff;margin-bottom:10px}
  #aw-alt .meta{color:#8a8a8a;font-size:13px;margin-top:10px}
  #aw-alt .ph{background:linear-gradient(135deg,#2a2a2a,#111);display:grid;place-items:center;color:#555;font-weight:700;font-size:40px;letter-spacing:-.04em}
  #aw-alt img{display:block;width:100%;height:100%;object-fit:cover;object-position:center top!important}
  #aw-alt button.more{background:none;border:1px solid #444;color:#fff;border-radius:999px;padding:9px 18px;font:600 13px 'Space Grotesk',sans-serif;cursor:pointer;margin-top:18px}
  #aw-alt button.more:hover{background:#fff;color:#000}
  #aw-alt .res{display:none;margin-top:22px}
  #aw-alt .res.open{display:block}
  #aw-alt .aw-categories{width:100%;padding:0}
  /* timeline */
  .tl-row{display:grid;grid-template-columns:270px 1fr;gap:34px;padding:44px 0;border-top:1px solid #262626}
  .tl-yr{font-size:clamp(54px,6.4vw,92px);font-weight:700;letter-spacing:-.05em;line-height:.9;position:sticky;top:110px;align-self:start}
  .tl-photo{aspect-ratio:3/2;border-radius:6px;overflow:hidden;margin-bottom:20px;background:#111}
  .tl-row.old{padding:22px 0}.tl-row.old .tl-yr{font-size:44px}.tl-row.old .tl-photo{display:none}
  @media(max-width:760px){.tl-row{grid-template-columns:1fr;gap:12px}.tl-yr{position:static}}
  /* picker */
  .pk-years{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:34px}
  .pk-years button{background:none;border:1px solid #333;color:#aaa;border-radius:999px;padding:8px 16px;font:600 14px 'Space Grotesk',sans-serif;cursor:pointer}
  .pk-years button:hover{color:#fff;border-color:#777}
  .pk-years button.on{background:#fff;color:#000;border-color:#fff}
  .pk-panel{display:grid;grid-template-columns:minmax(0,420px) 1fr;gap:40px;align-items:start}
  .pk-yr{font-size:clamp(56px,8vw,110px);font-weight:700;letter-spacing:-.05em;line-height:.9;margin-bottom:16px}
  .pk-photo{border-radius:6px;overflow:hidden;aspect-ratio:4/3;background:#111;position:sticky;top:110px}
  .pk-panel .res{display:block;margin-top:26px}
  @media(max-width:860px){.pk-panel{grid-template-columns:1fr}.pk-photo{position:static}}
  /* grid */
  .gd{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:18px}
  .gd-card{position:relative;border:none;padding:0;background:#111;border-radius:8px;overflow:hidden;aspect-ratio:4/3;cursor:pointer;text-align:left;color:#fff;font-family:inherit}
  .gd-card .im{position:absolute;inset:0}
  .gd-card .im.ph{font-size:70px}
  .gd-card::after{content:'';position:absolute;inset:0;background:linear-gradient(0deg,rgba(0,0,0,.9),rgba(0,0,0,.05) 62%)}
  .gd-card .tx{position:absolute;left:16px;right:16px;bottom:14px;z-index:1}
  .gd-card .y{font-size:34px;font-weight:700;letter-spacing:-.04em;line-height:1}
  .gd-card .s{font-size:11px;font-family:'Space Mono',monospace;letter-spacing:.14em;text-transform:uppercase;margin-top:6px;color:#ddd}
  .gd-card:hover{outline:2px solid #fff}
  #gd-dlg{position:fixed;inset:0;z-index:10000;background:rgba(0,0,0,.82);display:none;overflow-y:auto;padding:40px 16px}
  #gd-dlg.open{display:block}
  #gd-dlg .box{max-width:860px;margin:0 auto;background:#0b0b0b;border:1px solid #333;border-radius:10px;padding:30px;position:relative}
  #gd-dlg .x{position:absolute;right:14px;top:10px;background:none;border:none;color:#fff;font-size:30px;cursor:pointer}
  #gd-dlg .gp{aspect-ratio:16/8;border-radius:6px;overflow:hidden;margin:16px 0}
  #gd-dlg .res{display:block}
  `;
  const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

  const years=[...document.querySelectorAll('.aw-container>.aw-year')].map(y=>{
    const chips=[...y.querySelectorAll('.aw-chip')].map(c=>c.textContent.trim());
    const img=y.querySelector('.aw-photo img');
    const cats=y.querySelector('.aw-categories');
    const first=[...y.querySelectorAll('.band-1st .aw-entry')].length;
    const total=[...y.querySelectorAll('.aw-entry')].length;
    const title=(y.querySelector('.aw-title')||{}).textContent;
    const items=[];y.querySelectorAll('.aw-place-band').forEach(b=>{const place=(b.querySelector('.aw-place-heading')||{}).textContent.trim();b.querySelectorAll('.aw-cat-block').forEach(cb=>{const cat=(cb.querySelector('.aw-cat-label')||{}).textContent.trim();cb.querySelectorAll('.aw-entry').forEach(li=>items.push({place,cat:({'TV':'Video','News Media':'News','Sports Media':'Sports','Emerging Media':'Emerging'})[cat]||cat,html:li.outerHTML}));});});
    return {items,year:y.dataset.year,chips,img:img&&img.getAttribute('src'),pos:img&&img.style.objectPosition,cats,first,total,title:title&&title.trim()};
  });
  const root=document.createElement('div');root.id='aw-alt';
  const cont=document.querySelector('.aw-container');cont.appendChild(root);
  const photo=(y,cls)=>y.img?'<div class="'+cls+'"><img src="'+y.img+'" alt="'+y.year+' group photo"'+(y.pos?' style="object-position:'+y.pos+'"':'')+'></div>':'<div class="'+cls+' ph">'+y.year+'</div>';
  const chipHtml=y=>y.chips.length?'<div class="soty">School of the Year</div><div class="chips">'+y.chips.map(c=>'<span class="chip">'+c+'</span>').join('')+'</div>':'<div class="soty">'+(y.title||'IASB Awards')+'</div>';
  const meta=y=>'<div class="meta">'+y.first+' first-place award'+(y.first==1?'':'s')+' · '+y.total+' honors in all</div>';
  const head='<div class="ttl">IASB Awards</div><div class="sub">Indiana Association of School Broadcasters — year by year.</div>';
  const mode=window.AW_MODE;

  if(mode==='timeline'){
    root.innerHTML=head;
    years.forEach((y,i)=>{
      const row=document.createElement('div');row.className='tl-row'+(y.img?'':' old');
      row.innerHTML='<div class="tl-yr">'+y.year+'</div><div class="tl-main">'+photo(y,'tl-photo')+chipHtml(y)+meta(y)+'<button class="more">See every award</button><div class="res"></div></div>';
      const res=row.querySelector('.res');res.appendChild(y.cats);
      row.querySelector('.more').onclick=e=>{const o=res.classList.toggle('open');e.target.textContent=o?'Hide awards':'See every award';};
      root.appendChild(row);
    });
  }
  if(mode==='picker'){
    root.innerHTML=head+'<div class="pk-years"></div><div class="pk-panel"></div>';
    const bar=root.querySelector('.pk-years'),panel=root.querySelector('.pk-panel');
    function show(i){
      [...bar.children].forEach((b,j)=>b.classList.toggle('on',i===j));
      const y=years[i];
      panel.innerHTML=photo(y,'pk-photo')+'<div><div class="pk-yr">'+y.year+'</div>'+chipHtml(y)+meta(y)+'<div class="res"></div></div>';
      panel.querySelector('.res').appendChild(y.cats);
    }
    years.forEach((y,i)=>{const b=document.createElement('button');b.textContent=y.year;b.onclick=()=>show(i);bar.appendChild(b);});
    show(0);
  }
  if(mode==='grid'){
    root.innerHTML=head+'<div class="gd"></div><div id="gd-dlg"><div class="box"><button class="x" aria-label="Close">×</button><div id="gd-in"></div></div></div>';
    const g=root.querySelector('.gd'),dlg=root.querySelector('#gd-dlg'),inn=root.querySelector('#gd-in');
    years.forEach(y=>{
      const c=document.createElement('button');c.className='gd-card';
      c.innerHTML=(y.img?'<div class="im"><img src="'+y.img+'" alt=""'+(y.pos?' style="object-position:'+y.pos+'"':'')+'></div>':'<div class="im ph">'+y.year+'</div>')+'<div class="tx"><div class="y">'+y.year+'</div><div class="s">'+(y.chips.length?'School of the Year':y.first+' first-place awards')+'</div></div>';
      c.onclick=()=>{inn.innerHTML='<div class="pk-yr" style="font-size:56px">'+y.year+'</div>'+chipHtml(y)+(y.img?'<div class="gp"><img src="'+y.img+'" alt=""></div>':'')+'<div class="res"></div>';inn.querySelector('.res').appendChild(y.cats);dlg.classList.add('open');document.body.style.overflow='hidden';};
      g.appendChild(c);
    });
    const close=()=>{dlg.classList.remove('open');document.body.style.overflow='';};
    dlg.querySelector('.x').onclick=close;dlg.onclick=e=>{if(e.target===dlg)close();};
    document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});
  }

  /* ---- D / E / F ---- */
  const css2=`
  .mx{width:100%;border-collapse:collapse}
  .mx th{font:600 11px 'Space Mono',monospace;letter-spacing:.12em;text-transform:uppercase;color:#9a9a9a;text-align:center;padding:0 6px 14px}
  .mx th:first-child{text-align:left}
  .mx td{border-top:1px solid #262626;padding:14px 6px;text-align:center}
  .mx td.y{text-align:left;font-size:26px;font-weight:700;letter-spacing:-.03em;cursor:pointer}
  .mx tr.r:hover td{background:#161616}
  .mx .n{display:inline-grid;place-items:center;min-width:34px;height:34px;border-radius:50%;font-weight:700;font-size:15px}
  .mx .n.f{background:#fff;color:#000}.mx .n.o{border:1px solid #444;color:#aaa;font-weight:600}.mx .n.z{color:#333}
  .mx tr.det td{padding:0 0 26px;text-align:left;border-top:none}
  .mx .tot{font-size:13px;color:#8a8a8a}
  .legend{display:flex;gap:18px;font-size:12px;color:#8a8a8a;margin:-24px 0 26px;align-items:center}
  .tabs{display:flex;flex-wrap:wrap;gap:8px;margin-bottom:30px}
  .tabs button{background:none;border:1px solid #333;color:#aaa;border-radius:999px;padding:9px 18px;font:600 14px 'Space Grotesk',sans-serif;cursor:pointer}
  .tabs button.on{background:#fff;color:#000;border-color:#fff}
  .cy{display:grid;grid-template-columns:110px 1fr;gap:20px;padding:22px 0;border-top:1px solid #262626}
  .cy .yy{font-size:34px;font-weight:700;letter-spacing:-.04em}
  .cy .pl{font:600 11px 'Space Mono',monospace;letter-spacing:.14em;text-transform:uppercase;color:#fff;margin:10px 0 4px}
  .cy .pl:first-child{margin-top:0}
  .cy ul{list-style:none}
  .cy li.aw-entry{font-size:15px;color:#e8e8e8;padding:4px 0}
  .cy .cnt{color:#8a8a8a;font-size:13px;margin-bottom:6px}
  .st{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-bottom:46px}
  .st div{border-top:1px solid #444;padding-top:16px}
  .st b{display:block;font-size:clamp(52px,8vw,104px);font-weight:700;letter-spacing:-.05em;line-height:.9}
  .st span{display:block;color:#9a9a9a;font-size:14px;margin-top:10px}
  .film{display:flex;gap:12px;overflow-x:auto;margin:0 0 46px;padding-bottom:8px;scrollbar-width:thin}
  .film figure{flex:none;width:300px}
  .film .fi{aspect-ratio:3/2;border-radius:6px;overflow:hidden;background:#111}
  .film figcaption{font-weight:700;font-size:20px;letter-spacing:-.03em;margin-top:8px}
  .yl{border-top:1px solid #262626}
  .yl-r{display:flex;align-items:center;gap:20px;padding:18px 0;cursor:pointer}
  .yl-r .yy{font-size:28px;font-weight:700;letter-spacing:-.03em;min-width:90px}
  .yl-r .go{margin-left:auto;color:#888}
  .yl .res{padding:0 0 28px}
  @media(max-width:700px){.st{grid-template-columns:1fr}.cy{grid-template-columns:1fr}}
  `;
  const s2=document.createElement('style');s2.textContent=css2;document.head.appendChild(s2);

  if(mode==='matrix'){
    const cnt={};years.forEach(y=>y.items.forEach(i=>cnt[i.cat]=(cnt[i.cat]||0)+1));
    const cols=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a]).slice(0,5);
    root.innerHTML=head+'<div class="legend"><span class="n f" style="display:inline-grid;place-items:center;width:22px;height:22px;border-radius:50%;background:#fff;color:#000;font-weight:700;font-size:12px">3</span> 1st-place awards &nbsp; <span style="display:inline-grid;place-items:center;width:22px;height:22px;border-radius:50%;border:1px solid #444;color:#aaa;font-size:12px">2</span> 2nd/3rd place only &nbsp; Click a year for every result</div><table class="mx"><thead><tr><th>Year</th>'+cols.map(c=>'<th>'+c+'</th>').join('')+'<th>Total</th></tr></thead><tbody></tbody></table>';
    const tb=root.querySelector('tbody');
    years.forEach(y=>{
      const tr=document.createElement('tr');tr.className='r';
      tr.innerHTML='<td class="y">'+y.year+'</td>'+cols.map(c=>{const f=y.items.filter(i=>i.cat===c&&i.place.startsWith('1')).length,a=y.items.filter(i=>i.cat===c).length;return '<td><span class="n '+(f?'f':a?'o':'z')+'">'+(f||a||'·')+'</span></td>';}).join('')+'<td class="tot">'+y.total+'</td>';
      const det=document.createElement('tr');det.className='det';det.style.display='none';
      const td=document.createElement('td');td.colSpan=cols.length+2;td.appendChild(y.cats);det.appendChild(td);
      tr.onclick=()=>{det.style.display=det.style.display==='none'?'table-row':'none';};
      tb.appendChild(tr);tb.appendChild(det);
    });
  }
  if(mode==='category'){
    const cnt={};years.forEach(y=>y.items.forEach(i=>cnt[i.cat]=(cnt[i.cat]||0)+1));
    const cats=Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a]);
    root.innerHTML=head+'<div class="tabs"></div><div id="cy"></div>';
    const tabs=root.querySelector('.tabs'),out=root.querySelector('#cy');
    function show(c){
      [...tabs.children].forEach(b=>b.classList.toggle('on',b.dataset.c===c));
      out.innerHTML='';
      years.forEach(y=>{const its=y.items.filter(i=>i.cat===c);if(!its.length)return;
        const row=document.createElement('div');row.className='cy';
        let h='<div class="yy">'+y.year+'</div><div>';
        ['1st','2nd','3rd'].forEach(p=>{const l=its.filter(i=>i.place.startsWith(p[0]));if(l.length)h+='<div class="pl">'+p+' Place</div><ul>'+l.map(i=>i.html).join('')+'</ul>';});
        row.innerHTML=h+'</div>';out.appendChild(row);});
    }
    cats.forEach(c=>{const b=document.createElement('button');b.dataset.c=c;b.textContent=c+' ('+cnt[c]+')';b.onclick=()=>show(c);tabs.appendChild(b);});
    show(cats[0]);
  }
  if(mode==='stats'){
    const totalFirst=years.reduce((a,y)=>a+y.first,0),soty=years.filter(y=>y.chips.length).length,span=years.length;
    root.innerHTML=head+'<div class="st"><div><b>'+totalFirst+'</b><span>first-place awards</span></div><div><b>'+soty+'</b><span>years named School of the Year in at least one category</span></div><div><b>'+span+'</b><span>years honored</span></div></div><div class="film"></div><div class="yl"></div>';
    const film=root.querySelector('.film'),yl=root.querySelector('.yl');
    years.filter(y=>y.img).forEach(y=>{const f=document.createElement('figure');f.innerHTML='<div class="fi"><img src="'+y.img+'" alt=""'+(y.pos?' style="object-position:'+y.pos+'"':'')+'></div><figcaption>'+y.year+'</figcaption>';film.appendChild(f);});
    years.forEach(y=>{const d=document.createElement('div');d.className='yl-item';d.style.borderBottom='1px solid #262626';
      d.innerHTML='<div class="yl-r"><div class="yy">'+y.year+'</div><div class="chips">'+y.chips.map(c=>'<span class="chip">'+c+'</span>').join('')+'</div><span class="go">+</span></div><div class="res"></div>';
      const r=d.querySelector('.res');r.appendChild(y.cats);
      d.querySelector('.yl-r').onclick=()=>{const o=r.classList.toggle('open');d.querySelector('.go').textContent=o?'–':'+';};
      yl.appendChild(d);});
  }
})();
