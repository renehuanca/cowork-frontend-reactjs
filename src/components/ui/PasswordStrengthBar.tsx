import {
  getPasswordStrength,
  strengthColor,
  strengthHint,
  strengthLabel,
  strengthLevel,
  strengthTextColor,
} from '../../utils/passwordStrength';

interface PasswordStrengthBarProps {
  password: string;
  className?: string;
}

const segments = [1, 2, 3];

export function PasswordStrengthBar({ password, className = '' }: PasswordStrengthBarProps) {
  if (!password) return null;

  const strength = getPasswordStrength(password);
  const level = strengthLevel[strength];
  const label = strengthLabel[strength];

  return (
    <div className={className} aria-live="polite">
      <div className="mb-1.5 flex items-center justify-between gap-3 text-xs">
        <span className="text-ink/55">Seguridad de la contraseña</span>
        <span className={`font-bold ${strengthTextColor[strength]}`}>{label}</span>
      </div>
      <div
        className="flex gap-1.5"
        role="meter"
        aria-valuemin={1}
        aria-valuemax={3}
        aria-valuenow={level}
        aria-valuetext={label}
        aria-label="Fuerza de la contraseña"
      >
        {segments.map((segment) => (
          <span
            key={segment}
            className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
              segment <= level ? strengthColor[strength] : 'bg-ink/10'
            }`}
          />
        ))}
      </div>
      <p className="mt-1.5 text-xs text-ink/55">{strengthHint[strength]}</p>
    </div>
  );
}
