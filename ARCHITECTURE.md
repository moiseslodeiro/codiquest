# Arquitectura de Codiquest

Codiquest es una aplicación estática de SvelteKit que convierte contenido Markdown en
módulos interactivos con páginas, niveles y cuestionarios. Este documento describe la
estructura actual, la estructura objetivo y las reglas que mantienen el código fácil de
cambiar.

## Principios

- Una decisión vive en un solo lugar. Si dos archivos calculan lo mismo, uno de los dos
  sobra.
- El dominio es JavaScript puro. Las funciones que navegan entre niveles, resuelven
  preguntas o arman el catálogo no conocen Svelte ni SvelteKit.
- Las rutas y los componentes son capas delgadas: cargan datos, delegan la lógica y
  pintan.
- El contenido Markdown es la fuente. Los archivos de `src/modules/` son salida generada
  por `tools/`.
- Los cambios de estructura van en commits separados de los cambios de comportamiento.
- Cada unidad se cierra con tests, lint y build en verde.

## Capas y reglas de dependencia

```
routes/ + components/ + templates/     presentación
              │
              ▼
services/                              carga de módulos, búsqueda, sanitizado
              │
              ▼
domain/                                lógica pura y testeable
```

- `domain/` no importa `svelte`, `$app`, `$lib/components`, `$lib/templates` ni
  `$lib/services`.
- `services/` puede importar `domain/` y las APIs del entorno (`$app`, `import.meta.glob`).
- La presentación importa `domain/` y `services/`.
- `tools/lib/` es código Node puro para parsear y renderizar Markdown. No importa
  componentes de `src/lib/`.
- `src/modules/**` es contenido generado. No se edita a mano: se regenera con
  `pnpm module:all`, `pnpm convert:all` o `pnpm build:doc`.

## Mapa de carpetas objetivo

```
src/
  lib/
    domain/        lógica pura: navegación, catálogo, preguntas
    services/      adaptadores con efectos: carga de módulos, sanitizado
    components/    UI reutilizable
    templates/     plantillas de nivel (Choose, FillCode, Page, Test)
    partials/      trozos de layout
    utils/         utilidades sin dominio
  routes/          entrada de SvelteKit, delgada
  modules/         contenido generado
tools/
  lib/             parser y renderer puros
  module.js        CLI: Markdown a módulo
  convert.js       CLI: preguntas Markdown a questions.auto.js
  newmodule.js     CLI: esqueleto manual
```

## Flujo de contenido

1. `docs/*.md` se convierte en módulos con `tools/module.js`.
2. `src/raw/**/*.questions.md` se convierte en preguntas con `tools/convert.js`.
3. El generador escribe `src/modules/<modulo>.js`, `levels.auto.js`, `questions.auto.js`,
   `+page.js` y las páginas `.svelte`.
4. `svelte.config.js` calcula las rutas de prerender a partir de esos archivos.
5. En tiempo de ejecución, las rutas cargan el módulo y sus páginas con importaciones
   dinámicas.

## Invariantes

1. El dominio no depende del framework. Un test de frontera revisa los imports de
   `src/lib/domain/`.
2. Cada hecho tiene una fuente de verdad. El generador produce los módulos y
   `svelte.config.js` no debería re-implementar su parsing (pendiente en el roadmap).
3. La navegación entre niveles se calcula en `src/lib/domain/navigation.js`.
4. Los tests fijan el comportamiento observable antes de mover código.
5. Los archivos de `src/modules/` se reconocen por su cabecera de generación. El lint
   ignora los warnings de plantilla generada y conserva los errores reales.

## Seguridad

La aplicación es estática y no tiene backend ni autenticación. Los límites de confianza
reales están en el contenido y en el build:

- **Markdown a HTML**: el contenido Markdown admite HTML y se renderiza con `{@html}`.
  `src/lib/utils/sanitize.js` limpia con expresiones regulares y la dependencia
  `sanitize-html` está instalada pero sin usar. Las expresiones regulares no cubren
  manejadores sin comillas, URLs `javascript:` ni etiquetas peligrosas como `<iframe>` o
  `<style>`. Objetivo: servicio de sanitizado con lista blanca y tests de regresión.
- **Importaciones dinámicas**: varias rutas importan módulos con el parámetro `tech` de la
  URL y `@vite-ignore`. Objetivo: centralizar la carga en un servicio con un mapa
  explícito de módulos permitidos.
- **Parsing en build**: `svelte.config.js` lee `levels.auto.js` y `questions.auto.js` con
  regex y `Function`. Objetivo: consumir un manifiesto JSON generado por las herramientas.

## Glosario

- **Módulo**: unidad de contenido con metadatos (`moduleInfo`), niveles y preguntas.
- **Nivel**: entrada del array `levels`. Puede apuntar a una página, a otro módulo o a
  una pregunta.
- **Página**: archivo `.svelte` dentro de la carpeta del módulo.
- **Subpágina**: página anidada con ruta `pagina/subpagina`.
- **Pregunta**: elemento del array `questions` con tipo `Choose` o `FillCode`.
- **Test**: cuestionario que agrupa preguntas, sea personalizado o aleatorio.
- **`tech` / `path`**: nombre del módulo en la URL.
- **`slug`**: identificador de una sección convertida en página.
- **`labels`**: etiquetas de un nivel.
- **`resources`**: enlaces de apoyo de una página o pregunta.
- **`moduleInfo`**: metadatos del módulo (`title`, `shortDescription`, `public`,
  `linksTo`, `image`, `tags`, `isNew`).
- **Generado**: archivo bajo `src/modules/` producido por las herramientas.

## Roadmap de refactorización

1. Documento de arquitectura y dominio de navegación con tests.
2. Herramientas: extraer los parsers (hecho) y los renderers (pendiente) de `tools/module.js`
   y `tools/convert.js` a `tools/lib/`, con tests unitarios y CLIs delgadas.
3. Servicio de carga de módulos y búsqueda: centralizar importaciones dinámicas y
   `import.meta.glob`, y sacar el filtrado de `Search.svelte` a una función pura.
4. Manifiesto de build: generar un manifiesto por módulo para que `svelte.config.js`
   deje de leer JavaScript con regex y `Function`.
5. Lógica de cuestionarios fuera de las plantillas: puntuación, tiempo y selección de
   preguntas como funciones puras.
6. Higiene del generador: importar solo los componentes usados, compartir estilos y
   formatear la salida para retirar los overrides de ESLint (hecho).
7. Aplicar `unslop-anything` al refactorizar componentes de UI, sin mezclar cambios
   visuales con cambios estructurales.
8. Seguridad: sustituir el sanitizado por regex por `sanitize-html` con lista blanca y
   tests de casos de bypass; validar el parámetro de módulo antes de importarlo.
