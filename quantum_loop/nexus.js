'use strict';
const $ = id => document.getElementById(id);
const show = (id,text) => { $(id).textContent=text; };
async function api(path,body) {
  const response=await fetch(path,body === undefined ? {} : {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
  const result=await response.json();
  if (!response.ok) throw new Error(result.error || 'Connection failed');
  return result;
}
(async () => {
  try {
    const s=(await api('/api/status')).services;
    const models=[...(s.llama.state==='online'?['llama.cpp/local']:[]),...s.ollama.models];
    $('models').replaceChildren(...models.map(x => {const o=document.createElement('option');o.value=x;o.textContent=x;return o;}));
    show('status','llama.cpp: '+s.llama.state+' · Ollama: '+s.ollama.state+' · Relay: '+s.relay.state);
  } catch(e) { show('status',e.message); }
})();
$('chat').addEventListener('submit',async e=>{
 e.preventDefault();show('answer','Working…');
 try {const r=await api('/api/ask-local',{model:$('models').value,prompt:$('question').value,use_memory:$('context').checked});show('answer',(r.response||'(empty response)')+'\n\nMemory records included: '+r.memory_records_used);}catch(err){show('answer',err.message);}
});
$('save').addEventListener('submit',async e=>{
 e.preventDefault();
 try{const r=await api('/api/memory/store',{content:$('memory').value,category:'project'});show('results','Saved locally: '+r.event_id);$('memory').value='';}catch(err){show('results',err.message);}
});
$('search').addEventListener('submit',async e=>{
 e.preventDefault();
 try{const r=await api('/api/memory/recall',{query:$('query').value});show('results',r.records.length?r.records.map(x=>'['+x.category+'] '+x.content+'\n'+x.source+' · '+x.created_at).join('\n\n'):'No matching notes.');}catch(err){show('results',err.message);}
});

$('yc-search').addEventListener('submit',async e=>{
 e.preventDefault();show('yc-count','Searching the public directory mirror…');$('yc-results').replaceChildren();
 try {
  const r=await api('/api/yc-search',{query:$('yc-query').value,batch:$('yc-batch').value,limit:30});
  show('yc-count',r.total+' matches · showing '+r.results.length+' · data loaded '+new Date(r.loaded_at).toLocaleString());
  for(const x of r.results){
   const box=document.createElement('article');box.className='company';
   const h=document.createElement('h3');h.textContent=x.name;
   const p=document.createElement('p');p.textContent=x.description;
   const meta=document.createElement('small');meta.textContent=[x.batch,x.industry].filter(Boolean).join(' · ');
   box.append(h,p,meta);
   if (/^[a-zA-Z0-9-]+$/.test(x.slug)){const a=document.createElement('a');a.href='https://www.ycombinator.com/companies/'+encodeURIComponent(x.slug);a.target='_blank';a.rel='noopener noreferrer';a.textContent=' · YC listing';box.append(a)}
   $('yc-results').append(box);
  }
 }catch(err){show('yc-count','Directory unavailable: '+err.message)}
});
