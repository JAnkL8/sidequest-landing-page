import { useState } from 'react';
import { registerOrganization, registerSupporter } from '../lib/api';
import type { OrganizationType, SupporterRole } from '../lib/types';

interface RegistrationState {
  submitting: boolean;
  success: boolean;
  error: string | null;
}

export function useOrganizationRegistration(onSuccess?: () => void) {
  const [state, setState] = useState<RegistrationState>({
    submitting: false,
    success: false,
    error: null,
  });

  const submit = async (payload: {
    name: string;
    type: OrganizationType;
    email: string;
    website?: string;
  }) => {
    setState({ submitting: true, success: false, error: null });
    try {
      await registerOrganization(payload);
      setState({ submitting: false, success: true, error: null });
      onSuccess?.();
    } catch (err: any) {
      setState({ submitting: false, success: false, error: err?.message ?? 'Fehler beim Eintragen' });
    }
  };

  const reset = () => setState({ submitting: false, success: false, error: null });

  return { ...state, submit, reset };
}

export function useSupporterRegistration(onSuccess?: () => void) {
  const [state, setState] = useState<RegistrationState>({
    submitting: false,
    success: false,
    error: null,
  });

  const submit = async (payload: {
    name: string;
    role: SupporterRole;
    email: string;
  }) => {
    setState({ submitting: true, success: false, error: null });
    try {
      await registerSupporter(payload);
      setState({ submitting: false, success: true, error: null });
      onSuccess?.();
    } catch (err: any) {
      setState({ submitting: false, success: false, error: err?.message ?? 'Fehler beim Eintragen' });
    }
  };

  const reset = () => setState({ submitting: false, success: false, error: null });

  return { ...state, submit, reset };
}
