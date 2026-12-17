# CotaLead

**Da planilha ao próximo retorno: um CRM para vendas de consórcio.**

![Diagrama ilustrativo com dados fictícios: importar contatos, organizar o funil e acompanhar os retornos.](assets/cotalead-fluxo.png)

## O problema

Quando os contatos ficam espalhados em planilhas e anotações, é difícil saber quem já foi atendido e quem ficou sem retorno. O CotaLead reúne essas informações para que o vendedor saiba o que fazer a seguir.

## Como funciona

| Etapa | O que o sistema faz |
| :--- | :--- |
| **Importar** | Recebe uma base de contatos por CSV. |
| **Organizar** | Mostra os leads e suas etapas no funil de atendimento. |
| **Acompanhar** | Registra próximos contatos e destaca retornos pendentes. |

## O que foi verificado

**23 testes automatizados passaram** em uma cópia isolada do projeto. A rodada cobriu fluxos como login, separação de dados entre empresas e importação de CSV. Nenhum e-mail real foi enviado e nenhum pagamento real foi processado.

## Próximo passo

Testar com um vendedor, usando três leads fictícios, para ver se ele consegue importar contatos, agendar retornos e localizar pendências sem recorrer à planilha antiga.
