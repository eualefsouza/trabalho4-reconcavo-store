import { useCart } from '../../context/CartContext';

export default function Toast() {
  const { toastMessage } = useCart();

  if (!toastMessage) return null;

  return (
    <div className="toast" role="status" aria-live="polite">
      {toastMessage}
    </div>
  );
}
