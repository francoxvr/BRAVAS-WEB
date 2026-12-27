-- REVERTIR (borra SOLO lo que agrega el archivo .up.sql, incluido lo que se haya cargado en esos campos nuevos)
-- Home reorganizada (27/12/2026): campos NUEVOS de "FIRE · Home". No modifica ni borra nada existente.
-- Generado con drizzle-kit (el mismo motor que usa Payload 3.85) comparando el esquema actual contra el nuevo,
-- y probado en un PostgreSQL local aislado. NO ejecutar en producción sin backup de Neon y autorización.

BEGIN;

DROP TABLE IF EXISTS "fire_home_clientes_lista";
DROP TABLE IF EXISTS "fire_home_resultados_items";
ALTER TABLE "fire_home" DROP COLUMN IF EXISTS "especialidades_etiqueta";
ALTER TABLE "fire_home" DROP COLUMN IF EXISTS "especialidades_titulo";
ALTER TABLE "fire_home" DROP COLUMN IF EXISTS "especialidades_acento";
ALTER TABLE "fire_home" DROP COLUMN IF EXISTS "especialidades_bajada";
ALTER TABLE "fire_home" DROP COLUMN IF EXISTS "especialidades_cta_texto";
ALTER TABLE "fire_home" DROP COLUMN IF EXISTS "especialidades_cta_enlace";
ALTER TABLE "fire_home" DROP COLUMN IF EXISTS "clientes_etiqueta";
ALTER TABLE "fire_home" DROP COLUMN IF EXISTS "clientes_titulo";
ALTER TABLE "fire_home" DROP COLUMN IF EXISTS "clientes_bajada";
ALTER TABLE "fire_home" DROP COLUMN IF EXISTS "resultados_etiqueta";
ALTER TABLE "fire_home" DROP COLUMN IF EXISTS "resultados_titulo";
ALTER TABLE "fire_home" DROP COLUMN IF EXISTS "resultados_acento";
ALTER TABLE "fire_home" DROP COLUMN IF EXISTS "resultados_bajada";
ALTER TABLE "fire_home" DROP COLUMN IF EXISTS "resultados_aviso";
ALTER TABLE "fire_home" DROP COLUMN IF EXISTS "resultados_cta_texto";
ALTER TABLE "fire_home" DROP COLUMN IF EXISTS "resultados_cta_enlace";
ALTER TABLE "fire_home" DROP COLUMN IF EXISTS "consultas_etiqueta";
ALTER TABLE "fire_home" DROP COLUMN IF EXISTS "consultas_titulo";
ALTER TABLE "fire_home" DROP COLUMN IF EXISTS "consultas_acento";
ALTER TABLE "fire_home" DROP COLUMN IF EXISTS "consultas_bajada";
ALTER TABLE "fire_home" DROP COLUMN IF EXISTS "fundadoras_etiqueta";
ALTER TABLE "fire_home" DROP COLUMN IF EXISTS "fundadoras_titulo";
ALTER TABLE "fire_home" DROP COLUMN IF EXISTS "fundadoras_acento";
ALTER TABLE "fire_home" DROP COLUMN IF EXISTS "fundadoras_bajada";
ALTER TABLE "fire_home" DROP COLUMN IF EXISTS "fundadoras_cta_texto";
ALTER TABLE "fire_home" DROP COLUMN IF EXISTS "fundadoras_cta_enlace";
ALTER TABLE "fire_home" DROP COLUMN IF EXISTS "cierre_etiqueta";
ALTER TABLE "fire_home" DROP COLUMN IF EXISTS "cierre_titulo";
ALTER TABLE "fire_home" DROP COLUMN IF EXISTS "cierre_acento";
ALTER TABLE "fire_home" DROP COLUMN IF EXISTS "cierre_bajada";
ALTER TABLE "fire_home" DROP COLUMN IF EXISTS "cierre_cta_texto";
ALTER TABLE "fire_home" DROP COLUMN IF EXISTS "cierre_cta_enlace";
DROP TYPE IF EXISTS "public"."enum_fire_home_resultados_items_estado";

COMMIT;
