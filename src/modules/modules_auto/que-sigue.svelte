<!-- File created automatically by Codiquest Converter, do not modify because changes may be lost -->
<script>
  import ModalImage from '$lib/components/ModalImage.svelte';
  import Page from '$lib/templates/Page.svelte';
  import { base } from '$lib/services/paths.js';
</script>

<Page>
  <p>
    <ModalImage src="img/codi/codi.webp" alignment="left" width="" alt="Codi" modal="false" /> Lo más
    importante ya ha pasado: ya sabes cómo crear módulos manualmente, entiendes cómo funcionan los componentes
    e, incluso, ¡sabes cómo automatizar su creación! ¿Qué te parece si ahora
    <a href="{base}/docs/personalizando-codiquest" class="link link-primary internal">
      personalizamos un poco la página
    </a>? Será un módulo muy breve que nos dirá dónde cambiar el logotipo y el título, y dónde
    modificar la sección de <code>Acerca de</code> para que puedas usar la plataforma con tu propia imagen.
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
