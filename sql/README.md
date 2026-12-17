# CotaLead | Análise de funil em SQL

Estudo de portfólio em **SQLite**, com base **100% fictícia**, independente do CotaLead. O corte fixo de 17/12/2026 às 12h UTC torna os resultados reproduzíveis.

## Três perguntas de negócio

| Pergunta | Consulta | Resultado no exemplo |
| --- | --- | --- |
| Onde o funil perde mais leads? | [Conversão por etapa](01-funil.sql) | De 5 entradas, 3 chegaram à conversa (60%), 2 à proposta (66,7% dos que conversaram) e 1 fechou (50% das propostas). |
| Quem precisava de retorno? | [Retornos atrasados](02-retornos-atrasados.sql) | Dois retornos pendentes, ambos com 1.440 minutos de atraso no corte. |
| Quanto tempo levamos até o primeiro contato? | [Tempo até o primeiro contato](03-primeiro-contato.sql) | Média de 30 minutos entre os 3 leads contatados; 2 ainda sem contato (60% de cobertura). |

O funil conta cada lead uma vez por etapa, exige a ordem conversa → proposta → fechamento e ignora eventos futuros. A fila inclui retornos concluídos só depois do corte; um retorno com vencimento igual ao corte ainda não conta como atrasado. A média não mascara leads sem contato com zeros.

## Reproduzir

Na pasta deste README, execute com Python 3 (sem instalar dependências):

```python
import sqlite3
from pathlib import Path

with sqlite3.connect(":memory:") as db:
    db.executescript(Path("base.sql").read_text(encoding="utf-8"))
    for consulta in sorted(Path(".").glob("0*.sql")):
        resultado = db.execute(consulta.read_text(encoding="utf-8"))
        print(consulta.name)
        print([coluna[0] for coluna in resultado.description])
        print(*resultado.fetchall(), sep="\n")
```
