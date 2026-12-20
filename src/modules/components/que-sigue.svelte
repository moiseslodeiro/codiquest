<!-- File created automatically by Codiquest Converter, do not modify because changes may be lost -->
<script>
  import Alert from '$lib/components/Alert.svelte';
  import Code from '$lib/components/Code.svelte';
  import Message from '$lib/components/Message.svelte';
  import ModalImage from '$lib/components/ModalImage.svelte';
  import Page from '$lib/templates/Page.svelte';
  import File from '$lib/components/File.svelte';
  import Browser from '$lib/components/Browser.svelte';
  import { base } from '$app/paths';
</script>

<Page
  ><p>
    Ahora que ya sabes cómo funciona todo a bajo nivel, ¿qué tal si nos ahorramos unos minutos
    montando toda la estructura, buscando componentes, añadiéndolos, probando, enlazando, etc.? 😜
    Desde aquí podemos dar dos saltos:
  </p>
  <ul>
    <li>
      Añadir <a href="{base}/questions" class="link link-primary internal"
        >preguntas de tipo cuestionario</a
      >
      a nuestra constante <code>questions</code>.
    </li>
    <li>
      Crear módulos de contenido <a href="{base}/modules_auto" class="link link-primary internal"
        >automatizados con Markdown</a
      > en Codiquest.
    </li>
  </ul>
</Page>

<style>
  ul,
  ol {
    padding-left: 1.5rem;
    margin-left: 0;
    margin-bottom: 10px;
  }

  ul > li,
  ol > li {
    #list-style-position: inside;
  }

  ol > li {
    list-style-type: decimal-leading-zero;
  }

  ul {
    list-style-type: disc;
    margin-bottom: 10px;
  }

  ul ul {
    padding-left: 1.25rem;
    list-style-type: circle;
  }

  ul ul ul {
    padding-left: 1.25rem;
    list-style-type: square;
  }

  ul ul ul ul {
    padding-left: 1.25rem;
    list-style-type: disc;
  }

  hr {
    margin: 10px 0 10px 0;
    clear: both;
  }

  code {
    font-family: 'Courier New', Courier, monospace;
    font-size: 0.9rem;
    background-color: #f5f5f5;
    padding: 0.2rem 0.4rem;
    border-radius: 4px;
  }
</style>
