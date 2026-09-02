export const PROJECTS = [
  {
    id: 'ejemplo-web',
    title: 'Nombre del proyecto',
    description: 'Una o dos frases sobre qué resuelve.',
    stack: ['React', 'Node.js'],
    type: 'web',          // 'web' | 'flutter-web' | 'video' | 'download'
    demoUrl: 'https://mi-proyecto.vercel.app', // solo si type es 'web' o 'flutter-web'
    repoUrl: 'https://github.com/tuusuario/proyecto',
    downloadUrl: null,    // .apk, .jar, instalador, etc
    videoUrl: null,       // mp4 o gif corto
    thumbnail: null,
  },
  // {
  //   id: 'app-flutter-movil',
  //   title: 'App móvil de ejemplo',
  //   description: 'Qué hace la app.',
  //   stack: ['Flutter', 'Dart', 'Firebase'],
  //   type: 'video',
  //   demoUrl: null,
  //   repoUrl: 'https://github.com/tuusuario/app',
  //   downloadUrl: 'https://github.com/tuusuario/app/releases/latest',
  //   videoUrl: '/media/app-flutter.mp4',
  //   thumbnail: '/media/app-flutter-thumb.png',
  // },
];