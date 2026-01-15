import { useEffect } from 'react';
import OrderForm from '../components/OrderForm';

const Commander = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4">Commander votre impression</h1>
            <p className="text-lg text-gray-600">
              Configurez votre impression en quelques clics et recevez un devis instantané
            </p>
          </div>
          <OrderForm />
        </div>
      </div>
    </div>
  );
};

export default Commander;