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
