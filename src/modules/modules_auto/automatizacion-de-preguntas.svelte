<!-- File created automatically by Codiquest Converter, do not modify because changes may be lost -->
<script>
  import Page from '$lib/templates/Page.svelte';
  import File from '$lib/components/File.svelte';
  import { base } from '$lib/services/paths.js';
</script>

<Page>
  <p>
    Hace un par de niveles, vimos <a
      href="{base}/modules_auto/creando-un-modulo-automatizado"
      class="link link-primary internal"
    >
      Creando un módulo automatizado
    </a>, donde se explicaba el uso de la herramienta <code>module.js</code> para automatizar la
    creación de módulos basados en Markdown (lo que hemos visto hasta ahora, vamos). Pero, ¿qué hay
    de las preguntas y de la constante <code>questions</code>? Pues... ¡Sorpresa! 🥳 También hay un
    conversor, aunque funciona de manera algo diferente.
  </p>
  <p>
    Vamos a partir del siguiente bloque de código, un fichero que llamaremos <code>demo.md</code>,
    para, primero, explicar la estructura de las preguntas y, después, ver cómo hacer uso de la
    herramienta de conversión automática.
  </p>
  <!-- prettier-ignore -->
  <File icon="markdown" route="src,raw" name="demo.md" codeLang="markdown">
---
# Demo test
---
¿De qué color es el caballo blanco de Santiago?
[] Estilo unicornio con mechas rosas
[] Negro
[x] Blanco
---
¿A qué se debe la lluvia?
[x] A la condensación
[x] A la presión atmosférica
[x] A la humedad atmosférica
[] Nadie sabe por qué llueve
---
Este es el texto de descripción

```hcl
resource "google_compute_instance" "codivm" &#123;
  name         = "codivm"
  machine_type = "$e2$-micro"
  zone         = var.zone
  tags         = ["demo", "codi"]

  boot_disk &#123;
    initialize_params &#123;
      image = "debian-cloud/$debian-12$"
    &#125;
  &#125;

  network_interface &#123;
    network = "$default$"
    access_config &#123;&#125;
  &#125;
&#125;
```
</File>
  <h2>Bloques generales</h2>
  <p>
    Como puedes ver, el fichero se inicia con dos separaciones (que, normalmente, se traducirían
    como elementos <code>&lt;hr&gt;</code> en HTML) haciendo uso de <code>---</code>. Dentro de esta
    separación, tenemos el título:
  </p>
  <!-- prettier-ignore -->
  <File icon="markdown" route="src,raw" name="demo.md" codeLang="markdown">
---
</File>
</Page>

<style>
  code {
    font-family: 'Courier New', Courier, monospace;
    font-size: 0.9rem;
    background-color: #f5f5f5;
    padding: 0.2rem 0.4rem;
    border-radius: 4px;
  }
</style>
