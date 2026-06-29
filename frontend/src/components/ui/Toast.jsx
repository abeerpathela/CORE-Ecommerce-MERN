import { useEffect } from 'react';
import { CheckCircleOutline, Close, ErrorOutline, InfoOutlined } from '@mui/icons-material';

export default function Toast({ message, type = 'info', onClose }) {
  useEffect(() => {
    const timer = window.setTimeout(onClose, 3200);
    return () => window.clearTimeout(timer);
  }, [message, onClose]);

  const Icon = type === 'success' ? CheckCircleOutline : type === 'error' ? ErrorOutline : InfoOutlined;
  return (
    <div className={`toast toast-${type}`} role="status">
      <Icon />
      <span>{message}</span>
      <button onClick={onClose} aria-label="Dismiss"><Close /></button>
    </div>
  );
}
