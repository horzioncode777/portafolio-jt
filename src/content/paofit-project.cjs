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
 learning: text('Trabajé en la interfaz con React y Vite, la API con Node.js y Express y la persistencia con PostgreSQL. Integré validación de formularios, registro del consentimiento y controles para evitar envíos duplicados, además de preparar la publicación en Render y la conexión con Neon.', 'I built the interface with React and Vite, the API with Node.js and Express, and persistence with PostgreSQL. I integrated form validation, consent records and duplicate-submission controls, and prepared deployment on Render with a Neon connection.'),
 stack: ['React', 'JavaScript', 'Vite', 'Node.js', 'Express', 'PostgreSQL', 'Render', 'Neon'],
 context: text('DESARROLLO FULL STACK · FITNESS & WELLNESS', 'FULL STACK DEVELOPMENT · FITNESS & WELLNESS')
};
text('Visitar la página web de Paofit (abre en otra pestaña)', 'Visit the Paofit website (opens in a new tab)');
text('Capturas de Paofit · Fitness & Wellness', 'Screenshots of Paofit · Fitness & Wellness');
text('Movimiento y bienestar.', 'Movement and wellness.');
module.exports = { project, detail, translations };
