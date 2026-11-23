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
