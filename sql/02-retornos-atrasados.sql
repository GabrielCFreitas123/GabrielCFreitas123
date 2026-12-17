-- O que já vencia e ainda estava pendente no momento de corte?
WITH janela AS (SELECT '2026-12-17 12:00:00' AS corte)
SELECT r.id AS retorno_id, l.apelido, r.vence_em,
       (CAST(strftime('%s',j.corte) AS INTEGER) -
        CAST(strftime('%s',r.vence_em) AS INTEGER)) / 60 AS minutos_atrasados
FROM retorno r JOIN lead l ON l.id=r.lead_id CROSS JOIN janela j
WHERE l.criado_em <= j.corte AND r.vence_em < j.corte
  AND (r.concluido_em IS NULL OR r.concluido_em > j.corte)
ORDER BY r.vence_em,r.id;
