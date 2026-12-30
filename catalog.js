'use strict';
// International index, loaded on demand. Linked data does not assign guilt to an individual.
const international=(()=>{
 const box=document.getElementById('global-index');
 const byId=id=>document.getElementById(id);
 const fmt=n=>n.toLocaleString('vi-VN');
 let catalog,loading,indexed=[],total=0,limit=30,debounce;
 const wiki=(lang,title)=>'https://'+lang+'.wikipedia.org/wiki/'+encodeURIComponent(title.replaceAll(' ','_'));
 const url=x=>'https://www.wikidata.org/wiki/'+x.id;
 const link=(href,label)=>'<a class="index-source" target="_blank" rel="noopener noreferrer" href="'+esc(href)+'">'+esc(label)+' ↗</a>';
 const filterOptions=(obj,include)=>Object.entries(obj).filter(([k])=>include.has(k)).sort((a,b)=>a[1].localeCompare(b[1],'vi')).map(([k,v])=>'<option value="'+esc(k)+'">'+esc(v)+'</option>').join('');
 function filtered(){const terms=normalize(byId('ix-search').value).trim().split(/\s+/).filter(Boolean);const c=byId('ix-place').value;const t=byId('ix-topic').value;const year=byId('ix-year').value;const vi=byId('ix-vi').checked;const oldest=byId('ix-sort').value==='old';const rows=indexed.filter(r=>(!c||r.places.includes(c))&&(!t||r.types.some(k=>catalog.topics[k]===catalog.topics[t]))&&(!year||String(r.year).startsWith(year))&&(!vi||r.vi)&&terms.every(q=>r.search.includes(q)));return oldest?rows.reverse():rows;}
 function card(r){const sources=[r.vi?link(wiki('vi',r.vi),'Bài tiếng Việt'):'',r.en?link(wiki('en',r.en),'Bài tiếng Anh'):'',link(url(r),'Wikidata')];if(r.dossier)sources.unshift('<a class="index-source dossier-match" href="#ho-so/'+esc(r.dossier)+'">Xem hồ sơ →</a>');const subtitle=r.en&&r.vi&&r.en!==r.vi?'<small lang="en">'+esc(r.en)+'</small>':'';return '<article class="index-row"><div class="index-year">'+r.year+'</div><div class="index-name"><h3>'+esc(r.title)+'</h3>'+subtitle+'<p>'+esc(r.location)+' · '+esc(r.type)+'</p></div><div class="index-links">'+sources.join('')+'</div></article>';}
 function render(reset=true){if(!catalog)return;if(reset)limit=30;const rows=filtered();total=rows.length;byId('ix-total').textContent=fmt(total)+' kết quả trong '+fmt(indexed.length)+' mục';byId('ix-list').innerHTML=rows.length?rows.slice(0,limit).map(card).join(''):'<div class="empty-state"><strong>Không tìm thấy sự kiện.</strong>Thử thay từ khóa hoặc bỏ bớt bộ lọc.</div>';byId('ix-more').hidden=total<=limit;byId('ix-count').textContent=total?'Đã hiện '+fmt(Math.min(limit,total))+' / '+fmt(total):'';}
 function clear(){for(const k of ['ix-search','ix-place','ix-topic','ix-year'])byId(k).value='';byId('ix-vi').checked=false;byId('ix-sort').value='new';render();}
 async function load(){if(catalog)return;if(!loading)loading=fetch('data/catalog.json').then(r=>{if(!r.ok)throw Error(r.status);return r.json();}).then(d=>{
 catalog=d;const places=new Set(),topics=new Set(),names=new Set();indexed=d.rows.map(r=>{r.places.forEach(k=>places.add(k));r.types.forEach(k=>{if(!names.has(d.topics[k])){names.add(d.topics[k]);topics.add(k);}});const location=r.places.map(k=>d.locations[k]).join(' / ');const type=[...new Set(r.types.map(k=>d.topics[k]))].join(' · ');return {...r,location,type,search:normalize([r.id,r.title,r.year,r.en,r.vi,r.labelVi,location,type].filter(Boolean).join(' '))};});
 byId('ix-place').innerHTML='<option value="">Mọi địa danh</option>'+filterOptions(d.locations,places);byId('ix-topic').innerHTML='<option value="">Mọi loại sự kiện</option>'+filterOptions(d.topics,topics);
 byId('ix-date').textContent='Wikidata · '+dateLabel(d.date);byId('ix-form').disabled=false;byId('ix-retry').hidden=true;render();
 }).catch(()=>{loading=null;catalog=null;byId('ix-total').textContent='Không tải được chỉ mục. Kiểm tra kết nối rồi thử lại.';byId('ix-retry').hidden=false;});return loading;}
 async function open(term,place){box.hidden=false;document.querySelector('#thu-vien').hidden=true;document.querySelector('.manifesto').hidden=true;document.querySelector('.hero').hidden=true;window.scrollTo(0,0);document.querySelectorAll('[data-nav]').forEach(n=>n.classList.toggle('active',n.dataset.nav==='global'));await load();if(catalog&&typeof term==='string'){clear();byId('ix-search').value=term;if(place)byId('ix-place').value=place;render();}}
 function close(){box.hidden=true;document.querySelector('#thu-vien').hidden=false;document.querySelector('.manifesto').hidden=false;document.querySelector('.hero').hidden=false;}
 for(const id of ['ix-search','ix-year'])byId(id).addEventListener('input',()=>{clearTimeout(debounce);debounce=setTimeout(render,130);});
 for(const id of ['ix-place','ix-topic','ix-vi','ix-sort'])byId(id).addEventListener('change',()=>render());
 byId('ix-reset').onclick=clear;byId('ix-retry').onclick=()=>load();byId('ix-more').onclick=()=>{limit+=30;render(false);};byId('ix-vn').onclick=()=>{clear();byId('ix-place').value='Q881';render();};
 return {open,close,active:()=>!box.hidden};
})();
