'use strict';
const $ = s => document.querySelector(s);
const $$ = s => Array.from(document.querySelectorAll(s));
const icon = name => '<svg aria-hidden="true"><use href="#'+name+'"/></svg>';
const button = (name, content, callback) => {
  const el = document.createElement('button');
  el.type='button'; el.className=name; el.innerHTML=content;
  el.addEventListener('click', callback); return el;
};
function external(label,url,style=''){
  const a=document.createElement('a');
  a.href=url; a.target='_blank'; a.rel='noopener'; a.className=style; a.textContent=label;
  return a;
}
function tag(el,cls,txt){
  const n=document.createElement(el);n.className=cls;
  if(txt!==undefined)n.textContent=txt;return n;
}
const menu=$('#menu-btn'), nav=$('#main-nav');
function setOpen(on){
  nav.classList.toggle('open',on);menu.setAttribute('aria-expanded',String(on));
  menu.setAttribute('aria-label',on?'Close navigation':'Open navigation');
  menu.querySelector('use').setAttribute('href',on?'#x':'#menu');
}
menu.addEventListener('click',e=>{
  const open=!nav.classList.contains('open');
  setOpen(open);
  if(open&&e.detail===0)navLinks[0].focus();
});
document.addEventListener('click',e=>{
  if(nav.classList.contains('open')&&!e.composedPath().includes(menu))setOpen(false);
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&nav.classList.contains('open')){setOpen(false);menu.focus()}
});
document.addEventListener('focusin',e=>{
  if(nav.classList.contains('open')&&!e.target.closest('.site-header'))setOpen(false);
});
const mq=window.matchMedia('(max-width:810px)');
mq.addEventListener('change',()=>setOpen(false));
const theme=$('#theme');
function themeState(){
  const dark=document.documentElement.dataset.theme==='dark';
  const label=dark?'Switch to light mode':'Switch to dark mode';
  theme.setAttribute('aria-label',label);theme.title=label;
  $('meta[name=theme-color]').content=dark?'#101e1e':'#fdfefc';
}
themeState();
theme.addEventListener('click',()=>{
  const root=document.documentElement;
  root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';
  try{localStorage.setItem('rf-theme',root.dataset.theme)}catch(e){}
  themeState();
});
const navLinks=$$('#main-nav a'), sections=navLinks.map(a=>$(a.hash));
let previous='',busy=false;
function markNav(){
  busy=false;let i=0;
  sections.forEach((sec,j)=>{if(sec.getBoundingClientRect().top<Math.min(250,innerHeight*.32))i=j});
  if((window.scrollY + innerHeight)>=document.documentElement.scrollHeight-3)i=sections.length-1;
  if(previous===sections[i].id)return;
  previous=sections[i].id;
  navLinks.forEach((a,j)=>j===i?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
}
function scheduleNav(){if(!busy){requestAnimationFrame(markNav);busy=true}}
window.addEventListener('scroll',scheduleNav,{passive:true});window.addEventListener('resize',scheduleNav);markNav();

// Citations and image credits share a single native dialog.
const dialog=$('#detail'),body=$('#detail-body');
function panel(kicker,title){
  body.replaceChildren(tag('p','eyebrow',kicker));
  const h=tag('h2','',title);h.id='detail-title';body.append(h);
  if(!dialog.open)dialog.showModal();
  dialog.scrollTop=0;
  $('#close').focus({preventScroll:true});
}
$('#close').onclick=()=>dialog.close();
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
function paperUrl(p){return p.link||'https://doi.org/'+p.doi}
$('#credits').onclick=()=>{
  panel('Image credits','About the illustrations');
  body.append(tag('p','','The lungs, leaf, robotic arm, and farmland are AI-generated illustrations. They represent research topics and are separate from the data used in the studies.'),tag('p','','The vein map illustrates local contrast in the leaf image. It is independent of the AdaptNet model. For the original datasets, methods, and results, see each linked publication.'));
};
function bibtex(p){
  const fields={title:'{'+p.title+'}',author:p.authors.split(';').join(' and ')};
  if(p.type==='preprint')Object.assign(fields,{eprint:p.arxiv,archivePrefix:'arXiv'});
  else fields[p.type==='article'?'journal':p.type==='misc'?'howpublished':'booktitle']=p.book;
  fields.year=p.year;
  if(p.vol)fields.volume=p.vol;
  if(p.issue)fields.number=p.issue;
  if(p.pages)fields.pages=p.pages;
  if(p.doi)fields.doi=p.doi;
  else fields.url=p.link.split('#')[0];
  const type=p.type==='preprint'?'misc':p.type||'inproceedings';
  return '@'+type+'{'+p.key+',\n'+Object.entries(fields).map(([k,v])=>'  '+k+' = {'+v+'}').join(',\n')+'\n}';
}
async function copyText(text){
  try{await navigator.clipboard.writeText(text);return true}catch(e){
    const holder=tag('textarea','sr-only');holder.value=text;
    (dialog.open?body:document.body).append(holder);holder.select();
    let done=false;try{done=document.execCommand('copy')}catch(e){}holder.remove();return done;
  }
}
function cite(p){
  panel(p.venue+'  /  '+p.year,'BibTeX citation');
  const text=bibtex(p),code=tag('pre','',text);code.tabIndex=0;
  const row=tag('div','modal-actions');
  const btn=button('primary',icon('copy')+'Copy BibTeX',async()=>{
    const copied=await copyText(text);
    if(!copied){const range=new Range();range.selectNodeContents(code);getSelection().removeAllRanges();getSelection().addRange(range)}
    btn.textContent=copied?'Copied':'Select and copy';
    setTimeout(()=>{btn.innerHTML=icon('copy')+'Copy BibTeX'},2000);
  });
  btn.setAttribute('aria-live','polite');row.append(btn);
  row.append(external('View publication',paperUrl(p),'secondary'));
  body.append(code,row);
}
let timer;
$('#copy-email').onclick=async()=>{
  const ok=await copyText($('.mail-row a').textContent);
  $('#notice').textContent=ok?'Email address copied':'Select the address to copy it';
  clearTimeout(timer);timer=setTimeout(()=>$('#notice').textContent='',2600);
};
const list=$('#papers'),more=$('#more'),query=$('#query'),topics=$$('[data-topic]');
let topic='all',expand=false;
const pageSize=5;
function paperRow(p){
  const row=tag('article','paper');row.id='pub-'+p.id;
  const content=tag('div','paper-body'),title=tag('h3','');
  title.append(external(p.title,paperUrl(p)));
  const authors=tag('p','authors');
  p.authors.split(';').forEach((a,i)=>{
    if(i)authors.append(', ');
    if(a.startsWith('Ramy '))authors.append(tag('strong','',a));else authors.append(a);
  });
  content.append(title,authors,tag('p','venue',p.venue));
  const actions=tag('div','pub-actions');
  const read=external(p.linkLabel||'Paper',paperUrl(p));read.insertAdjacentHTML('afterbegin',icon('doc'));
  read.setAttribute('aria-label','Open '+p.title);
  const citation=button('',icon('copy')+'Cite',()=>cite(p));citation.setAttribute('aria-label','Cite '+p.title);
  actions.append(read,citation);
  row.append(tag('span','year',p.year),content,actions);return row;
}
function render(){
  const words=query.value.trim().toLowerCase().split(/\s+/);
  const results=papers.filter(p=>{
    if(topic!=='all'&&!p.topics.includes(topic))return false;
    const haystack=[p.id,p.authors,p.title,p.venue,p.year,p.doi,p.book,p.heading,p.area,...p.topics,p.id==='haptic'?'drug delivery microrobotics':'',p.topics.includes('ml')?'machine learning':''].join(' ').toLowerCase().replace(/[-–]/g,' ');
    return words.every(w=>haystack.includes(w.replace(/[-–]/g,' ')));
  });
  const subset=expand?results:results.slice(0,pageSize);
  list.replaceChildren(...subset.map(paperRow));
  if(!results.length){
    const empty=tag('p','empty','No publications match these filters. ');
    empty.append(button('','Clear filters',()=>{query.value='';setTopic('all');query.focus()}));list.append(empty);
  }
  $('#counts').textContent='Showing '+subset.length+' of '+results.length+' publications';
  more.hidden=results.length<=pageSize;
  more.textContent=expand?'Show fewer publications':'Show all '+results.length+' publications';
  more.setAttribute('aria-expanded',String(expand));more.setAttribute('aria-controls','papers');
  scheduleNav();
}
function setTopic(value){
  topic=value;expand=false;
  topics.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.topic===topic)));
  render();
}
topics.forEach(t=>t.onclick=()=>setTopic(t.dataset.topic));
query.oninput=()=>{expand=false;render()};
more.onclick=()=>{
  expand=!expand;render();
  if(!expand)$('#publications').scrollIntoView();
  else list.children[pageSize].querySelector('h3 a').focus({preventScroll:true});
};
render();
