export type AccountForm = {
  signup: boolean;
  name: string;
  email: string;
  password: string;
  confirmation: string;
};

export function validate({ signup, name, email, password, confirmation }: AccountForm) {
  if (signup && !name.trim()) return 'Enter your full name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return 'Enter a valid email address.';
  if (!password) return 'Enter your password.';
  if (signup && password.length < 8) return 'Use at least 8 characters for your password.';
  if (signup && password !== confirmation) return 'Passwords do not match.';
}
