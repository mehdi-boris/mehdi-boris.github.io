import { useState } from 'react';
import { useForm } from 'react-hook-form';
import emailjs from '@emailjs/browser';
import { AiOutlineLinkedin } from 'react-icons/ai';
import { HiOutlineDocumentText } from 'react-icons/hi';
import { useLang } from '../i18n';
import { contact, LINKEDIN_URL, RESUME_URL } from '../content';
import Section from '../components/Section';
import Reveal from '../components/Reveal';

const Contact = () => {
  const { t } = useLang();
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    setStatus('sending');
    try {
      await emailjs.send(
        'service_7swkjpl',
        'template_bdatl6n',
        { name: data.name, email: data.email, subject: data.subject, message: data.message },
        '2c4hYCj7GjQKacNkv'
      );
      setStatus('sent');
      reset();
    } catch (e) {
      setStatus('error');
    }
  };

  const field = (name, props = {}) => (
    <label className={`field${errors[name] ? ' has-error' : ''}`}>
      <span>
        {t(contact.fields[name])}
        {errors[name] && <em>{t(contact.required)}</em>}
      </span>
      {name === 'message' ? (
        <textarea rows={5} {...register(name, { required: true })} {...props} />
      ) : (
        <input {...register(name, { required: true })} {...props} />
      )}
    </label>
  );

  return (
    <Section id="contact" kicker={contact.kicker} title={contact.title}>
      <div className="contact-grid">
        <Reveal className="contact-intro">
          <p>{t(contact.intro)}</p>
          <div className="contact-links">
            <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer">
              <AiOutlineLinkedin size={22} /> {t(contact.linkedin)}
            </a>
            <a href={RESUME_URL} download>
              <HiOutlineDocumentText size={22} /> {t(contact.cv)}
            </a>
          </div>
        </Reveal>

        <Reveal as="form" className="card contact-form" delay={120} onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="field-row">
            {field('name', { type: 'text', autoComplete: 'name' })}
            {field('email', { type: 'email', autoComplete: 'email' })}
          </div>
          {field('subject', { type: 'text' })}
          {field('message')}
          <button className="btn btn-primary" type="submit" disabled={status === 'sending'}>
            {status === 'sending' ? t(contact.sending) : t(contact.send)}
          </button>
          {status === 'sent' && <p className="form-status ok">{t(contact.sent)}</p>}
          {status === 'error' && <p className="form-status err">{t(contact.error)}</p>}
        </Reveal>
      </div>
    </Section>
  );
};

export default Contact;
