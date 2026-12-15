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

export const strengthTextColor: Record<PasswordStrength, string> = {
  debil: 'text-rose-600',
  intermedia: 'text-amber-600',
  fuerte: 'text-emerald-700',
};

export const strengthLevel: Record<PasswordStrength, number> = {
  debil: 1,
  intermedia: 2,
  fuerte: 3,
};

export const strengthHint: Record<PasswordStrength, string> = {
  debil: 'Usa al menos 8 caracteres, letras y números.',
  intermedia: 'Agrega mayúsculas y un símbolo para hacerla fuerte.',
  fuerte: '¡Contraseña segura!',
};
