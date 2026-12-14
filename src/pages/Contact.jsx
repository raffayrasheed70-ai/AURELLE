import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { MapPin, Phone, Mail, Check } from 'lucide-react';
import { IMG } from '../data/images';
import { CONTACT, EXPERIENCES } from '../data/content';
import { sendMessage } from '../services/api';
import { isEmail, isPhone } from '../services/dates';
import PageHero from '../components/ui/PageHero';
import Field from '../components/ui/Field';
import Button from '../components/ui/Button';
import { useTitle } from '../hooks';

const SUBJECTS = ['General enquiry', 'Reservations', ...EXPERIENCES.map((e) => e.name)];

export default function Contact() {
  useTitle('Contact');
  const [params] = useSearchParams();
  const preset = SUBJECTS.includes(params.get('subject')) ? params.get('subject') : '';
  const blank = { name: '', email: '', phone: '', subject: preset, message: '' };
  const [v, setV] = useState(blank);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const bind = (k) => ({ name: k, value: v[k], error: errors[k], onChange: (e) => { setV({ ...v, [k]: e.target.value }); setErrors({ ...errors, [k]: '' }); } });
  const submit = async (e) => {
    e.preventDefault();
    const er = {};
    if (v.name.trim().length < 2) er.name = 'Enter your name.';
    if (!isEmail(v.email)) er.email = 'Enter a valid email address.';
    if (!isPhone(v.phone)) er.phone = 'Enter a phone number with at least 7 digits.';
    if (!v.subject) er.subject = 'Choose a subject.';
    if (v.message.trim().length < 10) er.message = 'Write at least 10 characters.';
    setErrors(er);
    if (Object.keys(er).length) return e.target.querySelector(`[name="${Object.keys(er)[0]}"]`)?.focus();
    setStatus('sending');
    await sendMessage(v);
    setStatus('done');
  };
  const { lat, lng } = CONTACT;
  return (
    <>
      <PageHero img={IMG.palmsPool} title="Contact" text="Tell us what you have in mind." />
      <section className="section">
        <div className="wrap contact">
          {status === 'done' ? (
            <div className="success" role="status">
              <Check size={34} /><h2>Message received</h2>
              <p>Thank you, {v.name}. This is a demo, so nothing was sent. With a backend connected, our team would reply to {v.email}.</p>
              <Button variant="dark" onClick={() => { setV(blank); setStatus('idle'); }}>Write another message</Button>
            </div>
          ) : (
            <form className="form-grid" onSubmit={submit} noValidate>
              <Field label="Name" autoComplete="name" {...bind('name')} />
              <Field label="Email" type="email" autoComplete="email" {...bind('email')} />
              <Field label="Phone" type="tel" autoComplete="tel" {...bind('phone')} />
              <Field label="Subject" as="select" {...bind('subject')}><option value="">Choose a subject</option>{SUBJECTS.map((s) => <option key={s}>{s}</option>)}</Field>
              <Field label="Message" as="textarea" rows="6" className="full" {...bind('message')} />
              <Button type="submit" variant="dark" disabled={status === 'sending'}>{status === 'sending' ? 'Sending…' : 'Send message'}</Button>
            </form>
          )}
          <aside>
            <h2>Find us</h2>
            <p><MapPin size={17} /> {CONTACT.address}</p>
            <p><a href={`tel:${CONTACT.phone.replace(/[^\d+]/g, '')}`}><Phone size={17} /> {CONTACT.phone}</a></p>
            <p><a href={`mailto:${CONTACT.email}`}><Mail size={17} /> {CONTACT.email}</a></p>
            <div className="map">
              <iframe title="Map of the AURELLE sample location" loading="lazy"
                src={`https://www.openstreetmap.org/export/embed.html?bbox=${lng - 0.03}%2C${lat - 0.018}%2C${lng + 0.03}%2C${lat + 0.018}&layer=mapnik&marker=${lat}%2C${lng}`} />
            </div>
            <a className="text-link" href={`https://www.openstreetmap.org/?mlat=${lat}&mlon=${lng}#map=15/${lat}/${lng}`} target="_blank" rel="noreferrer">Open larger map</a>
            <p className="note">Sample address and contact details.</p>
          </aside>
        </div>
      </section>
    </>
  );
}
