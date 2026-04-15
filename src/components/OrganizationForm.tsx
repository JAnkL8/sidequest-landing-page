import { useState } from 'react';
import type { FormEvent } from 'react';
import { useOrganizationRegistration } from '../hooks/useRegistration';
import type { OrganizationType } from '../lib/types';
import content from '../content';

const ORG_TYPES: OrganizationType[] = [
  'Bar',
  'Restaurant',
  'Event',
  'Verein',
  'Organisation',
  'Unternehmen',
];

interface Props {
  onSuccess?: () => void;
}

export default function OrganizationForm({ onSuccess }: Props) {
  const [name, setName] = useState('');
  const [type, setType] = useState<OrganizationType>('Bar');
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');

  const { submitting, success, error, submit, reset } =
    useOrganizationRegistration(onSuccess);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    submit({ name: name.trim(), type, email: email.trim(), website: website.trim() || undefined });
  };

  if (success) {
    return (
      <div className="form-success">
        <span className="success-icon">✅</span>
        <h3>{content.forms.organization.success.title}</h3>
        <p><strong>{name}</strong>{content.forms.organization.success.messageSuffix}</p>
        <button onClick={() => { reset(); setName(''); setEmail(''); setWebsite(''); }}>
          {content.forms.organization.success.button}
        </button>
      </div>
    );
  }

  return (
    <form className="registration-form" onSubmit={handleSubmit}>
      <h3>{content.forms.organization.title}</h3>
      <p className="form-subtitle">{content.forms.organization.subtitle}</p>

      <label>
        {content.forms.organization.labels.name}
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={content.forms.organization.labels.namePlaceholder}
          required
        />
      </label>

      <label>
        {content.forms.organization.labels.type}
        <select value={type} onChange={(e) => setType(e.target.value as OrganizationType)}>
          {ORG_TYPES.map((t) => (
            <option key={t} value={t}>{t}</option>
          ))}
        </select>
      </label>

      <label>
        {content.forms.organization.labels.email}
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={content.forms.organization.labels.emailPlaceholder}
          required
        />
      </label>

      <label>
        {content.forms.organization.labels.website} <span className="optional">{content.forms.organization.labels.websiteOptional}</span>
        <input
          type="url"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          placeholder={content.forms.organization.labels.websitePlaceholder}
        />
      </label>

      {error && <p className="form-error">{error}</p>}

      <button type="submit" disabled={submitting}>
        {submitting ? content.forms.organization.submitButton.submitting : content.forms.organization.submitButton.idle}
      </button>
    </form>
  );
}
