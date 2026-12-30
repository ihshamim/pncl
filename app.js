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
const items=[
 ['Chest Printing','Placement prints for chest graphics, lettering and individual motifs.'],
 ['All Over Printing','Rotary and flatbed printing for repeat patterns across fabric.'],
 ['Embroidery','39 embroidery heads handle lettering, logos and textured motifs.'],
 ['Garments','CAD layout and automated spreading prepare fabric for cutting, sewing, pressing and packing.'],
 ['Textile','Knitting, dyeing and finishing, with screen, digital and sublimation printing.'],
 ['Accessories','Trims, buttons and packaging for finished garments.'],
 ['Logistics','Shipment planning and international delivery.'],
 ['Retail','Fashion retail for local and international customers.'],
 ['Innovation','Future projects in renewable energy, circular fashion and automation.']
];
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
if($('service'))items.slice(0,7).forEach(([name])=>$('service').add(new Option(name,name)));
if($('service')&&items.slice(0,7).some(([s])=>s===params.get('service')))$('service').value=params.get('service');
function orderLink(j){return 'brief.html?service='+encodeURIComponent(items[j][0])}
function detail(j){
 const [name,desc]=items[j];
 const advice=['Print position, artwork dimensions and number of colours','Repeat dimensions, fabric width and pattern colours','Thread colours, motif dimensions and placement','Size breakdown, fabric weight and measurements','Fibre composition, knit structure and dye shade','Trim sizes, materials and packaging quantities','Destination, carton count and preferred shipping window','Market, product range and expected launch date','Research area and proposed collaboration'];
 panel.innerHTML='<img class="detail" alt="" src="'+photos[name]+'"><h3>'+name+'</h3><p>'+desc+'</p><b>What to include in your enquiry</b><p>'+advice[j]+'.</p><a class="cta" href="'+(j<7?orderLink(j):'contact.html')+'">'+(j<7?'Prepare brief':'Contact us')+' →</a>';
 modal.showModal();
}
if($('cards')){
const filters=tabs('tabs',['Specialist departments','Business units','All'],i=>{
 $('cards').replaceChildren();
 items.forEach(([name,desc],j)=>{
  if(i===0&&j>=3||i===1&&j<3)return;
  const card=document.createElement('article');
  card.id='unit'+j;
  card.innerHTML='<img loading="lazy" alt="" src="'+photos[name]+'"><div><small>0'+(j+1)+'</small><h3>'+name+'</h3><p>'+desc+'</p></div>';
  const box=card.lastChild;
  const more=document.createElement('button');
  more.textContent='View details +';
  more.onclick=()=>detail(j);
  box.append(more);
  if(j<7){
   const b=document.createElement('button');
   b.textContent='Plan order →';
   b.onclick=()=>{location.href=orderLink(j)};
   box.append(b);
  }
  if(j<3)box.insertAdjacentHTML('beforeend','<a href="'+links[j+1]+'">Department ↗</a>');
  $('cards').append(card);
 });
});
if(page==='capabilities'){
 filters[2].click();
 const target=$(location.hash.slice(1));
 if(target?.matches('article'))requestAnimationFrame(()=>target.scrollIntoView());
}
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
  const entries=[['People · Careers · CV · HR · Jobs · Training','people','people.html'],['Environment · Climate · Emissions · Water · Safety','environment','environment.html'],['Production capacity · Cutting · Sewing · Washing · Dyeing','work','capabilities.html#capacity'],['Vision & values · history','about'],['Email · phone · factory address','contact'],...directory.map(n=>[n,'resources']),['Buyer questions · samples · minimums','resources'],['Production departments','work'],['Company profile · PDF','about'],['Buyer brief · quantity and delivery','brief'],['Contact · office hours and directions','contact'],['Resources · ERP and FAQ','resources'],...['Certifications','Memberships','Partners'].map((n,i)=>[n,'gallery','credentials.html?group='+i]),...items.map(([name,d],i)=>[name,'unit'+i,'capabilities.html#unit'+i,d])];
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
