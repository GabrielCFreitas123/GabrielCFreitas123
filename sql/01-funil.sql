-- Funil sequencial: etapa fora de ordem não conta como conversão.
WITH janela AS (SELECT '2026-12-17 12:00:00' AS corte),
coorte AS (
  SELECT l.* FROM lead l, janela j WHERE l.criado_em <= j.corte
), conversas AS (
  SELECT l.id, MIN(h.ocorrido_em) AS em
  FROM coorte l JOIN historico h ON h.lead_id=l.id
  CROSS JOIN janela j
  WHERE h.etapa=1 AND h.ocorrido_em BETWEEN l.criado_em AND j.corte
  GROUP BY l.id
), propostas AS (
  SELECT c.id, MIN(h.ocorrido_em) AS em
  FROM conversas c JOIN historico h ON h.lead_id=c.id
  CROSS JOIN janela j
  WHERE h.etapa=2 AND h.ocorrido_em BETWEEN c.em AND j.corte
  GROUP BY c.id
), fechados AS (
  SELECT DISTINCT p.id
  FROM propostas p JOIN historico h ON h.lead_id=p.id
  CROSS JOIN janela j
  WHERE h.etapa=3 AND h.ocorrido_em BETWEEN p.em AND j.corte
), etapas(ordem, etapa, leads) AS (
  SELECT 0,'Entrada',COUNT(*) FROM coorte
  UNION ALL SELECT 1,'Em conversa',COUNT(*) FROM conversas
  UNION ALL SELECT 2,'Proposta',COUNT(*) FROM propostas
  UNION ALL SELECT 3,'Fechado',COUNT(*) FROM fechados
)
SELECT etapa, leads,
       ROUND(100.0 * leads / NULLIF(LAG(leads) OVER (ORDER BY ordem),0),1)
         AS conversao_etapa_anterior_pct
FROM etapas ORDER BY ordem;
