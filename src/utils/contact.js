import { profileData } from '../data/profile';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm({ name, email, message }) {
  const errors = {};
  const trimmedName = name.trim();
  const trimmedEmail = email.trim();
  const trimmedMessage = message.trim();

  if (!trimmedName) {
    errors.name = 'Please enter your name.';
  }

  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!trimmedMessage) {
    errors.message = 'Please enter a message before sending.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    cleanValues: {
      name: trimmedName,
      email: trimmedEmail,
      message: trimmedMessage,
    },
  };
}

export function buildWhatsAppUrl({ name, email, message }) {
  const formattedMessage = [
    `Hello! My name is ${name}.`,
    `My email address: ${email}`,
    'Message:',
    message,
    'I found your portfolio and would like to get in touch.',
  ].join('\n');

  return `${profileData.contact.whatsappUrl}?text=${encodeURIComponent(formattedMessage)}`;
}

export function buildMailtoUrl({ name, email, message }) {
  const subject = `Portfolio Contact — ${name}`;
  const body = [
    'Hello,',
    `My name is ${name}.`,
    `My email address is ${email}`,
    'Message:',
    message,
    'Regards,',
    name,
  ].join('\n');

  return `mailto:${profileData.contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
