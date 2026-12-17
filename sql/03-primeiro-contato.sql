-- A média só usa leads com contato válido; os demais ficam no denominador da cobertura.
WITH janela AS (SELECT '2026-12-17 12:00:00' AS corte),
primeiro AS (
  SELECT l.id,l.criado_em,MIN(c.ocorrido_em) AS contato_em
  FROM lead l CROSS JOIN janela j
  LEFT JOIN contato c ON c.lead_id=l.id AND c.ocorrido_em BETWEEN l.criado_em AND j.corte
  WHERE l.criado_em <= j.corte
  GROUP BY l.id,l.criado_em
)
SELECT COUNT(*) AS total_leads, COUNT(contato_em) AS com_contato,
       COUNT(*)-COUNT(contato_em) AS sem_contato,
       ROUND(100.0*COUNT(contato_em)/NULLIF(COUNT(*),0),1) AS cobertura_pct,
       ROUND(AVG((CAST(strftime('%s',contato_em) AS INTEGER) -
                  CAST(strftime('%s',criado_em) AS INTEGER))/60.0),1) AS media_min_contatados
FROM primeiro;
