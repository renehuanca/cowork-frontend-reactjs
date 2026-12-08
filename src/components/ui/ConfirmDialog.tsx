import { AlertTriangle } from "lucide-react";
import { Button } from "./Button";
import { Modal } from "./Modal";

interface ConfirmDialogProps {
  isOpen: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  onClose: () => void;
  onConfirm: () => void;
}
export function ConfirmDialog({
  isOpen,
  title,
  description,
  confirmLabel = "Eliminar",
  onClose,
  onConfirm,
}: ConfirmDialogProps) {
  return (
    <Modal
      isOpen={isOpen}
      title={title}
      onClose={onClose}
      footer={
        <>
          <Button variant="secondary" onClick={onClose}>
            Cancelar
          </Button>
          <Button onClick={onConfirm} className="bg-rose-600">
            {confirmLabel}
          </Button>
        </>
      }
    >
      <div className="flex gap-4">
        <span className="rounded-full bg-rose-50 p-3 text-rose-700">
          <AlertTriangle size={22} />
        </span>
        <p className="pt-2 text-sm leading-6 text-ink/65">{description}</p>
      </div>
    </Modal>
  );
}
