import { useEffect, useState } from 'react';
import { useCart } from '@/components/CartContext';
import { useRouter } from 'next/router';
import { ShoppingCart } from 'lucide-react';

const CheckoutSuccess = () => {
  const { clearCart } = useCart();
  const router = useRouter();
  const [countdown, setCountdown] = useState(4); // 4 seconds

  useEffect(() => {
    // Optional: only clear cart if query param exists
    if (router.query.success === 'true') {
      clearCart();
    }

    const countdownInterval = setInterval(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);

    const timer = setTimeout(() => {
      router.push('/');
    }, 4000);

    return () => {
      clearInterval(countdownInterval);
      clearTimeout(timer);
    };
  }, [clearCart, router]);

  const handleGoBackTwoPages = () => {
    window.history.go(-2);
  };

  return (
    <div className="min-h-screen bg-green-50 flex flex-col items-center justify-center text-center px-6">
      <div className="bg-white shadow-lg rounded-lg p-8 max-w-lg">
        <h1 className="text-3xl font-bold text-green-700 mb-4">🎉 Thank You for Your Purchase!</h1>
        <p className="text-gray-700 mb-6">
          Your order has been placed successfully. A confirmation email will be sent to you shortly.
          <br />
          Redirecting to the homepage in <span className="font-semibold">{countdown}</span> second{countdown !== 1 && 's'}...
        </p>
        <div className="flex flex-col gap-2 items-center">
          <button
            onClick={handleGoBackTwoPages}
            className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 flex items-center gap-2"
          >
            Continue Shopping <ShoppingCart size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CheckoutSuccess;
