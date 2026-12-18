const translations = {};
const text = (es, en) => { translations[es] = en; return es; };
const project = {
 id: 'paofit', name: 'Paofit · Fitness & Wellness',
 type: text('PLATAFORMA WEB · BIENESTAR', 'WEB PLATFORM · WELLNESS'),
 description: text('Plataforma de Paola Delgado para descubrir clases de Zumba, Zumba Gold y entrenamiento personalizado. Reúne programas, galería, horarios y solicitudes de reserva en una experiencia web adaptable a móvil y escritorio.', 'Paola Delgado’s platform for discovering Zumba, Zumba Gold and personal training. It brings together programs, a gallery, schedules and booking requests in a responsive web experience.'),
 tags: ['React', 'Node.js', 'PostgreSQL'],
 image: 'assets/paofit-app.png',
 alt: text('Paofit: página de inicio de Paola Delgado con clases de Zumba y programas de bienestar', 'Paofit: Paola Delgado’s home page with Zumba classes and wellness programs'),
 width: 1265, height: 712,
 url: 'https://paofitandwellness.com/',
 logo: 'assets/paofit-logo.svg'
};
const detail = {
 project, id: project.id, aliases: [], banner: 'paofit-banner',
 label: project.type,
 headline: text('Paofit.<br>Movimiento y bienestar.', 'Paofit.<br>Movement and wellness.'),
 subtitle: text('Paola Delgado · Zumba · Entrenamiento personalizado', 'Paola Delgado · Zumba · Personal training'),
 heading: text('Una web que conecta personas con el movimiento.', 'A website connecting people with movement.'),
 description: text('Desarrollé la plataforma web de Paola Delgado Fitness & Wellness para presentar sus clases y programas de bienestar. El sitio combina una identidad visual en tonos oliva y dorado con páginas de servicios, galería y canales de contacto, facilitando que cada visitante encuentre una actividad acorde con sus intereses.', 'I developed the Paola Delgado Fitness & Wellness web platform to showcase her classes and wellness programs. The site combines an olive-and-gold visual identity with service pages, a gallery and contact channels, helping visitors find an activity that matches their interests.'),
 features: [
  text('Explorar clases de Zumba, Zumba Gold, Zumba Kids y entrenamiento personalizado.', 'Explore Zumba, Zumba Gold, Zumba Kids and personal training.'),
  text('Consultar horarios y disponibilidad, y solicitar clases o reservas.', 'Check schedules and availability, and request classes or bookings.'),
  text('Consultar la galería y enviar consultas desde un formulario conectado a PostgreSQL.', 'Browse the gallery and send inquiries through a form connected to PostgreSQL.'),
  text('Gestionar consultas y mensajes desde un panel de administración.', 'Manage inquiries and messages through an administration panel.')
 ],
 learning: text('Trabajé en la interfaz con React y Vite, la API con Node.js y Express y la persistencia con PostgreSQL. Integré validación de formularios, registro del consentimiento y controles para evitar envíos duplicados, además del despliegue de la plataforma en Amazon Web Services (AWS).', 'I built the interface with React and Vite, the API with Node.js and Express, and persistence with PostgreSQL. I integrated form validation, consent records and duplicate-submission controls, and deployed the platform on Amazon Web Services (AWS).'),
 stack: ['React', 'JavaScript', 'Vite', 'Node.js', 'Express', 'PostgreSQL', 'AWS'],
 context: text('DESARROLLO FULL STACK · FITNESS & WELLNESS', 'FULL STACK DEVELOPMENT · FITNESS & WELLNESS')
};
text('Visitar la página web de Paofit (abre en otra pestaña)', 'Visit the Paofit website (opens in a new tab)');
text('Capturas de Paofit · Fitness & Wellness', 'Screenshots of Paofit · Fitness & Wellness');
text('Movimiento y bienestar.', 'Movement and wellness.');
const gallery = [
 [project.image, project.alt],
 ['assets/paofit-gallery/01-programas.webp', text('Inicio · Catálogo de clases y entrenamiento', 'Home · Class and training catalog')],
 ['assets/paofit-gallery/02-inclusivos.webp', text('Inicio · Programas inclusivos y acompañamiento', 'Home · Inclusive programs and support')],
 ['assets/paofit-gallery/04-sobre-mi.webp', text('Sobre mí · Presentación de Paola Delgado', 'About · Introducing Paola Delgado')],
 ['assets/paofit-gallery/05-certificaciones.webp', text('Sobre mí · Carrusel de certificaciones', 'About · Certification carousel')],
 ['assets/paofit-gallery/06-zumba.webp', text('Zumba · Presentación de las clases', 'Zumba · Class introduction')],
 ['assets/paofit-gallery/07-zumba-gold.webp', text('Zumba Gold · Baile y movilidad para personas mayores', 'Zumba Gold · Dance and mobility for older adults')],
 ['assets/paofit-gallery/08-zumba-kids.webp', text('Zumba Kids · Música, juego y movimiento', 'Zumba Kids · Music, play and movement')],
 ['assets/paofit-gallery/09-entrenamiento.webp', text('Entrenamiento personalizado · Sesiones individuales', 'Personal training · Individual sessions')],
 ['assets/paofit-gallery/03-acompanamiento.webp', text('Programas inclusivos · Movimiento adaptado', 'Inclusive programs · Adapted movement')],
 ['assets/paofit-gallery/10-bienestar-integral.webp', text('Acompañamiento integral · Movimiento y autocuidado', 'Holistic support · Movement and self-care')],
 ['assets/paofit-gallery/11-clases-horarios.webp', text('Clases y horarios · Presentación de la agenda', 'Classes and schedules · Agenda introduction')],
 ['assets/paofit-gallery/12-agenda.webp', text('Agenda · Calendario y filtros por clase', 'Agenda · Calendar and class filters')],
 ['assets/paofit-gallery/13-reservas.webp', text('Reservas · Solicitud de una clase personalizada', 'Bookings · Personal class request')],
 ['assets/paofit-gallery/14-galeria.webp', text('Galería · Fotografías y videos por categoría', 'Gallery · Photos and videos by category')],
 ['assets/paofit-gallery/15-contacto.webp', text('Contacto · Canales de comunicación', 'Contact · Communication channels')],
 ['assets/paofit-gallery/16-formulario.webp', text('Contacto · Formulario de consultas', 'Contact · Inquiry form')]
];
module.exports = { project, detail, gallery, translations };
