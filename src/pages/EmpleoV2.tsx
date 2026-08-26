import { ArrowUpRight, Briefcase, Check, Mail, MapPin } from 'lucide-react';
import { VideoHero } from '../components/ui/video-hero';
import { useSite } from '../lib/site-context';

const disciplines = [
  ['01', 'SAC', 'Electronic security', 'Seguridad electrónica'],
  ['02', 'MET', 'Networks & smart cities', 'Redes y ciudades inteligentes'],
  ['03', 'SIAC', 'Software & cybersecurity', 'Software y ciberseguridad'],
  ['04', 'UAS', 'Unmanned systems', 'Sistemas no tripulados'],
  ['05', 'PMO', 'Project delivery', 'Gerencia de proyectos'],
  ['06', 'FIELD', 'Technical operations', 'Operaciones técnicas'],
];

export const EmpleoV2 = () => {
  const { locale } = useSite();
  const es = locale === 'es';
  const subject = encodeURIComponent(es ? 'Quiero construir con Focus Ingeniería' : 'I want to build with Focus Ingeniería');
  const body = encodeURIComponent(es
    ? 'Hola equipo Focus,\n\nNombre:\nPerfil / disciplina:\nCiudad:\nLinkedIn o portafolio:\n\n¿Por qué quiero construir con Focus?\n\nAdjuntaré mi hoja de vida a este correo.'
    : 'Hello Focus team,\n\nName:\nProfile / discipline:\nCity:\nLinkedIn or portfolio:\n\nWhy do I want to build with Focus?\n\nI will attach my résumé to this email.');

  const principles = es ? [
    ['El campo primero', 'Diseñamos pensando en la instalación, el usuario y la operación real.'],
    ['Rigor sin ego', 'Preguntamos, documentamos, probamos y mejoramos en equipo.'],
    ['Responsabilidad completa', 'No entregamos tareas: respondemos por el resultado.'],
    ['Aprendizaje aplicado', 'La certificación importa cuando se convierte en mejor ingeniería.'],
  ] : [
    ['Field reality first', 'We design for installation, users and real-world operations.'],
    ['Rigor without ego', 'We ask, document, test and improve as a team.'],
    ['End-to-end ownership', 'We do not hand off tasks; we own outcomes.'],
    ['Applied learning', 'Certifications matter when they become better engineering.'],
  ];

  return (
    <div className="legacy-v2 employment-v2">
      <VideoHero
        videoSrc=""
        posterSrc="/media/project-security.webp"
        title={es ? 'Construya sistemas que sí llegan al mundo real.' : 'Build systems that make it into the real world.'}
        subtitle={es ? 'Buscamos personas técnicas, curiosas y responsables que quieran dejar infraestructura operando, no presentaciones archivadas.' : 'We look for technical, curious and accountable people who want to leave infrastructure operating—not presentations sitting in folders.'}
      >
        <a href="#talento" className="button-primary">{es ? 'Conocer el equipo' : 'Meet the team'} <ArrowUpRight /></a>
        <a href={`mailto:talento@focusingenieria.com?subject=${subject}&body=${body}`} className="button-secondary">{es ? 'Enviar perfil' : 'Send your profile'} <Mail /></a>
      </VideoHero>

      <section id="talento" className="internal-ledger-section">
        <header className="section-heading-technical compact">
          <div><span>01 / {es ? 'TALENTO' : 'TALENT'}</span><span>{es ? 'BUCARAMANGA · COLOMBIA' : 'BUCARAMANGA · COLOMBIA'}</span></div>
          <h2>{es ? 'Aquí la ingeniería se ve, se mide y se sostiene.' : 'Here, engineering is visible, measurable and built to last.'}</h2>
          <p>{es ? 'Trabajamos entre oficina, laboratorio y territorio. Cada proyecto conecta diseño, compras, software, instalación, pruebas, documentación y soporte.' : 'We work across the office, lab and field. Every project connects design, procurement, software, installation, testing, documentation and support.'}</p>
        </header>
        <div className="discipline-grid">
          {disciplines.map(([number, code, en, spanish]) => <div key={code}><span>{number}</span><strong>{code}</strong><p>{es ? spanish : en}</p></div>)}
        </div>
      </section>

      <section className="internal-split-section">
        <div>
          <span className="technical-label">02 / {es ? 'FORMA DE TRABAJAR' : 'HOW WE WORK'}</span>
          <h2>{es ? 'Buen criterio. Manos en la obra. Comunicación clara.' : 'Sound judgment. Hands-on work. Clear communication.'}</h2>
        </div>
        <ol>
          {principles.map(([title, text], index) => <li key={title}><span>0{index + 1}</span><div><h3>{title}</h3><p>{text}</p></div></li>)}
        </ol>
      </section>

      <section className="open-application">
        <div className="open-application-mark"><Briefcase /></div>
        <div>
          <span className="technical-label">03 / {es ? 'CONVOCATORIA ABIERTA' : 'OPEN APPLICATION'}</span>
          <h2>{es ? 'No publicamos vacantes vencidas para llenar una página.' : 'We do not publish expired roles just to fill a page.'}</h2>
          <p>{es ? 'Si su perfil encaja con nuestras disciplinas, envíenos una presentación breve y su hoja de vida. Cuando exista un reto real para su experiencia, nuestro equipo de talento se pondrá en contacto.' : 'If your profile fits our disciplines, send us a short introduction and your résumé. When a real challenge matches your experience, our talent team will reach out.'}</p>
          <ul>
            {[es ? 'Asunto claro con su disciplina' : 'A clear subject with your discipline', es ? 'Hoja de vida en PDF' : 'Résumé in PDF', es ? 'LinkedIn, GitHub o portafolio' : 'LinkedIn, GitHub or portfolio', es ? 'Ciudad y disponibilidad' : 'City and availability'].map((item) => <li key={item}><Check />{item}</li>)}
          </ul>
          <a href={`mailto:talento@focusingenieria.com?subject=${subject}&body=${body}`} className="button-primary">{es ? 'Presentar mi perfil' : 'Submit my profile'} <ArrowUpRight /></a>
          <p className="employment-location"><MapPin /> Bucaramanga, Santander · {es ? 'Proyectos en Colombia' : 'Projects across Colombia'}</p>
        </div>
      </section>
    </div>
  );
};
