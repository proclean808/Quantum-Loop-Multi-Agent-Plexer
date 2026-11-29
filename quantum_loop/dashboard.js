'use strict';
const $ = id => document.getElementById(id);
const output = (id, value) => { $(id).textContent = value; };
async function api(path, options) {
  const response = await fetch(path, options);
  const body = await response.json();
  if (!response.ok) throw new Error(body.error || 'Request failed');
  return body;
}
async function refresh() {
  try {
    const data = await api('/api/status');
    const s = data.services;
    output('live-status', 'Checked ' + new Date(data.checked_at).toLocaleTimeString());
    output('relay-state', s.relay.state);
    output('ollama-state', s.ollama.state);
    output('livekit-state', s.livekit.state);
    output('memory-state', 'ChatGPT: ' + s.chatgpt_memory.state + ' · Claude: ' + s.claude_memory.state);
    output('llama-state', s.llama.state);
    const selected = $('model').value;
    const models = [...(s.llama.state === 'online' ? ['llama.cpp/local'] : []), ...s.ollama.models];
    $('model').replaceChildren(...models.map(name => {
      const option = document.createElement('option');
      option.value = name; option.textContent = name; return option;
    }));
    if (models.includes(selected)) $('model').value = selected;
  } catch (e) { output('live-status', 'Status unavailable: ' + e.message); }
}
async function session() {
  try {
    const result = await api('/api/session');
    output('session-result', JSON.stringify(result, null, 2));
  } catch (e) { output('session-result', e.message); }
}
$('refresh').addEventListener('click', refresh);
$('show-session').addEventListener('click', session);
$('event-form').addEventListener('submit', async e => {
  e.preventDefault();
  output('session-result', 'Sending…');
  try {
    const result = await api('/api/event', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({slide:Number($('slide').value),note:$('note').value})});
    output('session-result', JSON.stringify(result, null, 2));
  } catch (err) { output('session-result', err.message); }
});
$('ask-form').addEventListener('submit', async e => {
  e.preventDefault(); const button = $('ask-button'); button.disabled = true;
  output('answer', 'Waiting for the local model…');
  try {
    const result = await api('/api/ask-local', {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({model:$('model').value,prompt:$('prompt').value,use_memory:$('use-memory').checked})});
    output('answer', (result.response || '(empty response)') + '\n\nLocal memory records included: ' + result.memory_records_used);
  } catch (err) { output('answer', err.message); }
  finally { button.disabled = false; }
});
refresh();

$('memory-form').addEventListener('submit', async e => {
  e.preventDefault();
  try {
    const result = await api('/api/memory/store', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({content:$('memory-content').value,category:$('memory-category').value})});
    output('memory-result', 'Saved locally. Record: ' + result.event_id);
    $('memory-content').value = '';
  } catch (err) { output('memory-result', err.message); }
});
$('memory-search-form').addEventListener('submit', async e => {
  e.preventDefault();
  try {
    const result = await api('/api/memory/recall', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({query:$('memory-query').value})});
    output('memory-result', result.records.length ? result.records.map(x => '[' + x.category + '] ' + x.content + '\n' + x.source + ' · ' + x.created_at).join('\n\n') : 'No matching memories on this phone.');
  } catch (err) { output('memory-result', err.message); }
});

/* Lead first: preflight and one synthetic loop per tab opening. No private memories. */
let leadRunning = false;
async function leadFirst(manual = false) {
  if (leadRunning) return;
  leadRunning = true;
  const button = $('lead-run');
  button.disabled = true;
  output('lead-message', 'I am checking the local participants and preparing the next action.');
  try {
    const health = await api('/api/status');
    const unavailable = ['relay','llama'].filter(k => health.services[k].state !== 'online');
    if (unavailable.length) throw new Error('Local verification needs: ' + unavailable.join(', ') + '. Restore these services, then select Run local check.');
    const last = sessionStorage.getItem('quantum-loop-lead-result');
    if (!manual && last) {
      const saved = JSON.parse(last);
      output('lead-message', 'This tab already ran its opening check. Current connections respond; the previous result is shown below.');
      output('lead-result', JSON.stringify(saved, null, 2));
      return;
    }
    output('lead-message', 'I am running a synthetic task through memory, the local model and the relay, then reading back its receipt.');
    const result = await api('/api/verify-loop', {method:'POST',headers:{'Content-Type':'application/json'},body:'{}'});
    output('lead-result', JSON.stringify(result, null, 2));
    if (result.status !== 'verified') throw new Error(result.error || result.message || 'Verification did not complete.');
    sessionStorage.setItem('quantum-loop-lead-result', JSON.stringify(result));
    output('lead-message', 'Local loop verified. Next: open NexusYC for research, or select a participant and output surface for the next integration. Apps, devices, services and models can occupy the slots.');
  } catch (e) {
    output('lead-message', 'Action needed: ' + e.message);
  } finally {
    leadRunning = false;
    button.disabled = false;
  }
}
$('lead-run').addEventListener('click', () => leadFirst(true));
leadFirst();

async function loadMatrix() {
 try {
  const m=await api('/api/matrix');
  const rows=$('matrix-rows'); rows.replaceChildren();
  for (const model of m.models) {
   const tr=document.createElement('tr');
   const title=document.createElement('th');title.textContent=model.role+' · '+model.id;tr.appendChild(title);
   for (const context of m.contexts) {
    const td=document.createElement('td');
    if(context.executable_here) {
     const b=document.createElement('button');b.className='button secondary';b.textContent='Test cloud connection';
     b.addEventListener('click',async()=>{
      b.disabled=true;output('matrix-result','Checking '+model.id+' with a synthetic prompt…');
      try {const r=await api('/api/cloud-check',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({model:model.id,context:context.id})});output('matrix-result',JSON.stringify(r,null,2));}
      catch(e){output('matrix-result',e.message);}finally{b.disabled=false;}
     });td.appendChild(b);
    } else td.textContent=context.state;
    tr.appendChild(td);
   } rows.appendChild(tr);
  }
  if(m.receipts.length) output('matrix-result',m.receipts[0].content);
 } catch(e){output('matrix-result','Matrix unavailable: '+e.message);}
}
loadMatrix();
