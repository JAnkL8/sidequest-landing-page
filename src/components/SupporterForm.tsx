import { useState } from 'react';
import type { FormEvent } from 'react';
import { useSupporterRegistration } from '../hooks/useRegistration';
import type { SupporterRole } from '../lib/types';
import content from '../content';

const ROLES: SupporterRole[] = [
  'Informatiker:in',
  'BWLer:in',
  'Influencer:in',
  'Marketing',
  'Investor:in',
  'Designer:in',
  'Sonstiges',
];

interface Props {
  onSuccess?: () => void;
}

export default function SupporterForm({ onSuccess }: Props) {
  const [name, setName] = useState('');
  const [role, setRole] = useState<SupporterRole>('');
  const [email, setEmail] = useState('');

  const { submitting, success, error, submit, reset } =
    useSupporterRegistration(onSuccess);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !role.trim()) return;
    submit({ name: name.trim(), role: role.trim(), email: email.trim() });
  };

  if (success) {
    return (
      <div className="form-success">
        <span className="success-icon">🎉</span>
        <h3>{content.forms.supporter.success.title}</h3>
        <p><strong>{name}</strong>{content.forms.supporter.success.messageSuffix}</p>
        <button onClick={() => { reset(); setName(''); setRole(''); setEmail(''); }}>
          {content.forms.supporter.success.button}
        </button>
      </div>
    );
  }

  return (
    <form className="registration-form" onSubmit={handleSubmit}>
      <h3>{content.forms.supporter.title}</h3>
      <p className="form-subtitle">{content.forms.supporter.subtitle}</p>

      <label>
        {content.forms.supporter.labels.name}
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={content.forms.supporter.labels.namePlaceholder}
          required
        />
      </label>

      <label>
        {content.forms.supporter.labels.role}
        <input
          type="text"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          list="role-options"
          placeholder={content.forms.supporter.labels.rolePlaceholder}
          required
        />
        <datalist id="role-options">
          {ROLES.map((r) => (
            <option key={r} value={r} />
          ))}
        </datalist>
      </label>

      <label>
        {content.forms.supporter.labels.email}
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={content.forms.supporter.labels.emailPlaceholder}
          required
        />
      </label>

      {error && <p className="form-error">{error}</p>}

      <button type="submit" disabled={submitting}>
        {submitting ? content.forms.supporter.submitButton.submitting : content.forms.supporter.submitButton.idle}
      </button>
    </form>
  );
}
