'use strict';
const csv = `nome;email;interesse;origem_consentimento;data_consentimento
Ana Exemplo;ana@example.test;Imóveis;formulário fictício;2026-12-01
Bia Exemplo;bia@example.test;Imóveis;formulário fictício;2026-12-01
Caio Exemplo;caio@example.test;Imóveis;;
Dani Exemplo;dani@example.test;Veículos;formulário fictício;2026-12-01
Ana Repetida;ANA@example.test;Imóveis;formulário fictício;2026-12-01
Endereço Inválido;invalido;Imóveis;;`;
const $ = id => document.getElementById(id);
const say = text => $('status').textContent = text;
const log = text => {
  const li=document.createElement('li');
  li.textContent=text;
  $('eventos').append(li);
};
function classify(){
  const seen=new Set();
  return csv.split('\n').slice(1).map(line=>{
    const [name,raw,segment,source,date]=line.split(';');
    const email=raw.trim().toLowerCase();
    const valid=/^[^\s@,;<>]+@[^\s@,;<>]+\.test$/.test(email);
    const duplicate=valid&&seen.has(email);
    if(valid)seen.add(email);
    return {name,email,segment,valid,duplicate,allowed:source==='formulário fictício'&&/^\d{4}-\d{2}-\d{2}$/.test(date)};
  });
}
let rows, blocked, attempts, events, pending, reviewed, locked;
function reset(focus){
  rows=[];blocked=new Set();attempts=new Set();events=new Set();pending=new Set();reviewed=false;locked=false;
  for(const id of ['linhas','destinatario','eventos'])$(id).replaceChildren();
  for(const id of ['mensagem','elegiveis'])$(id).textContent='';
  $('fila').textContent='Nenhum retorno pendente.';
  $('simular').textContent='Simular campanha';
  $('segmento').selectedIndex=0;$('segmento').disabled=false;
  for(const id of ['validacao','revisao','atencao','reiniciar'])$(id).hidden=true;
  for(const id of ['destinatario','revisar','simular','respostas','descadastro','segunda'])$(id).disabled=true;
  $('importar').disabled=false;say('Aguardando a planilha fictícia.');
  if(focus)$('importar').focus();
}
const byEmail=email=>rows.find(c=>c.email===email&&!c.duplicate);
const eligible=()=>rows.filter(c=>c.valid&&!c.duplicate&&c.allowed&&c.segment===$('segmento').value&&!blocked.has(c.email));
function preview(){
  const c=byEmail($('destinatario').value);
  $('mensagem').textContent=c?'Assunto: Consórcio de '+c.segment.toLowerCase()+'\n\nOlá, '+c.name.split(' ')[0]+'! Esta é uma prévia fictícia. Nenhum e-mail foi enviado.':'';
}
function segment(){
  if(locked)return;
  reviewed=false;$('simular').disabled=true;
  const list=eligible();
  $('destinatario').replaceChildren(...list.map(c=>new Option(c.name,c.email)));
  $('revisar').disabled=$('destinatario').disabled=!list.length;
  $('elegiveis').textContent=list.length+' '+(list.length===1?'contato elegível':'contatos elegíveis')+': mesmo interesse, e-mail válido e autorização fictícia.';
  preview();
}
function run(id){
  if(!reviewed)return [];
  return eligible().filter(c=>{
    const key=id+':'+c.email;
    if(attempts.has(key))return false;
    attempts.add(key);
    return true;
  });
}
function receive(id,email,kind){
  if(events.has(id)||!attempts.has('1:'+email))return false;
  events.add(id);
  if(kind==='descadastro'){blocked.add(email);pending.delete(email);completed.delete(email);}
  if(kind==='útil'&&!blocked.has(email)&&!completed.has(email))pending.add(email);
  const label=kind==='útil'?'Resposta útil: retorno pendente.':kind==='automática'?'Resposta automática: não entra na fila.':'Descadastro: bloqueio nas próximas campanhas.';
  log(byEmail(email).name+' · '+label);
  $('fila').textContent=pending.size?[...pending].map(e=>byEmail(e).name+' · retorno pendente').join('; '):'Nenhum retorno pendente.';
  return true;
}
$('importar').addEventListener('click',()=>{
  rows=classify();
  for(const c of rows){
    const tr=document.createElement('tr'), td=document.createElement('td'), state=document.createElement('td');
    td.textContent=c.name;
    const small=document.createElement('small');
    small.textContent=c.email;td.append(small);
    state.textContent=!c.valid?'Inválido':c.duplicate?'Repetido':c.allowed?c.segment+' · autorização fictícia':c.segment+' · sem autorização';
    tr.append(td,state);$('linhas').append(tr);
  }
  for(const id of ['validacao','revisao','atencao','reiniciar'])$(id).hidden=false;
  $('importar').disabled=true;say('4 válidos únicos, 1 repetido, 1 inválido. Escolha Imóveis para testar respostas e descadastro.');$('segmento').focus();
});
$('segmento').addEventListener('change',segment);
$('destinatario').addEventListener('change',preview);
$('revisar').addEventListener('click',()=>{
  if(!eligible().length)return;
  reviewed=true;
  $('simular').disabled=false;
  say('Revisão confirmada. Faça uma simulação sem envio.');
  $('simular').focus();
});
$('simular').addEventListener('click',()=>{
  const list=run(1);
  if(list.length){
    locked=true;$('segmento').disabled=true;$('revisar').disabled=true;$('simular').textContent='Repetir campanha simulada';
    if($('segmento').value==='Imóveis')$('respostas').disabled=false;
    log('Campanha 1: '+list.map(c=>c.name).join(', ')+'. Nenhum envio real.');
  }
  const summary=list.length+' '+(list.length===1?'tentativa simulada.':'tentativas simuladas.');
  say(list.length?summary+($('segmento').value==='Imóveis'?' Agora simule as respostas.':' Reinicie e escolha Imóveis para testar respostas.'):'0 novas tentativas. A campanha não foi duplicada.');
});
$('respostas').addEventListener('click',()=>{
  const useful=receive('ana-util','ana@example.test','útil');
  const automatic=receive('bia-auto','bia@example.test','automática');
  if(useful||automatic)$('descadastro').disabled=false;
  say(useful||automatic?'Ana entrou na fila; a resposta automática de Bia não gerou retorno.':'0 novos eventos. A fila não foi duplicada.');
});
$('descadastro').addEventListener('click',()=>{
  const novo=receive('bia-sair','bia@example.test','descadastro');
  $('segunda').disabled=false;
  if(novo){
    $('elegiveis').textContent='1 elegível: Ana Exemplo. Bia não pode receber novas tentativas.';
    $('destinatario').replaceChildren(...eligible().map(c=>new Option(c.name,c.email)));
    preview();
  }
  say(novo?'Bia saiu da lista de elegíveis para as próximas campanhas.':'0 novos eventos. O bloqueio já está registrado.');
});
$('segunda').addEventListener('click',()=>{
  const list=run(2);
  if(list.length)log('Campanha 2 revisada: apenas Ana Exemplo. Bia bloqueada; Caio sem autorização.');
  say(list.length?'1 tentativa simulada: Ana. Bia bloqueada.':'0 novas tentativas na segunda campanha.');
});
$('reiniciar').addEventListener('click',()=>reset(true));
reset(false);

const completed = new Set();
function nextOpen(){ return [...pending].find(email => !blocked.has(email)); }
function nextClosed(){ return [...completed].find(email => !blocked.has(email)); }
function updateWorkflow(){
  const counts={valid:rows.filter(c=>c.valid&&!c.duplicate).length,eligible:eligible().length,attempts:attempts.size,returns:pending.size};
  for(const [key,value] of Object.entries(counts))$('metric-'+key).textContent=String(value);
  $('concluir-retorno').disabled=!nextOpen();
  $('reabrir-retorno').disabled=!nextClosed();
  $('concluidos').textContent=completed.size?[...completed].map(email=>byEmail(email).name+' · concluído').join('; '):'Nenhum retorno concluído.';
}
function paintPending(){
  $('fila').textContent=pending.size?[...pending].map(email=>byEmail(email).name+' · retorno pendente').join('; '):'Nenhum retorno pendente.';
}
$('concluir-retorno').addEventListener('click',()=>{
  const email=nextOpen();
  if(!email)return;
  pending.delete(email);completed.add(email);paintPending();
  log(byEmail(email).name+' · retorno concluído.');
  say('Retorno de Ana concluído.');updateWorkflow();$('reabrir-retorno').focus();
});
$('reabrir-retorno').addEventListener('click',()=>{
  const email=nextClosed();
  if(!email)return;
  completed.delete(email);pending.add(email);paintPending();
  log(byEmail(email).name+' · retorno reaberto.');
  say('Retorno de Ana reaberto.');updateWorkflow();$('concluir-retorno').focus();
});
for(const id of ['importar','simular','respostas','descadastro','segunda'])$(id).addEventListener('click',updateWorkflow);
$('segmento').addEventListener('change',updateWorkflow);
$('reiniciar').addEventListener('click',()=>{completed.clear();updateWorkflow();});
updateWorkflow();

function renderCampaignExplainer(){
  const active=rows.length>0;
  $('example-tour').disabled=active;
  $('tour-help').textContent=active?'Exemplo rápido disponível após reiniciar a demo.':'Abre uma campanha fictícia já preenchida. Se preferir, use os passos abaixo.';
  const show=locked&&$('segmento').value==='Imóveis';
  $('campaign-explainer').hidden=!show;
  if(!show)return;
  const ana='ana@example.test';
  $('reason-ana').textContent=completed.has(ana)
    ? 'A resposta útil gerou uma pendência. O retorno já foi concluído.'
    : pending.has(ana)
      ? 'A resposta útil gerou uma pendência. Você pode concluir ou reabrir esse retorno no painel.'
      : 'Tinha autorização fictícia e entrou na campanha. Ainda não há resposta útil registrada.';
  $('reason-bia').textContent=blocked.has('bia@example.test')
    ? 'A resposta automática ficou no histórico, sem criar retorno. Depois, o descadastro bloqueou a próxima campanha.'
    : events.has('bia-auto')
      ? 'A resposta automática ficou no histórico, sem criar retorno.'
      : 'Tinha autorização fictícia e entrou na campanha. Ainda não há resposta registrada.';
}
$('example-tour').addEventListener('click',()=>{
  if(rows.length)return;
  $('importar').click();
  $('segmento').value='Imóveis';
  $('segmento').dispatchEvent(new Event('change'));
  for(const id of ['revisar','simular','respostas','descadastro','segunda'])$(id).click();
  say('Exemplo fictício: 2 tentativas na primeira campanha, 1 na segunda e 1 retorno pendente. Continue pelo painel.');
  $('campaign-explainer-title').focus();
});
for(const id of ['importar','simular','respostas','descadastro','segunda','concluir-retorno','reabrir-retorno','reiniciar'])$(id).addEventListener('click',renderCampaignExplainer);
renderCampaignExplainer();
