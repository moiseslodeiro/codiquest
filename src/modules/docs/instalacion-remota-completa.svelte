<!-- File created automatically by Codiquest Converter, do not modify because changes may be lost -->
<script>
  import Page from '#lib/templates/Page.svelte';
</script>

<Page>
  <p>
    Creo que este puede ser el apartado más corto de todos, pero, ¿sabías que es posible utilizar
    Codiquest sin necesidad de clonar el repositorio en local? Esto es gracias a que GitHub incluye
    un editor de código.
  </p>
  <p>Basta con:</p>
  <ol>
    <li>Hacer un <em>fork</em> del repositorio y copiarlo a tu cuenta de usuario.</li>
    <li>
      Una vez dentro, presiona la tecla <code>.</code> para abrir el editor en línea (esto te
      llevará al dominio <code>github.dev</code>).
    </li>
    <li>Realiza los cambios que quieras.</li>
    <li>
      Ejecuta el <em>workflow</em> para publicar los cambios, ya sea de forma manual o automática,
      mediante la rama <code>publish</code>.
    </li>
  </ol>
</Page>

<style>
  ol {
    padding-left: 1.5rem;
    margin-left: 0;
    margin-bottom: 10px;
  }

  ol > li {
    list-style-type: decimal-leading-zero;
  }

  code {
    font-family: 'Courier New', Courier, monospace;
    font-size: 0.9rem;
    background-color: #f5f5f5;
    padding: 0.2rem 0.4rem;
    border-radius: 4px;
  }
</style>
