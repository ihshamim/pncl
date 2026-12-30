const page=document.body.dataset.page;
const urls={about:'company',work:'capabilities',gallery:'credentials',brief:'brief',resources:'resources',contact:'contact'};
function legacy(){
 const key=location.hash.slice(1);
 if(page==='index'&&Object.hasOwn(urls,key))location.replace(urls[key]+'.html');
}
legacy();
addEventListener('hashchange',legacy);
const $=id=>document.getElementById(id);
document.addEventListener('error',e=>{
 if(e.target.tagName==='IMG'){
  if(e.target.closest('#tiles,dialog')) e.target.alt+=' · unavailable';
  else e.target.hidden=true;
 }
},true);
$('logo').src=photos['P.N. Composite Logo'];
document.querySelectorAll('[data-photo]').forEach(i=>i.src=photos[i.dataset.photo]);
if($('mill'))$('mill').src=photos['Factory Interior'];
if($('pdf'))$('pdf').href=links[0];
function toggle(open){
 $('menu').setAttribute('aria-expanded',open);
 $('nav').classList.toggle('show',open);
}
document.addEventListener('click',e=>toggle(e.target===$('menu')&&!$('nav').classList.contains('show')));
if($('cover')){
const slides=['Factory Background','Textile','Garments','Embroidery'];
let slide=0;
function show(i){
 slide=(i+slides.length)%slides.length;
 const cover=$('cover');
 cover.hidden=false;
 document.querySelector('.meter').style.setProperty('--progress',(slide+1)*25+'%');
 cover.src=photos[slides[slide]];
 $('caption').textContent='0'+(slide+1)+' / 04   ·   '+(slide?slides[slide]:'Our facility');
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)cover.animate([{opacity:.25},{opacity:1}],550);
}
$('prev').onclick=()=>show(slide-1);
$('next').onclick=()=>show(slide+1);
show(0);
}
const modal=document.querySelector('dialog'),panel=$('panel');
modal.addEventListener('close',()=>panel.replaceChildren());
function tabs(id,names,render){
 const buttons=names.map((name,i)=>{
  const b=document.createElement('button');
  b.textContent=name;
  b.onclick=()=>{
   buttons.forEach(a=>a.setAttribute('aria-pressed',a===b));
   render(i);
  };
  $(id)?.append(b);
  return b;
 });
 buttons[0].click();
 return buttons;
}
const params=new URLSearchParams(location.search);
const route=d=>d.id+'.html';
const briefLink=d=>d.contact?'contact.html':'brief.html?service='+encodeURIComponent(d.name);
const matches=(d,q)=>[d.name,d.tags,d.summary,d.group].join(' ').toLowerCase().includes(q.trim().toLowerCase());
const deptLink=d=>'<a href="'+route(d)+'"><span>'+d.name+'</span><span aria-hidden="true">↗</span></a>';
if($('service')){
 const service=$('service');
 departments.filter(d=>!d.contact).forEach(d=>service.add(new Option(d.name,d.name)));
 const initial=departments.find(d=>!d.contact&&d.name===params.get('service'));
 if(initial)service.value=initial.name;
 const hint=()=>{
  const d=departments.find(d=>d.name===service.value);
  $('hint').textContent=d.needs.join(' · ');
  document.querySelector('textarea').placeholder='Add specifications for '+d.name;
 };
 service.onchange=hint;service.form.addEventListener('reset',()=>setTimeout(hint));hint();
}
if($('deptList')){
 const groups=['Garment','Fabric','Decoration','Support'];
 const labels=['Garments','Textiles','Print & embroidery','Other units'];
 const query=$('deptQuery'),list=$('deptList');
 let active='All';
 function render(){
  list.replaceChildren();
  groups.forEach((group,i)=>{
   const found=departments.filter(d=>(active==='All'||group===active)&&d.group===group&&matches(d,query.value));
   if(!found.length)return;
   const box=document.createElement('div');
   box.innerHTML='<h2>'+labels[i]+'</h2>'+found.map(deptLink).join('');
   list.append(box);
  });
  if(!list.children.length)list.innerHTML='<p>No matches. Try another search or <button id="clearDept">reset filters</button>.</p>';
  if($('clearDept'))$('clearDept').onclick=()=>{query.value='';$('tabs').firstChild.click();query.focus()};
 }
 tabs('tabs',['All',...labels],i=>{active=i?groups[i-1]:'All';render()});
 query.oninput=render;
 query.onkeydown=e=>{if(e.key==='Enter')list.querySelector('a')?.click()};
 const old=location.hash.match(/^#unit([0-8])$/);
 if(old)location.replace(route(departments[+old[1]]));
}
const unit=departments.find(d=>d.id===page);
if(unit){
 const related=unit.children?unit.children.map(id=>departments.find(d=>d.id===id)):departments.filter(d=>d!==unit&&d.group===unit.group);
 $('deptMain').innerHTML='<div class="unitPhoto"><img alt="" src="'+photos[unit.photo||unit.name]+'"></div><div class="unitInfo"><a class="crumb" href="capabilities.html">← All departments</a><h1>'+unit.name+'</h1><p>'+unit.summary+'</p>'+
 (unit.metric?'<div class="metric">'+unit.metric+'</div>':'')+
 '<h2>What to include</h2><ul>'+unit.needs.map(n=>'<li>'+n+'</li>').join('')+'</ul><div class="row"><a class="cta" href="'+briefLink(unit)+'">'+(unit.contact?'Contact us':'Prepare a brief')+' →</a>'+
 (unit.external?'<a href="'+links[unit.external]+'">Department site ↗</a>':'<a href="mailto:info@pncomposite.com">Email us ↗</a>')+'</div></div>';
 $('related').innerHTML=related.map(deptLink).join('');
 const jump=$('jump');
 departments.forEach(d=>jump.add(new Option(d.name,route(d),false,d===unit)));
 jump.onchange=()=>location.assign(jump.value);
}
const directory=['PN ERP','Corporate website','Printing app','Printing website','YouTube','Google','LinkedIn','Facebook','Instagram'];
if($('directory'))directory.forEach((name,i)=>$('directory').insertAdjacentHTML('beforeend','<a href="'+links[[4,5,6,1,7,8,9,10,11][i]]+'">'+name+' ↗</a>'));
$('close').onclick=()=>modal.close();
modal.onclick=e=>{if(e.target===modal)modal.close()};
const groups=['Cert','Member','Logo'],labels=['Certification','Membership','Partner'];
let group=0,keys=[],current=0;
function view(index){
 current=(index+keys.length)%keys.length;
 const src=photos[keys[current]],name=labels[group]+' '+(current+1)+' / '+keys.length;
 panel.innerHTML='<h3>'+name+'</h3><img alt="'+name+'" src="'+src+'"><div class="row"><button id="back">← Previous</button><button id="forward">Next →</button><a target="_blank" rel="noopener" href="'+src+'">Full size ↗</a><button id="share">Share</button></div><output role="status"></output>';
 $('back').onclick=()=>view(current-1);
 $('forward').onclick=()=>view(current+1);
 $('share').onclick=async()=>{
  try{
   if(navigator.share)await navigator.share({title:name,url:src});
   else{await navigator.clipboard.writeText(src);panel.lastChild.textContent='Link copied'}
  }catch(e){if(e.name!=='AbortError')panel.lastChild.textContent='Use Full size to copy the image URL.'}
 };
 if(!modal.open)modal.showModal();
 else $('forward').focus({preventScroll:true});
}
if($('tiles')){
const galleries=tabs('groups',['Certifications','Memberships','Partners'],i=>{
 group=i;
 keys=Object.keys(photos).filter(k=>k.startsWith(groups[i]+' '));
 $('tiles').replaceChildren();
 keys.forEach((key,j)=>{
  const b=document.createElement('button');
  b.innerHTML='<img alt="'+labels[i]+' '+(j+1)+'" loading="lazy" src="'+photos[key]+'">';
  b.onclick=()=>view(j);
  $('tiles').append(b);
 });
});
if(['1','2'].includes(params.get('group')))galleries[Number(params.get('group'))].click();
}
$('find').onclick=()=>{
 panel.innerHTML='<h3>Search the site</h3><input type="search" aria-label="Search" placeholder="Try dyeing, PDF or certificates"><div id="results"></div>';
 const input=panel.querySelector('input');
 input.oninput=()=>{
  const list=$('results');
  list.replaceChildren();
  const entries=[...departments.map(d=>[d.name,'work',route(d),d.tags||'']),['People · Careers · CV · HR · Jobs · Training','people','people.html'],['Environment · Climate · Emissions · Water · Safety','environment','environment.html'],['Daily production capacity','work','capabilities.html#capacity'],['Company history','about'],['Email · phone · factory address','contact'],...directory.map(n=>[n,'resources']),['Buyer questions · samples · minimums','resources'],['Department directory','work'],['Company profile · PDF','about'],['Buyer brief · quantity and delivery','brief'],['Contact · office hours and directions','contact'],['Resources · ERP and FAQ','resources'],...['Certifications','Memberships','Partners'].map((n,i)=>[n,'gallery','credentials.html?group='+i]),];
  const term=input.value.trim().toLowerCase();
  if(term)entries.sort((a,b)=>Number(b[0].toLowerCase().startsWith(term))-Number(a[0].toLowerCase().startsWith(term)));
  entries.forEach(([name,id,action,extra])=>{
   if(!(name+' '+(extra||'')).toLowerCase().includes(input.value.trim().toLowerCase()))return;
   const a=document.createElement('a');
   a.href=action||urls[id]+'.html';a.textContent=name+' →';
   a.onclick=()=>{modal.close()};
   list.append(a);
  });
  if(!list.children.length)list.textContent='No matches. Try printing or contact.';
 };
 input.onkeydown=e=>{if(e.key==='Enter')$('results').querySelector('a')?.click()};
 input.oninput();modal.showModal();input.focus();
};
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')toggle(false);
 if(modal.open&&$('back')){
  if(e.key==='ArrowRight')view(current+1);
  if(e.key==='ArrowLeft')view(current-1);
 }
 if(e.key==='/'&&!modal.open&&!e.target.matches('input,textarea,select')){e.preventDefault();$('find').click()}
});
function tick(){
 const now=new Date(),opt={timeZone:'Asia/Dhaka'};
 const time=now.toLocaleTimeString('en-GB',{...opt,hour:'2-digit',minute:'2-digit'});
 const open=now.toLocaleDateString('en-US',{...opt,weekday:'short'})!=='Fri'&&time>='08:30'&&time<'18:30';
 $('clock').textContent='Dhaka · '+time+' · '+(open?'Office hours':'Outside office hours');
 if($('date'))$('date').min=now.toLocaleDateString('sv-SE',opt);
}
tick();setInterval(tick,15000);
if($('service')){
const form=document.querySelector('form'),statusBox=form.querySelector('output');
form.oninput=form.onreset=()=>statusBox.textContent='';
form.onsubmit=async e=>{
 e.preventDefault();
 if(!form.elements.Details.value.trim()){statusBox.textContent='Add your specifications.';return}
 const text='P.N. Composite Ltd. | Buyer brief\n'+Array.from(new FormData(form),([k,v])=>k+': '+(v.trim()||'To confirm')).join('\n');
 if(e.submitter?.value==='review'){
  panel.innerHTML='<h3>Review your brief</h3><pre></pre><div class="row"><button id="edit">Edit details</button><button id="save">Download ↓</button></div>';
  panel.querySelector('pre').textContent=text;
  $('edit').onclick=()=>modal.close();
  $('save').onclick=()=>{modal.close();form.requestSubmit(form.querySelector('.cta'))};
  modal.showModal();
 }else if(e.submitter?.value==='copy'){
  try{await navigator.clipboard.writeText(text);statusBox.textContent='Copied to clipboard.'}
  catch{statusBox.textContent='Clipboard unavailable. Download your brief instead.'}
 }else{
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([text],{type:'text/plain'}));
  a.download='PN-buyer-brief.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
  statusBox.textContent='Download requested. No order was sent.';
 }
};

}

if($('switcher')){
 const production=[
  [['90,000','Cut panels','approx.'],['60,000','Basic garments','sewing'],['40,000','Casual garments','sewing'],['20,000','Fashion garments','sewing'],['100,000','Garments pressed','up to'],['1M','Embroidery stitches','39 heads']],
  [['40','Knit fabric','tons'],['40','Dyeing','tons'],['10–15k','Garments washed','pieces'],['30','Stenter finishing','tons']]
 ];
 tabs('switcher',['Garments','Textiles'],index=>{
  $('figures').innerHTML=production[index].map(([v,label,unit])=>'<div><span>'+label+'</span><strong>'+v+'</strong><span>'+unit+'</span></div>').join('');
 });
}
if(!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window){
 const reveal=new IntersectionObserver(records=>records.forEach(({isIntersecting,target})=>{
  if(!isIntersecting)return;
  target.animate([{opacity:.35,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:480,easing:'ease-out'});
  reveal.unobserve(target);
 }));
 document.querySelectorAll('.columns>*,.stats>div,.ring,.flow>div').forEach(el=>reveal.observe(el));
}
