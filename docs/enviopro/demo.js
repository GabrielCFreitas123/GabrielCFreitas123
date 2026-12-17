'use strict';

// Amostra interna, fixa e fictícia; não é um importador de arquivos do usuário.
const csvExemplo = 'nome;email\nAna;ana@example.test\nBruno;bruno@example.test\nAna (repetido);ANA@EXAMPLE.TEST\nCarla;sem-arroba';
const contatos = csvExemplo.split('\n').slice(1).map(linha => {
  const [nome, email] = linha.split(';');
  return { nome, email };
});

const importar = document.getElementById('importar');
const reiniciar = document.getElementById('reiniciar');
const validacao = document.getElementById('validacao');
const revisao = document.getElementById('revisao');
const linhas = document.getElementById('linhas');
const status = document.getElementById('status');
const destinatario = document.getElementById('destinatario');
const mensagem = document.getElementById('mensagem');

function classificar(amostra) {
  const vistos = new Set();
  return amostra.map(({ nome, email }) => {
    const chave = email.trim().toLowerCase();
    const valido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(chave);
    const tipo = !valido ? 'Inválido' : vistos.has(chave) ? 'Repetido' : 'Válido';
    if (tipo === 'Válido') vistos.add(chave);
    return { nome, email, tipo };
  });
}

function atualizarPrevia() {
  if (destinatario.selectedIndex < 0) {
    mensagem.textContent = '';
    return;
  }
  const opcao = destinatario.options[destinatario.selectedIndex];
  mensagem.textContent = 'Assunto: Sua atualização de demonstração\n\nOlá, ' + opcao.textContent + '!\nEsta é uma prévia. Nada foi enviado.';
}

function carregar() {
  const lista = classificar(contatos);
  for (const contato of lista) {
    const linha = document.createElement('tr');
    const pessoa = document.createElement('td');
    pessoa.textContent = contato.nome;
    const email = document.createElement('small');
    email.textContent = contato.email;
    pessoa.append(email);
    const classificacao = document.createElement('td');
    const badge = document.createElement('span');
    badge.className = contato.tipo === 'Válido' ? 'badge valid' : 'badge';
    badge.textContent = contato.tipo;
    classificacao.append(badge);
    linha.append(pessoa, classificacao);
    linhas.append(linha);
    if (contato.tipo === 'Válido') {
      const opcao = document.createElement('option');
      opcao.value = contato.email;
      opcao.textContent = contato.nome;
      destinatario.append(opcao);
    }
  }
  validacao.hidden = false;
  revisao.hidden = false;
  atualizarPrevia();
  const contar = tipo => lista.filter(c => c.tipo === tipo).length;
  status.textContent = [contar('Válido') + ' válidos', contar('Repetido') + ' repetido', contar('Inválido') + ' inválido'].join(' · ') + '.';
  importar.textContent = 'Planilha fictícia carregada';
  importar.disabled = true;
  destinatario.focus();
}

function zerar() {
  linhas.replaceChildren();
  destinatario.replaceChildren();
  mensagem.textContent = '';
  validacao.hidden = true;
  revisao.hidden = true;
  importar.disabled = false;
  importar.textContent = 'Carregar planilha fictícia';
  status.textContent = 'Aguardando a planilha fictícia.';
  importar.focus();
}

importar.addEventListener('click', carregar);
destinatario.addEventListener('change', atualizarPrevia);
reiniciar.addEventListener('click', zerar);
importar.disabled = false;
