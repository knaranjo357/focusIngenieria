import { useMemo, useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { VideoHero } from '../components/ui/video-hero';
import { useSite } from '../lib/site-context';

type FormState = {
  name: string;
  email: string;
  phone: string;
  organization: string;
  interest: string;
  message: string;
};

export const ContactoV2 = () => {
  const { locale } = useSite();
  const es = locale === 'es';
  const [prepared, setPrepared] = useState(false);
  const [form, setForm] = useState<FormState>({ name: '', email: '', phone: '', organization: '', interest: '', message: '' });
  const canSubmit = useMemo(() => form.name.trim().length > 2 && /\S+@\S+\.\S+/.test(form.email) && form.organization.trim().length > 1 && form.interest && form.message.trim().length > 15, [form]);

  const interests = es ? [
    ['SAC', 'Seguridad electrónica y centros de comando'],
    ['MET', 'Conectividad, movilidad y ciudades inteligentes'],
    ['SIAC', 'Software, nube, IA y ciberseguridad'],
    ['UAS', 'Drones, inspección y sistemas antidrones'],
    ['OTRO', 'Consultoría o reto multidisciplinario'],
  ] : [
    ['SAC', 'Electronic security and command centers'],
    ['MET', 'Connectivity, mobility and smart cities'],
    ['SIAC', 'Software, cloud, AI and cybersecurity'],
    ['UAS', 'Drones, inspection and counter-UAS systems'],
    ['OTRO', 'Consulting or multidisciplinary challenge'],
  ];

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!canSubmit) return;
    const subject = es ? `Consulta web · ${form.interest} · ${form.organization}` : `Website inquiry · ${form.interest} · ${form.organization}`;
    const body = es
      ? [`Nombre: ${form.name}`, `Correo: ${form.email}`, `Teléfono: ${form.phone || 'No indicado'}`, `Organización: ${form.organization}`, `Interés: ${form.interest}`, '', 'Reto / proyecto:', form.message].join('\n')
      : [`Name: ${form.name}`, `Email: ${form.email}`, `Phone: ${form.phone || 'Not provided'}`, `Organization: ${form.organization}`, `Interest: ${form.interest}`, '', 'Challenge / project:', form.message].join('\n');
    setPrepared(true);
    window.location.href = `mailto:contacto@focusingenieria.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <div className="legacy-v2 contact-v2">
      <VideoHero
        videoSrc=""
        posterSrc="/media/project-cameras.webp"
        title={es ? 'Ponga el reto sobre la mesa.' : 'Put the challenge on the table.'}
        subtitle={es ? 'Primero entendemos la operación. Después hablamos de tecnología. La consulta inicial no tiene costo.' : 'First we understand the operation. Then we talk about technology. The initial consultation is free.'}
      >
        <a href="#brief" className="button-primary">{es ? 'Preparar el brief' : 'Prepare the brief'} <ArrowUpRight /></a>
        <a href="tel:+573209802552" className="button-secondary">{es ? 'Llamar ahora' : 'Call now'} <Phone /></a>
      </VideoHero>

      <section className="contact-channel-bar">
        <a href="https://wa.me/573209802552" target="_blank" rel="noreferrer"><span>01 / WHATSAPP</span><strong>+57 320 980 2552</strong><MessageCircle /></a>
        <a href="mailto:contacto@focusingenieria.com"><span>02 / EMAIL</span><strong>contacto@focusingenieria.com</strong><Mail /></a>
        <a href="https://maps.google.com/?q=Calle+21+18-16+Bucaramanga" target="_blank" rel="noreferrer"><span>03 / {es ? 'OFICINA' : 'OFFICE'}</span><strong>Bucaramanga, Santander</strong><MapPin /></a>
      </section>

      <section id="brief" className="contact-workspace">
        <aside>
          <span className="technical-label">01 / PROJECT BRIEF</span>
          <h2>{es ? 'La claridad acelera una buena respuesta.' : 'Clarity accelerates a good response.'}</h2>
          <p>{es ? 'Cuéntenos qué debe proteger, conectar, automatizar o medir. Prepararemos el mensaje en su aplicación de correo; nada se envía sin su revisión.' : 'Tell us what you need to protect, connect, automate or measure. We will prepare the message in your email app; nothing is sent without your review.'}</p>
          <ol>
            {(es ? ['Contexto y objetivo', 'Ubicación o cobertura', 'Infraestructura actual', 'Plazo esperado'] : ['Context and objective', 'Location or coverage', 'Current infrastructure', 'Expected timeline']).map((item, index) => <li key={item}><span>0{index + 1}</span>{item}</li>)}
          </ol>
        </aside>

        <form onSubmit={submit} noValidate>
          <div className="form-grid-v2">
            <label><span>{es ? 'Nombre completo' : 'Full name'} *</span><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} autoComplete="name" required /></label>
            <label><span>{es ? 'Correo corporativo' : 'Business email'} *</span><input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} autoComplete="email" required /></label>
            <label><span>{es ? 'Teléfono' : 'Phone'}</span><input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} autoComplete="tel" placeholder="+57 300 000 0000" /></label>
            <label><span>{es ? 'Organización' : 'Organization'} *</span><input value={form.organization} onChange={(e) => setForm({ ...form, organization: e.target.value })} autoComplete="organization" required /></label>
            <label className="form-span-2"><span>{es ? 'Área de interés' : 'Area of interest'} *</span><select value={form.interest} onChange={(e) => setForm({ ...form, interest: e.target.value })} required><option value="">{es ? 'Seleccione una unidad' : 'Select a unit'}</option>{interests.map(([value, label]) => <option value={value} key={value}>{value} — {label}</option>)}</select></label>
            <label className="form-span-2"><span>{es ? 'Describa el reto' : 'Describe the challenge'} *</span><textarea rows={7} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder={es ? 'Contexto, ubicación, alcance, infraestructura actual y plazo esperado…' : 'Context, location, scope, current infrastructure and expected timeline…'} required /></label>
          </div>
          <div className="form-submit-row">
            <p><Check />{es ? 'Su información solo se usa para responder esta consulta.' : 'Your information is used only to answer this inquiry.'}</p>
            <button type="submit" className="button-primary" disabled={!canSubmit}>{es ? 'Preparar correo' : 'Prepare email'} <ArrowUpRight /></button>
          </div>
          {prepared && <div className="form-prepared" role="status">{es ? 'Correo preparado. Revíselo y envíelo desde su aplicación de correo.' : 'Email prepared. Review and send it from your email application.'}</div>}
        </form>
      </section>

      <section className="contact-assurance">
        <span>02 / SLA</span>
        <h2>{es ? 'Una respuesta técnica, no una cadena comercial automática.' : 'A technical response—not an automated sales sequence.'}</h2>
        <p>{es ? 'Revisamos cada solicitud, identificamos la unidad adecuada y coordinamos el siguiente paso en horario laboral.' : 'We review every inquiry, identify the right unit and coordinate the next step during business hours.'}</p>
      </section>
    </div>
  );
};

