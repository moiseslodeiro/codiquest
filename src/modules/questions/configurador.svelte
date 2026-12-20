<!-- File created automatically by Codiquest Converter, do not modify because changes may be lost -->
<script>
  import Code from '#lib/components/Code.svelte';
  import Page from '#lib/templates/Page.svelte';
</script>

<Page>
  <p>
    Esta parte es teórica y se muestra con capturas, pero conviene explicar cómo funciona el
    configurador de cuestionarios/tests (a pesar de que es bastante intuitivo). Si un módulo tiene
    contenido en la constante <code>questions</code>, automáticamente se habilita el apartado de
    <em>Cuestionarios</em>. Si hacemos clic en él, veremos algo similar a esto (adaptado, por
    supuesto, a cada módulo):
  </p>
  <!-- prettier-ignore -->
  <Code codeLang="Browser">
&lt;ModalImage src="img/install/05.png" alignment="center" width="" alt="Muestra" modal="false" /&gt;
</Code>
  <h2>(1) Personalizar</h2>
  <p>
    En este apartado, podremos personalizar cómo queremos hacer nuestros tests (3), seleccionando de
    manera manual aquellas preguntas que queramos repasar o realizar e, incluso, configurar si
    queremos disponer de un tiempo límite en horas y minutos. Además, tendremos la posibilidad de
    mostrar o no las respuestas correctas.
  </p>
  <!-- prettier-ignore -->
  <Code codeLang="Browser">
&lt;ModalImage src="img/install/06.png" alignment="center" width="" alt="Muestra" modal="false" /&gt;
</Code>
  <hr />
  <h2>(2) Modo aleatorio</h2>
  <p>
    El modo aleatorio es incluso más fácil de configurar: solo debes acceder a dicha sección,
    configurar el número de preguntas aleatorias que quieres que tenga tu cuestionario, marcar el
    tiempo (opcional) y ¡listo! 🎉 (Y darle al botón de empezar, claro...).
  </p>
  <!-- prettier-ignore -->
  <Code codeLang="Browser">
&lt;ModalImage src="img/install/07.png" alignment="center" width="" alt="Muestra" modal="false" /&gt;
</Code>
  <hr />
  <h2>Demo</h2>
  <p>
    Una vez dentro, solo tendrás que completar las preguntas y, una vez que hayas finalizado, darle
    al botón de comprobar el resultado. 😀
  </p>
  <!-- prettier-ignore -->
  <Code codeLang="Browser">
&lt;ModalImage src="img/install/08.png" alignment="center" width="" alt="Muestra" modal="false" /&gt;
</Code>
  <p>Vaya... creo que debo estudiar más para la próxima vez. 😮‍💨</p>
</Page>

<style>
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
