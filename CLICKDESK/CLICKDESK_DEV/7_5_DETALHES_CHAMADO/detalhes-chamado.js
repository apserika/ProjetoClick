(function(){
  'use strict';
  const $ = (s,r=document)=> r.querySelector(s);
  const on = (el,ev,fn,opt)=> el && el.addEventListener(ev,fn,opt);

  function fmtDate(iso){
    try{
      const d = new Date(iso);
      const dd = String(d.getDate()).padStart(2,'0');
      const mm = String(d.getMonth()+1).padStart(2,'0');
      const yy = String(d.getFullYear()).slice(-2);
      return `${dd}/${mm}/${yy}`;
    }catch(_){ return iso; }
  }
  function statusLabel(s){
    switch(String(s||'').toLowerCase()){
      case 'open': return 'Aberto';
      case 'progress': return 'Em progresso';
      case 'waiting': return 'Em espera';
      case 'closed': return 'Fechado';
      default: return s || '—';
    }
  }
  function statusClass(s){
    switch(String(s||'').toLowerCase()){
      case 'open': return 'open';
      case 'progress': return 'progress';
      case 'waiting': return 'waiting';
      case 'closed': return 'closed';
      default: return 'open';
    }
  }
  function normalize(d){
    return {
      id: String(d.id || '').replace(/^CD-?/i,'') || '—',
      date: d.date || d.createdAt || d.updatedAt || '',
      name: d.name || d.requester || '—',
      department: d.department || d.dept || '—',
      subject: d.subject || d.title || '—',
      description: d.description || d.details || '—',
      category: d.category || '—',
      status: (d.status || 'open')
    };
  }
  async function fetchTicket(id){
    try{
      const resp = await fetch(`/api/tickets/${encodeURIComponent(id)}`, { headers:{Accept:'application/json'} });
      if(!resp.ok) throw new Error('HTTP '+resp.status);
      const data = await resp.json();
      return normalize(data);
    }catch(_){
      // Fallback mock
      return normalize({
        id, date:'2025-05-24', name:'Sarah', department:'Administração',
        subject:'Lentidão', description:'Meu computador está lento para ligar',
        category:'Hardware', status:'waiting'
      });
    }
  }
  function render(t){
    $('#tktId').textContent = `CD-${t.id}`;
    $('#tktDate').textContent = t.date ? fmtDate(t.date) : '—';
    $('#tktName').textContent = t.name;
    $('#tktDept').textContent = t.department;
    $('#tktSubject').textContent = t.subject;
    $('#tktDescription').textContent = t.description;
    $('#tktCategory').textContent = t.category;

    const st = $('#tktStatus');
    st.textContent = statusLabel(t.status);
    st.className = `badge ${statusClass(t.status)}`;
    const dot = document.createElement('span'); dot.className='dot'; dot.setAttribute('aria-hidden','true');
    st.prepend(dot);
  }
  function goBack(){
    if (document.referrer && /lista-chamado\.html/i.test(document.referrer)){
      history.back();
    }else{
      location.href = '../lista-chamado.html';
    }
  }

  document.addEventListener('DOMContentLoaded', async ()=>{
    const params = new URLSearchParams(location.search);
    const id = params.get('id') || '1124';

    let model = await fetchTicket(id);
    render(model);

    on($('#refreshBtn'),'click', async ()=>{
      model = await fetchTicket(id);
      render(model);
    });
    on($('#backBtn'),'click', goBack);
    on(document,'keydown',(e)=>{ if(e.key==='Escape') goBack(); });

    // Menu do usuário
    const userMenuBtn = $('#userMenuBtn');
    const userDropdown = $('#userDropdown');

    if (userMenuBtn && userDropdown) {
      on(userMenuBtn, 'click', (e) => {
        e.stopPropagation();
        const isHidden = userDropdown.hasAttribute('hidden');
        if (isHidden) {
          userDropdown.removeAttribute('hidden');
        } else {
          userDropdown.setAttribute('hidden', '');
        }
      });

      // Fechar dropdown ao clicar fora
      on(document, 'click', () => {
        userDropdown.setAttribute('hidden', '');
      });

      // Prevenir fechamento ao clicar no dropdown
      on(userDropdown, 'click', (e) => {
        e.stopPropagation();
      });
    }
  });
})();