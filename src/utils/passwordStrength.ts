export type PasswordStrength = 'debil' | 'intermedia' | 'fuerte';

export function getPasswordStrength(password: string): PasswordStrength {
  const hasMin = password.length >= 8;
  const hasLower = /[a-z]/.test(password);
  const hasUpper = /[A-Z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasSymbol = /[^A-Za-z0-9]/.test(password);

  if (hasMin && hasLower && hasUpper && hasNumber && hasSymbol) return 'fuerte';
  if (hasMin && (hasLower || hasUpper) && hasNumber) return 'intermedia';
  return 'debil';
}

export const strengthLabel: Record<PasswordStrength, string> = {
  debil: 'Débil',
  intermedia: 'Intermedia',
  fuerte: 'Fuerte',
};

export const strengthColor: Record<PasswordStrength, string> = {
  debil: 'bg-rose-500',
  intermedia: 'bg-amber-500',
  fuerte: 'bg-emerald-600',
};
