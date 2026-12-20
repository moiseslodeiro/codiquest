<!-- File created automatically by Codiquest Converter, do not modify because changes may be lost -->
<script>
  import Page from '#lib/templates/Page.svelte';
  import { resolve } from '$app/paths';
</script>

<Page>
  <p>
    Ahora que ya sabes cómo funciona todo a bajo nivel, ¿qué tal si nos ahorramos unos minutos
    montando toda la estructura, buscando componentes, añadiéndolos, probando, enlazando, etc.? 😜
    Desde aquí podemos dar dos saltos:
  </p>
  <ul>
    <li>
      Añadir <a href={resolve('/questions')} class="link link-primary internal">
        preguntas de tipo cuestionario
      </a>
      a nuestra constante <code>questions</code>.
    </li>
    <li>
      Crear módulos de contenido <a
        href={resolve('/modules_auto')}
        class="link link-primary internal"
      >
        automatizados con Markdown
      </a> en Codiquest.
    </li>
  </ul>
</Page>

<style>
  ul {
    padding-left: 1.5rem;
    margin-left: 0;
    margin-bottom: 10px;
  }

  ul {
    list-style-type: disc;
    margin-bottom: 10px;
  }

  code {
    font-family: 'Courier New', Courier, monospace;
    font-size: 0.9rem;
    background-color: #f5f5f5;
    padding: 0.2rem 0.4rem;
    border-radius: 4px;
  }
</style>
