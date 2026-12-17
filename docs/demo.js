'use strict';
const rotulos = {roupas:'roupas', alimentos:'alimentos', livros:'livros', brinquedos:'brinquedos'};
const pontos = [
 {nome:'Fundo Social de São Paulo',regiao:'Jaguaré',categorias:['roupas','alimentos','brinquedos'],endereco:'Avenida Marechal Mário Guedes, 301, Jaguaré, São Paulo, SP',fonte:'https://www.fundosocial.sp.gov.br/doacoes/'},
 {nome:'GRAACC',regiao:'Vila Clementino',categorias:['roupas','livros','brinquedos'],endereco:'Rua Pedro de Toledo, 276, Vila Clementino, São Paulo, SP',fonte:'https://graacc.org.br/bazar/',nota:'Para livros, confirme as orientações sobre livros didáticos.'},
 {nome:'Instituto ABA Holiness',regiao:'Itaquera',categorias:['roupas','brinquedos'],endereco:'Rua Alayde de Souza Costa, 170, Itaquera, São Paulo, SP',fonte:'https://www.institutoaba.org/participe',nota:'Consulte a instituição para combinar a entrega.'},
 {nome:'Unibes Bazar',regiao:'Retirada agendada',categorias:['roupas','livros','brinquedos'],fonte:'https://unibes.org.br/a-unibes/unibes-bazar/'},
];
function filtrar(categoria) { return pontos.filter(p=>p.categorias.includes(categoria)); }
function rota(ponto) { return ponto.endereco ? 'https://www.google.com/maps/dir/?'+new URLSearchParams({api:'1',destination:ponto.endereco}) : null; }
function montar(doc) {
 const botoes=[...doc.querySelectorAll('[data-cat]')];
 const alvo=doc.getElementById('resultados'), status=doc.getElementById('resultado-status');
 function no(tag, texto, classe) {const n=doc.createElement(tag);if(texto)n.textContent=texto;if(classe)n.className=classe;return n;}
 function link(texto,url){const a=no('a',texto);a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a;}
 function selecionar(cat) {
   const itens=filtrar(cat);
   botoes.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.cat===cat)));
   status.textContent=itens.length+' '+(itens.length===1?'ponto listado':'pontos listados')+' para '+rotulos[cat]+'.';
   const cartoes=itens.map(p=>{
     const card=no('section',null,'location');
     card.append(no('h3',p.nome),no('p',p.regiao+(p.nota?' · '+p.nota:'')));
     const links=no('div'); links.append(link('Orientações oficiais',p.fonte));
     if(rota(p))links.append(link('Abrir rota no Google Maps',rota(p)));
     card.append(links);return card;
   });
   alvo.replaceChildren(...cartoes);
 }
 botoes.forEach(b=>b.addEventListener('click',()=>selecionar(b.dataset.cat)));
 selecionar('roupas');
}
if(typeof module!=='undefined'&&module.exports)module.exports={filtrar,rota,pontos,montar};
if(typeof document!=='undefined')montar(document);
