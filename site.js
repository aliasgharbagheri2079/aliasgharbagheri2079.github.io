'use strict';
const root=document.documentElement;
// Let the separate local preview compare type and palettes across page changes.
if(window.parent!==window && ['localhost','127.0.0.1',''].includes(location.hostname)){
  window.addEventListener('message',event=>{
    if(event.source!==window.parent || event.origin!==location.origin) return;
    const {palette,face}=event.data||{};
    if(['indigo','evergreen','garnet','original'].includes(palette)) root.dataset.palette=palette;
    if(['source','georgia','inter'].includes(face)) root.dataset.face=face;
  });
}
const theme=document.querySelector('#theme');
function setTheme(mode){
  root.dataset.theme=mode;
  document.querySelector('meta[name="theme-color"]').content=getComputedStyle(root).getPropertyValue('--paper').trim();
  const label='Switch to '+(mode==='dark'?'light':'dark')+' mode';
  theme.title=label;
  theme.setAttribute('aria-label',label);
}
setTheme(root.dataset.theme || 'light');
theme.addEventListener('click',()=>{
  setTheme(root.dataset.theme==='dark'?'light':'dark');
  try{localStorage.setItem('aliasghar-reading-mode',root.dataset.theme)}catch{}
});

const dialog=document.querySelector('dialog');
const query=document.querySelector('#query');
const results=document.querySelector('#results');
function search(){
  const tokens=query.value.trim().toLowerCase().split(/\s+/);
  const matches=window.portfolioIndex.filter(row=>tokens.every(w=>row.join(' ').toLowerCase().includes(w)));
  results.replaceChildren();
  if(!matches.length) results.textContent='No matches. Try a shorter search term.';
  for(const [url,label] of matches){
    const a=document.createElement('a');
    a.href=url;
    a.textContent=label;
    a.addEventListener('click',()=>{
      dialog.close();
      if(a.href===location.href)revealTarget();
    });
    results.append(a);
  }
}
function openSearch(){
  query.value='';
  search();
  dialog.showModal();
  query.focus();
}
document.querySelector('#open').addEventListener('click',openSearch);
document.querySelector('#close').addEventListener('click',()=>dialog.close());
query.addEventListener('input',search);
query.addEventListener('keydown',e=>{if(e.key==='Enter')results.querySelector('a')?.click()});
document.addEventListener('keydown',e=>{
  if(e.key==='/' && !dialog.open && !e.ctrlKey && !e.altKey && !e.metaKey && !e.target.closest('input,select,textarea,[contenteditable]')){
    e.preventDefault();
    openSearch();
  }
});
for(const button of document.querySelectorAll('button.copy')){
  const original=button.innerHTML;
  button.addEventListener('click',async()=>{
    const citation=button.previousElementSibling;
    try{
      await navigator.clipboard.writeText(citation.innerText);
      button.textContent='Copied';
    }catch{
      const range=document.createRange();
      range.selectNodeContents(citation);
      getSelection().removeAllRanges();
      getSelection().addRange(range);
      button.textContent='Selected for manual copying';
    }
    setTimeout(()=>button.innerHTML=original,2300);
  });
}


// Read numerical values directly from the accessible results tables.
for(const g of document.querySelectorAll('.explore')){
  const models=[...g.querySelectorAll('select')];
  const modes=[...g.querySelectorAll('.switch button')];
  const tests=[...g.querySelectorAll('.testview')];
  let active=modes.findIndex(b=>b.getAttribute('aria-pressed')==='true');
  const positions=[4,4];
  function draw(){
    modes.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===active)));
    tests.forEach((v,j)=>v.hidden=j!==active);
    const view=tests[active], k=positions[active];
    const rows=view.querySelectorAll('tbody tr');
    const canvas=view.querySelector('.canvas');
    const ticks=[...view.querySelectorAll('.ticks button')];
    ticks.forEach((b,j)=>b.setAttribute('aria-pressed',String(k===j)));
    view.style.setProperty('--pos',(25*k)+'%');
    const unit=ticks[k].textContent;
    view.querySelector('.measureTitle').textContent=!k?'Clean signals':active?unit+' cutoff':unit+' '+view.getAttribute('aria-label').toLowerCase();
    canvas.querySelectorAll('.marker').forEach(n=>n.remove());
    const values=models.map((picker,j)=>{
      const cells=rows[picker.selectedIndex].cells;
      const data=Array.from(cells).slice(1).map(c=>parseFloat(c.textContent));
      const row=view.querySelector('.reading.c'+j);
      row.querySelector('span').textContent=cells[0].textContent;
      row.querySelector('strong').textContent=cells[k+1].textContent;
      canvas.querySelector('.curve.c'+j).setAttribute('points',data.map((v,i)=>[100*i,100-v].join(',')).join(' '));
      data.forEach((v,i)=>{
        const pt=document.createElement('div');
        pt.className='marker c'+j+(k===i?' chosen':'');
        pt.style.left=i*25+'%';
        pt.style.top=(100-v)+'%';
        canvas.append(pt);
      });
      return data[k];
    });
    const delta=values[0]-values[1];
    view.querySelector('.difference').textContent=delta===0?'Equal accuracy':'Model '+(delta>0?'A':'B')+' leads by '+Math.abs(delta).toFixed(2)+' percentage points';
  }
  models.forEach((s,j)=>s.addEventListener('change',()=>{
    const other=models[1-j];
    if(s.selectedIndex===other.selectedIndex)other.selectedIndex=Number(s.dataset.previous);
    models.forEach(el=>el.dataset.previous=el.selectedIndex);
    draw();
  }));
  models.forEach(el=>el.dataset.previous=el.selectedIndex);
  modes.forEach((b,i)=>b.addEventListener('click',()=>{active=i;draw()}));
  tests.forEach((v,i)=>v.querySelectorAll('.ticks button').forEach((b,k)=>b.addEventListener('click',()=>{
    positions[i]=k;draw();
  })));
  draw();
  g.classList.add('interactive');
}
function revealTarget(){
  const node=document.getElementById(location.hash.slice(1));
  const panel=node?.matches('.bio-row')?node.querySelector('details'):node;
  if(panel?.tagName==='DETAILS')panel.open=true;
}
window.addEventListener('hashchange',revealTarget);
revealTarget();
const topLink=document.querySelector('.to-top');
const headUp=document.querySelector('.head-up');
function showTop(){headUp.hidden=topLink.hidden=scrollY<innerHeight*.85}
window.addEventListener('scroll',showTop,{passive:true});
showTop();

for(const button of document.querySelectorAll('.copy-mail')){
  button.hidden=false;
  button.addEventListener('click',async()=>{
    const address=button.previousElementSibling;
    try{
      await navigator.clipboard.writeText(address.textContent);
      button.textContent='Copied';
    }catch{
      const range=document.createRange();
      range.selectNodeContents(address);
      getSelection().removeAllRanges();
      getSelection().addRange(range);
      button.textContent='Selected';
    }
    setTimeout(()=>button.textContent='Copy',2200);
  });
}

/* Formspree AJAX form: stays on the current page and reports success/error */
document.addEventListener('DOMContentLoaded',()=>{
  const form=document.querySelector('[data-formspree=academic-contact-form]');
  if(!form)return;
  const status=document.getElementById('contact-form-status');
  const submit=document.getElementById('contact-send');
  const label=submit.querySelector('span') || submit;
  const readyLabel=label.textContent;
  form.addEventListener('input',()=>{status.hidden=true});
  form.addEventListener('submit',async(event)=>{
    event.preventDefault();
    if(submit.disabled || !form.reportValidity())return;
    status.hidden=true;
    status.textContent='';
    status.className='form-status';
    if(form.elements['_gotcha']?.value){return;}
    submit.disabled=true;
    label.textContent='Sending…';
    try{
      const response=await fetch(form.action,{
        method:'POST',
        body:new FormData(form),
        headers:{'Accept':'application/json'}
      });
      let payload={};
      try{payload=await response.json();}catch(_error){}
      if(response.ok && !payload?.errors?.length){
        form.reset();
        status.className='form-status success';
        status.textContent='Your message has been sent. Thank you for getting in touch.';
      }else{
        let message='Your message could not be sent. Please try again or email me directly.';
        if(Array.isArray(payload?.errors) && payload.errors.length){
          message=payload.errors.map(e=>e.message).filter(Boolean).join(' ') || message;
        }
        status.className='form-status error';
        status.textContent=message;
      }
    }catch(_error){
      status.className='form-status error';
      status.textContent='The form could not connect to the email service. Check your connection or email me directly.';
    }finally{
      status.hidden=false;
      submit.disabled=false;
      label.textContent=readyLabel;
    }
  });
});


/* Accessible pill tabs for Beyond Research gallery */
document.addEventListener('DOMContentLoaded',()=>{
 const group=document.querySelector('.gallery-tabs[role="tablist"]');if(!group)return;
 const tabs=[...group.querySelectorAll('[role="tab"]')];
 function select(tab,focus=false){
   for(const t of tabs){const selected=t===tab;t.setAttribute('aria-selected',String(selected));t.classList.toggle('selected',selected);t.tabIndex=selected?0:-1;
     const panel=document.getElementById(t.getAttribute('aria-controls'));if(panel)panel.hidden=!selected;
   }
   if(focus)tab.focus();
 }
 tabs.forEach((t,i)=>{t.addEventListener('click',()=>select(t));t.addEventListener('keydown',event=>{
   if(!['ArrowRight','ArrowLeft','Home','End'].includes(event.key))return;
   event.preventDefault();let target=i;
   if(event.key==='ArrowRight')target=(i+1)%tabs.length;
   if(event.key==='ArrowLeft')target=(i+tabs.length-1)%tabs.length;
   if(event.key==='Home')target=0;
   if(event.key==='End')target=tabs.length-1;
   select(tabs[target],true);
 });});
 select(tabs[0]);
});

/* Beyond Research: fixed user-supplied ratings, genre filter, featured selection */
document.addEventListener('DOMContentLoaded',()=>{
 const root=document.querySelector('main #gallery-movies')?.closest('main');if(!root)return;
 for(const panel of root.querySelectorAll('#gallery-movies,#gallery-series')){
   const controls=panel.querySelector('.genre-filter');if(!controls)continue;
   const cards=[...panel.querySelectorAll('.media-card')];
   const genres=['All',...new Set(cards.flatMap(card=>(card.dataset.genres||'').split(',').filter(Boolean)))];
   const select=(name)=>{
     for(const card of cards)card.classList.toggle('genre-hidden',name!=='All'&&!card.dataset.genres.split(',').includes(name));
     for(const b of controls.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.genre===name));
   };
   for(const name of genres){const b=document.createElement('button');b.type='button';b.textContent=name;b.dataset.genre=name;b.addEventListener('click',()=>select(name));controls.appendChild(b)}
   select('All');
 }

});
