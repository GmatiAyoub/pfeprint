import Hero from '../components/Hero';
import HowItWorks from '../components/HowItWorks';
import Services from '../components/Services';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <>
      <Hero />
      <HowItWorks />
      <Services />
      
      {/* Call to action */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-6">Prêt à imprimer ?</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Ne perdez plus de temps dans les files d'attente. Commandez maintenant et passez juste pour le retrait.
          </p>
          <Link
            to="/commander"
            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors inline-block"
          >
            Commander maintenant
          </Link>
        </div>
      </section>
    </>
  );
};

export default Home;