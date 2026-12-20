import { questions } from './docs/questions.auto.js';

export const moduleInfo = {
  title: 'Instalación y Documentación',
  shortDescription:
    'Empecemos por el abc de Codiquest. ¿De qué va todo esto y cómo empiezo a crear contenido?',
  public: true,
  linksTo: 'docs',
  image: 'install/install_doc.webp',
  tags: ['modulos', 'componentes', 'tests', 'github', 'markdown']
};

export const levels = [
  {
    page: 'index'
  },
  {
    page: 'instalacion-en-local',
    title: 'Instalando Codiquest en local'
  },
  {
    module: 'modules',
    title: 'Módulos en Codiquest (creación manual)'
  },
  {
    module: 'components',
    title: 'Componentes en Codiquest'
  },
  {
    module: 'questions',
    title: 'Añadiendo preguntas a nuestro módulo en Codiquest'
  },
  {
    title: 'Módulos en Codiquest (automatización con Markdown)',
    module: 'modules_auto'
  },
  {
    title: 'Personalizando Codiquest',
    page: 'personalizando-codiquest'
  },
  {
    title: 'Publicando nuestro contenido en Github',
    page: 'publicando-la-build-en-github'
  },
  {
    title: 'Compilando y Publicación desde un Workflow',
    page: 'compilado-y-publicacion-workflows'
  },
  {
    title: 'Configurando Github Pages',
    page: 'configurando-github-pages'
  },
  {
    title: 'Instalando Codiquest en remoto (completa)',
    page: 'instalacion-remota-completa'
  },
  {
    title: 'Instalando Codiquest en remoto (parcial)',
    page: 'instalacion-remota-parcial'
  },
  {
    title: '¿Algo más?',
    page: 'algo-mas'
  }
];

export { questions };
