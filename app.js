const $=id=>document.getElementById(id);
document.addEventListener('error',e=>{
 if(e.target.tagName==='IMG'){
  if(e.target.closest('#tiles,dialog')) e.target.alt+=' · unavailable';
  else e.target.hidden=true;
 }
},true);
$('logo').src=photos['P.N. Composite Logo'];
$('mill').src=photos['Factory Interior'];
$('pdf').href=links[0];
function toggle(open){
 $('menu').setAttribute('aria-expanded',open);
 $('nav').classList.toggle('show',open);
}
document.addEventListener('click',e=>toggle(e.target===$('menu')&&!$('nav').classList.contains('show')));
const slides=['Factory Background','Textile','Garments','Embroidery'];
let slide=0;
function show(i){
 slide=(i+slides.length)%slides.length;
 const cover=$('cover');
 cover.hidden=false;
 cover.src=photos[slides[slide]];
 $('caption').textContent='0'+(slide+1)+' / 04   ·   '+(slide?slides[slide]:'Our facility');
 if(!matchMedia('(prefers-reduced-motion: reduce)').matches)cover.animate([{opacity:.25},{opacity:1}],550);
}
$('prev').onclick=()=>show(slide-1);
$('next').onclick=()=>show(slide+1);
show(0);
const items=[
 ['Chest Printing','Placement prints for chest graphics, lettering and individual motifs.'],
 ['All Over Printing','Rotary and flatbed printing for repeat patterns across fabric.'],
 ['Embroidery','Multi-head stitching for logos, lettering and textured motifs.'],
 ['Garments','Knitwear production from cutting and sewing to embroidery, ironing and packing.'],
 ['Textile','Knitting, dyeing, washing, placement printing and all over printing.'],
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
  $(id).append(b);
  return b;
 });
 buttons[0].click();
 return buttons;
}
items.slice(0,7).forEach(([name])=>$('service').add(new Option(name,name)));
const filters=tabs('tabs',['Specialist departments','Business units','All'],i=>{
 $('cards').replaceChildren();
 items.forEach(([name,desc],j)=>{
  if(i===0&&j>=3||i===1&&j<3)return;
  const card=document.createElement('article');
  card.id='unit'+j;
  card.innerHTML='<img loading="lazy" alt="" src="'+photos[name]+'"><div><small>0'+(j+1)+'</small><h3>'+name+'</h3><p>'+desc+'</p></div>';
  const box=card.lastChild;
  if(j<7){
   const b=document.createElement('button');
   b.textContent='Plan order →';
   b.onclick=()=>{$('service').value=name;location.hash='brief'};
   box.append(b);
  }
  if(j<3)box.insertAdjacentHTML('beforeend','<a href="'+links[j+1]+'">Department ↗</a>');
  $('cards').append(card);
 });
});
const directory=['PN ERP','Corporate website','Printing app','Printing website','YouTube','Google','LinkedIn','Facebook','Instagram'];
directory.forEach((name,i)=>$('directory').insertAdjacentHTML('beforeend','<a href="'+links[[4,5,6,1,7,8,9,10,11][i]]+'">'+name+' ↗</a>'));
const modal=document.querySelector('dialog'),panel=$('panel');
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
}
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
$('find').onclick=()=>{
 panel.innerHTML='<h3>Search the site</h3><input type="search" aria-label="Search" placeholder="Try dyeing, PDF or certificates"><div id="results"></div>';
 const input=panel.querySelector('input');
 input.oninput=()=>{
  const list=$('results');
  list.replaceChildren();
  const entries=[['Company profile · PDF · LEED','about'],['Buyer brief · quantity and delivery','brief'],['Contact · office hours and directions','contact'],['Resources · ERP and FAQ','resources'],...['Certifications','Memberships','Partners'].map((n,i)=>[n,'gallery',()=>galleries[i].click()]),...items.map(([name,d],i)=>[name,'unit'+i,()=>filters[2].click(),d])];
  entries.forEach(([name,id,action,extra])=>{
   if(!(name+' '+(extra||'')).toLowerCase().includes(input.value.trim().toLowerCase()))return;
   const a=document.createElement('a');
   a.href='#'+id;a.textContent=name+' →';
   a.onclick=()=>{action?.();modal.close()};
   list.append(a);
  });
  if(!list.children.length)list.textContent='No matches. Try printing or contact.';
 };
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
 $('date').min=now.toLocaleDateString('sv-SE',opt);
}
tick();setInterval(tick,15000);
const form=document.querySelector('form'),statusBox=form.querySelector('output');
form.oninput=form.onreset=()=>statusBox.textContent='';
form.onsubmit=async e=>{
 e.preventDefault();
 if(!form.elements.Details.value.trim()){statusBox.textContent='Add your specifications.';return}
 const text='P.N. Composite Ltd. | Buyer brief\n'+Array.from(new FormData(form),([k,v])=>k+': '+(v.trim()||'To confirm')).join('\n');
 if(e.submitter?.value==='copy'){
  try{await navigator.clipboard.writeText(text);statusBox.textContent='Copied to clipboard.'}
  catch{statusBox.textContent='Clipboard unavailable. Download your brief instead.'}
 }else{
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([text],{type:'text/plain'}));
  a.download='PN-buyer-brief.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
  statusBox.textContent='Download requested. No order was sent.';
 }
};
