-- APLICAR
-- Home reorganizada (27/12/2026): campos NUEVOS de "FIRE · Home". No modifica ni borra nada existente.
-- Generado con drizzle-kit (el mismo motor que usa Payload 3.85) comparando el esquema actual contra el nuevo,
-- y probado en un PostgreSQL local aislado. NO ejecutar en producción sin backup de Neon y autorización.

BEGIN;

CREATE TYPE "public"."enum_fire_home_resultados_items_estado" AS ENUM('disponible', 'en-desarrollo');
CREATE TABLE "fire_home_clientes_lista" (
	"_order" integer NOT NULL,
	"_parent_id" integer NOT NULL,
	"id" varchar PRIMARY KEY NOT NULL,
	"nombre" varchar,
	"logo_id" integer,
	"enlace" varchar
);
CREATE TABLE "fire_home_resultados_items" (
	"_order" integer NOT NULL,
	"_parent_id" integer NOT NULL,
	"id" varchar PRIMARY KEY NOT NULL,
	"titulo" varchar,
	"descripcion" varchar,
	"estado" "enum_fire_home_resultados_items_estado" DEFAULT 'disponible',
	"imagen_id" integer,
	"enlace" varchar
);
ALTER TABLE "fire_home" ADD COLUMN "especialidades_etiqueta" varchar DEFAULT 'Lo que hacemos';
ALTER TABLE "fire_home" ADD COLUMN "especialidades_titulo" varchar DEFAULT 'Una agencia.';
ALTER TABLE "fire_home" ADD COLUMN "especialidades_acento" varchar DEFAULT 'Cuatro especialidades conectadas.';
ALTER TABLE "fire_home" ADD COLUMN "especialidades_bajada" varchar DEFAULT 'Publicidad, estrategia, tecnología y datos trabajando juntos para que cada acción empuje el mismo objetivo: que tu negocio crezca.';
ALTER TABLE "fire_home" ADD COLUMN "especialidades_cta_texto" varchar DEFAULT 'Ver todos los servicios';
ALTER TABLE "fire_home" ADD COLUMN "especialidades_cta_enlace" varchar DEFAULT '/servicios';
ALTER TABLE "fire_home" ADD COLUMN "clientes_etiqueta" varchar DEFAULT 'Clientes';
ALTER TABLE "fire_home" ADD COLUMN "clientes_titulo" varchar DEFAULT 'Marcas que confían en Bravas.';
ALTER TABLE "fire_home" ADD COLUMN "clientes_bajada" varchar DEFAULT '';
ALTER TABLE "fire_home" ADD COLUMN "resultados_etiqueta" varchar DEFAULT 'Trabajo real';
ALTER TABLE "fire_home" ADD COLUMN "resultados_titulo" varchar DEFAULT 'De la estrategia';
ALTER TABLE "fire_home" ADD COLUMN "resultados_acento" varchar DEFAULT 'a los resultados.';
ALTER TABLE "fire_home" ADD COLUMN "resultados_bajada" varchar DEFAULT 'Esto es lo que hacemos todos los días en Bravas. Para cuidar la información de nuestros clientes, las vistas son ilustrativas.';
ALTER TABLE "fire_home" ADD COLUMN "resultados_aviso" varchar DEFAULT 'Vista ilustrativa: demostración sin datos reales de clientes.';
ALTER TABLE "fire_home" ADD COLUMN "resultados_cta_texto" varchar DEFAULT 'Hablemos de tu proyecto';
ALTER TABLE "fire_home" ADD COLUMN "resultados_cta_enlace" varchar DEFAULT '/contacto';
ALTER TABLE "fire_home" ADD COLUMN "consultas_etiqueta" varchar DEFAULT 'Nuestro diferencial';
ALTER TABLE "fire_home" ADD COLUMN "consultas_titulo" varchar DEFAULT 'No alcanza con generar consultas.';
ALTER TABLE "fire_home" ADD COLUMN "consultas_acento" varchar DEFAULT 'Hay que convertirlas en ventas.';
ALTER TABLE "fire_home" ADD COLUMN "consultas_bajada" varchar DEFAULT 'Acompañamos el recorrido completo, desde el primer anuncio hasta la venta, para detectar dónde se pierden oportunidades.';
ALTER TABLE "fire_home" ADD COLUMN "fundadoras_etiqueta" varchar DEFAULT 'Nosotros';
ALTER TABLE "fire_home" ADD COLUMN "fundadoras_titulo" varchar DEFAULT 'Las personas';
ALTER TABLE "fire_home" ADD COLUMN "fundadoras_acento" varchar DEFAULT 'detrás de Bravas.';
ALTER TABLE "fire_home" ADD COLUMN "fundadoras_bajada" varchar DEFAULT 'Bravas nació de la experiencia de sus fundadoras en planificación estratégica, medios digitales y publicidad tradicional. Cada estrategia parte de tu negocio, no de una fórmula.';
ALTER TABLE "fire_home" ADD COLUMN "fundadoras_cta_texto" varchar DEFAULT 'Conocé al equipo';
ALTER TABLE "fire_home" ADD COLUMN "fundadoras_cta_enlace" varchar DEFAULT '/nosotros';
ALTER TABLE "fire_home" ADD COLUMN "cierre_etiqueta" varchar DEFAULT 'Empecemos';
ALTER TABLE "fire_home" ADD COLUMN "cierre_titulo" varchar DEFAULT '¿Hacemos crecer';
ALTER TABLE "fire_home" ADD COLUMN "cierre_acento" varchar DEFAULT 'tu negocio?';
ALTER TABLE "fire_home" ADD COLUMN "cierre_bajada" varchar DEFAULT 'Contanos qué necesitás y te respondemos dentro de las 24 horas hábiles.';
ALTER TABLE "fire_home" ADD COLUMN "cierre_cta_texto" varchar DEFAULT 'Contanos sobre tu negocio';
ALTER TABLE "fire_home" ADD COLUMN "cierre_cta_enlace" varchar DEFAULT '/contacto';
ALTER TABLE "fire_home_clientes_lista" ADD CONSTRAINT "fire_home_clientes_lista_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
ALTER TABLE "fire_home_clientes_lista" ADD CONSTRAINT "fire_home_clientes_lista_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."fire_home"("id") ON DELETE cascade ON UPDATE no action;
ALTER TABLE "fire_home_resultados_items" ADD CONSTRAINT "fire_home_resultados_items_imagen_id_media_id_fk" FOREIGN KEY ("imagen_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
ALTER TABLE "fire_home_resultados_items" ADD CONSTRAINT "fire_home_resultados_items_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."fire_home"("id") ON DELETE cascade ON UPDATE no action;
CREATE INDEX "fire_home_clientes_lista_order_idx" ON "fire_home_clientes_lista" USING btree ("_order");
CREATE INDEX "fire_home_clientes_lista_parent_id_idx" ON "fire_home_clientes_lista" USING btree ("_parent_id");
CREATE INDEX "fire_home_clientes_lista_logo_idx" ON "fire_home_clientes_lista" USING btree ("logo_id");
CREATE INDEX "fire_home_resultados_items_order_idx" ON "fire_home_resultados_items" USING btree ("_order");
CREATE INDEX "fire_home_resultados_items_parent_id_idx" ON "fire_home_resultados_items" USING btree ("_parent_id");
CREATE INDEX "fire_home_resultados_items_imagen_idx" ON "fire_home_resultados_items" USING btree ("imagen_id");

COMMIT;
