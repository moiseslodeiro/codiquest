<!-- File created automatically by Codiquest Converter, do not modify because changes may be lost -->
<script>
  import Code from '$lib/components/Code.svelte';
  import Page from '$lib/templates/Page.svelte';
  import File from '$lib/components/File.svelte';
  import { base } from '$lib/services/paths.js';
</script>

<Page>
  <p>
    Aunque ya se explicó en el apartado de <a
      href="{base}/components/componentes-message"
      class="link link-primary internal"
    >
      componentes
    </a>, los bloques de notificaciones forman parte de la estructura del lenguaje Markdown
    extendido por GitHub y sirven para mostrar cuadros de diálogo con un mensaje. En este caso, no
    haremos uso de un bloque HTML, sino que lo pondremos directamente con Markdown.
  </p>
  <p>Toma como ejemplo este fichero Markdown:</p>
  <!-- prettier-ignore -->
  <File icon="markdown" route="src,foo" name="test.md" codeLang="markdown">
¡Ahora veremos cómo funcionan estos mensajes!

&gt; [!TIP]
&gt; Este es un mensaje de tipo TIP

&gt; [!NOTE]
&gt; Este es un mensaje de tipo NOTE

&gt; [!IMPORTANT]
&gt; Este es un mensaje de tipo IMPORTANT

&gt; [!WARNING]
&gt; Este es un mensaje de tipo WARNING

&gt; [!CAUTION]
&gt; Este es un mensaje de tipo CAUTION
</File>
  <p>El resultado, al ser procesado, sería:</p>
  <hr />
  <!-- prettier-ignore -->
  <Code codeLang="Browser">
¡Ahora veremos cómo funcionan estos mensajes!

&gt; [!TIP]
&gt; Este es un mensaje de tipo TIP

&gt; [!NOTE]
&gt; Este es un mensaje de tipo NOTE

&gt; [!IMPORTANT]
&gt; Este es un mensaje de tipo IMPORTANT

&gt; [!WARNING]
&gt; Este es un mensaje de tipo WARNING

&gt; [!CAUTION]
&gt; Este es un mensaje de tipo CAUTION
</Code>
  <hr />
  <p>
    Cabe destacar que estos componentes, tal y como se mencionó, son compatibles con el Markdown de
    GitHub, y su diseño es muy similar, por lo que no habrá problemas a la hora de utilizarlos en tu
    página y de que, al mismo tiempo, se vean bien en GitHub.
  </p>
</Page>

<style>
  hr {
    margin: 10px 0 10px 0;
    clear: both;
  }
</style>
