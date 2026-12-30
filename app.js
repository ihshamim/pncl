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
const units=departments.filter(d=>!d.parent);
const lookup=id=>departments.find(d=>d.id===id);
const legacyServices={'Chest Printing':'Panel Printing','Ironing':'Iron','All Over Printing':'AOP (All Over Printing)'};
const requested=params.get('service');
const serviceName=legacyServices[requested]||requested;
const route=d=>d.id+'.html';
const briefLink=d=>d.contact?'contact.html':'brief.html?service='+encodeURIComponent(d.name);
const matches=(d,q)=>[d.name,d.tags,d.summary,d.id].join(' ').toLowerCase().includes(q.trim().toLowerCase());
const deptLink=d=>'<a href="'+route(d)+'"><span>'+d.name+'</span><span aria-hidden="true">↗</span></a>';
if($('service')){
 const service=$('service');
 units.forEach(u=>{
  if(u.contact)return;
  const group=document.createElement('optgroup');
  group.label='Unit '+u.number+' · '+u.name;
  [u,...u.children.map(lookup)].forEach(d=>group.append(new Option(d.name,d.name)));
  service.append(group);
 });
 const initial=departments.find(d=>!d.contact&&d.name===serviceName);
 if(initial)service.value=initial.name;
 const hint=()=>{
  const d=departments.find(d=>d.name===service.value);
  $('hint').textContent=d.needs.join(' · ');
  document.querySelector('textarea').placeholder='Add specifications for '+d.name;
 };
 service.onchange=hint;service.form.addEventListener('reset',()=>setTimeout(hint));hint();
}
const titleLink=d=>'<a class="numbered" href="'+route(d)+'"><span class="num">'+d.number+'</span><span>'+d.name+'</span><span aria-hidden="true">↗</span></a>';
if($('deptList')){
 const query=$('deptQuery'),list=$('deptList');
 let active=0;
 function render(){
  list.replaceChildren();
  const term=query.value.trim();
  units.forEach(u=>{
   if(active&&u!==units[active-1])return;
   const kids=u.children.map(lookup);
   const visible=matches(u,term)?kids:kids.filter(d=>matches(d,term));
   if(!matches(u,term)&&!visible.length)return;
   const card=document.createElement('div');
   card.className='unitCard u'+u.number;
   card.style.setProperty('--delay',list.childElementCount*45+'ms');
   card.innerHTML='<a class="unitCover" href="'+route(u)+'"><img loading="lazy" alt="" src="'+photos[u.photo||u.name]+'"><span class="tag">Unit '+u.number+'</span><span class="go" aria-hidden="true">↗</span><h2>'+u.name+'</h2></a><p>'+u.summary+'</p>'+
    (visible.length?'<div class="children">'+visible.map(titleLink).join('')+'</div>':'');
   list.append(card);
  });
  if(!list.children.length){
   list.innerHTML='<p>No matching units. <button id="clearDept">Clear filters</button></p>';
   $('clearDept').onclick=()=>{query.value='';$('tabs').firstChild.click();query.focus()};
  }
 }
 tabs('tabs',['All units',...units.map(u=>u.name)],i=>{active=i;render()});
 query.oninput=()=>{if(active)$('tabs').firstChild.click();else render()};
 query.onkeydown=e=>{
  if(e.key!=='Enter')return;
  const term=query.value.trim().toLowerCase();
  const exact=departments.find(d=>d.name.toLowerCase()===term||d.id===term);
  const link=exact&&list.querySelector('a[href="'+route(exact)+'"]');
  (link||list.querySelector('.children a')||list.querySelector('a'))?.click();
 };
 const old=location.hash.match(/^#unit([0-8])$/);
 if(old)location.replace(['panel-printing','all-over-printing','embroidery','garments','textile','accessories','logistics','retail','design-unit'][+old[1]]+'.html');
}
const unit=lookup(page);
if(unit){
 const parent=unit.parent?lookup(unit.parent):unit;
 const home=unit.parent?route(parent):'capabilities.html';
 const label='Unit '+parent.number+(unit.parent?' · '+parent.name:'');
 const children=parent.children.map(lookup);
 const related=children.length?children.filter(d=>d!==unit):units.filter(d=>d!==unit);
 const photo='<div class="unitPhoto"><img alt="" src="'+photos[unit.photo||unit.name]+'"><span class="tag">'+label+'</span></div>';
 const intro='<a class="crumb" href="'+home+'">← '+(unit.parent?parent.name:'All units')+'</a><h1>'+unit.name+'</h1><p>'+unit.summary+'</p>';
 const metric=unit.metric?'<div class="metric">'+unit.metric+'</div>':'';
 const info=unit.children?.length?'<div class="children">'+children.map(titleLink).join('')+'</div>':'<h2>What to include</h2><ul>'+unit.needs.map(n=>'<li>'+n+'</li>').join('')+'</ul>';
 const actions=(page==='panel-printing'?'<div class="panelJump"><a href="#tools">Quick links ↓</a><a href="#team">Team ↓</a></div>':'')+'<div class="row"><a class="cta" href="'+briefLink(unit)+'">'+(unit.contact?'Contact us':'Prepare a brief')+' →</a>'+(unit.external?'<a href="'+links[unit.external]+'">Department site ↗</a>':'<a href="mailto:info@pncomposite.com">Email us ↗</a>')+'</div>';
 $('deptMain').innerHTML=photo+'<div class="unitInfo">'+intro+metric+info+actions+'</div>';
 $('relTitle').textContent=unit.parent?'More in '+parent.name:'Other units';
 $('related').innerHTML=(unit.parent?related:units.filter(d=>d!==unit)).map(deptLink).join('');
 const jump=$('jump');
 units.forEach(u=>{
  const group=document.createElement('optgroup');
  group.label='Unit '+u.number;
  [u,...u.children.map(lookup)].forEach(d=>group.append(new Option(d.name,route(d),false,d===unit)));
  jump.append(group);
 });
 jump.onchange=()=>location.assign(jump.value);
}
const directory=['PN ERP','Corporate website','Printing app','Printing website','YouTube','Google','LinkedIn','Facebook','Instagram'];
if($('directory'))directory.forEach((name,i)=>$('directory').insertAdjacentHTML('beforeend','<a href="'+links[[4,5,6,1,7,8,9,10,11][i]]+'">'+name+' ↗</a>'));
$('close').onclick=()=>modal.close();
modal.onclick=e=>{
 const r=modal.getBoundingClientRect();
 if(e.target===modal&&(e.clientX<r.left||e.clientY<r.top||e.clientX>r.right||e.clientY>r.bottom))modal.close();
};
const groups=['Cert','Member','Logo'],labels=['Certification','Membership','Partner'];
let group=0,keys=[],current=0;
function view(index){
 const reverse=document.activeElement?.id==='back';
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
 else $(reverse?'back':'forward').focus({preventScroll:true});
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
 panel.innerHTML='<h3>Search the site</h3><input type="search" aria-label="Search" placeholder="Try Panel Printing, AOP or Design"><div id="results"></div>';
 const input=panel.querySelector('input');
 input.oninput=()=>{
  const list=$('results');
  list.replaceChildren();
  const entries=[['Panel Printing Team','work','panel-printing.html#team'],['Panel Printing quick links · PN ERP · D-Production · M-Production · D-Flim Bill','work','panel-printing.html#tools'],['Company video · film','about','company.html#pdf'],...departments.map(d=>[d.name,'work',route(d),d.tags||'']),['People · Careers · CV · HR · Jobs · Training','people','people.html'],['Environment · Climate · Emissions · Water · Safety','environment','environment.html'],['Daily production capacity','work','capabilities.html#capacity'],['Company history','about'],['Email · phone · factory address','contact'],...directory.map(n=>[n,'resources']),['Buyer questions · samples · minimums','resources'],['Units & departments','work'],['Company profile · PDF','about'],['Buyer brief · quantity and delivery','brief'],['Contact · office hours and directions','contact'],['Resources · ERP and FAQ','resources'],...['Certifications','Memberships','Partners'].map((n,i)=>[n,'gallery','credentials.html?group='+i]),];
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
 tabs('switcher',['Garments','Textile'],index=>{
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

if($('filterPeople')){
 const people=Array.from(document.querySelectorAll('.staff>div'));
 $('filterPeople').oninput=e=>{
  const query=e.target.value.trim().toLowerCase();
  let count=0;
  for(const person of people){
   person.hidden=!Array.from(person.lastElementChild.children,n=>n.textContent).join(' ').toLowerCase().includes(query);
   if(!person.hidden)count++;
  }
  $('count').textContent=count?count+' of '+people.length+' team members':'No matches. Try a different name or role.';
 };
}
document.querySelectorAll('.badge img').forEach(img=>{
 const failed=()=>img.hidden=true;
 img.addEventListener('error',failed);
 if(img.complete&&!img.naturalWidth)failed();
});
