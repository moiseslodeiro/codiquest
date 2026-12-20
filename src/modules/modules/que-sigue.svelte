<!-- File created automatically by Codiquest Converter, do not modify because changes may be lost -->
<script>
  import ModalImage from '$lib/components/ModalImage.svelte';
  import Page from '$lib/templates/Page.svelte';
  import { base } from '$lib/services/paths.js';
</script>

<Page>
  <ModalImage
    src="img/codi/wink.webp"
    alignment="left"
    width="w-1/5"
    alt="Codi Teacher"
    modal="false"
  />

  <p><strong>¡Wow!</strong> ¡Ese módulo pinta muy bien!</p>
  <p>
    Ahora, es el momento de dar un paso adelante y de echarle un vistazo a los <a
      href="{base}/components/"
      class="link link-primary internal"
    >
      componentes
    </a>
    de Codiquest. Seguiremos con el ejemplo de <code>dummy</code>, pero explicando de una forma
    práctica cómo sacarle partido a nuestro módulo.
  </p>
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
