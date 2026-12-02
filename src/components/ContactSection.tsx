const validate = (): boolean => {
  const nextErrors: Partial<Record<keyof FormState, string>> = {};

  if (!form.fullName.trim()) {
    nextErrors.fullName = 'Please enter your full name.';
  }

  if (!form.email.trim()) {
    nextErrors.email = 'Please enter your business email.';
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
    nextErrors.email = 'Please enter a valid email address.';
  }

  if (!form.message.trim()) {
    nextErrors.message = 'Please enter your operational brief or objectives.';
  }

  setErrors(nextErrors);
  return Object.keys(nextErrors).length === 0;
};

const handleCopy = async (value: string, field: 'email' | 'phone') => {
  try {
    await navigator.clipboard.writeText(value);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  } catch {
    setCopiedField(null);
  }
};

const handleSubmit = async (event: FormEvent) => {
  event.preventDefault();
  if (!validate()) return;

  const recipientEmail = EXECUTIVE_PROFILE.email || 'waqas.akash@gmail.com';

  try {
    await fetch(
      'https://script.google.com/macros/s/AKfycbxDNVt15HcHjck-VWEc6XwDdHpxUv-mKLha545-Fw-9clIlluYrJXBhYmuroNPSOipV/exec',
      {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8',
        },
        body: JSON.stringify({
          name: form.fullName,
          organization: form.organization,
          email: form.email,
          scope: form.scope,
          message: form.message,
        }),
      }
    );

    setSubmitted(true);
  } catch {
    const subject = encodeURIComponent(`Portfolio Inquiry from ${form.fullName}`);
    const body = encodeURIComponent(
      `Name: ${form.fullName}\nOrganization: ${form.organization || 'N/A'}\nEmail: ${form.email}\nFocus Area: ${form.scope}\n\n${form.message}`
    );
    window.location.href = `mailto:${recipientEmail}?subject=${subject}&body=${body}`;
  }
};
