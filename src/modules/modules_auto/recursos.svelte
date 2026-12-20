<!-- File created automatically by Codiquest Converter, do not modify because changes may be lost -->
<script>
  import Page from '$lib/templates/Page.svelte';
  import File from '$lib/components/File.svelte';
</script>

<Page>
  <p>
    Los recursos son enlaces externos a Codiquest que pueden ser de utilidad en cada página para
    complementar lo que se trata de enseñar. En la versión manual, a la hora de crear módulos
    nuevos, veíamos que, añadiendo la variable (o constante) <code>resources</code> dentro de la
    plantilla de <code>Page</code>, se creaba una segunda pestaña con un listado de enlaces.
  </p>
  <p>
    Para que esto se pueda realizar mediante el procesamiento de Markdown, se ha ideado que, dentro
    de cada sección (<code>#</code>), puede haber un subbloque (<code>##</code>) llamado
    <strong>Recursos</strong>
    o <strong>Resources</strong> que únicamente debe contener un
    <strong>listado de enlaces</strong>, tal y como se muestra a continuación.
  </p>
  <!-- prettier-ignore -->
  <File icon="markdown" route="src,raw,demo" name="test.md" codeLang="markdown">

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
