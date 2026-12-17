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

## Demonstração: da importação ao retorno

![Demonstração ilustrada: resultado da importação, funil comercial e ficha de acompanhamento.](assets/cotalead-demo.gif)

*Reconstituição visual com dados fictícios, baseada em um fluxo executado na cópia isolada do CotaLead. Não é gravação da interface.*

No teste, o sistema importou **5 leads de um CSV**, registrou **4 agendamentos de retorno** e salvou uma observação na ficha de demonstração. Nenhum envio ou pagamento foi executado. Veja os quadros de [funil](assets/cotalead-funil.png) e [acompanhamento](assets/cotalead-retorno.png) em tamanho maior.

## Decisão de produto: etapa e retorno são informações diferentes

A **etapa** descreve o que já aconteceu na negociação. A **data de retorno** indica quando o vendedor precisa agir. Uma simulação pode ter sido enviada e, ao mesmo tempo, estar com retorno atrasado. No CotaLead, agendar um novo contato não move o lead de etapa, e o funil pode destacar o atraso sem tirar o lead da coluna em que ele está.

## Análise de dados: três consultas SQL reproduzíveis

O [estudo em SQLite](sql/README.md) usa uma **base fictícia separada** do banco do CotaLead. Não são métricas de produção.

| Pergunta | Consulta | Resultado na base de exemplo |
| --- | --- | --- |
| Quantos leads avançaram em cada etapa? | [Conversão do funil](sql/01-funil.sql) | 5 entradas → 3 conversas → 2 propostas → 1 fechamento |
| Quem precisava de retorno? | [Retornos atrasados](sql/02-retornos-atrasados.sql) | 2 retornos pendentes no corte |
| Quanto demorou o primeiro contato? | [Tempo até o primeiro contato](sql/03-primeiro-contato.sql) | 30 minutos em média entre os 3 de 5 leads contatados |

## Próximo passo

Testar com um vendedor, usando três leads fictícios, para ver se ele consegue importar contatos, agendar retornos e localizar pendências sem recorrer à planilha antiga.
