import { useEffect } from 'react';
import Pricing from '../components/Pricing';

const Tarifs = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <div className="bg-linear-to-r from-blue-50 to-blue-100 py-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl font-bold mb-4">Nos Tarifs</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Des prix transparents et compétitifs pour un service de qualité professionnelle
          </p>
        </div>
      </div>
      <Pricing />
    </>
  );
};

export default Tarifs;