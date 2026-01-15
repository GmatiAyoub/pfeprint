import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="bg-linear-to-r from-blue-50 to-blue-100 py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
            Imprimez votre PFE avec une qualité professionnelle
          </h1>
          <p className="text-lg text-gray-600 mb-8">
            Service dédié aux étudiants et stagiaires. Téléchargez votre PDF, personnalisez votre reliure, 
            et récupérez votre rapport prêt à être soutenu.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/commander"
              className="bg-blue-900 text-white-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors shadow-lg"
            >
              Commander maintenant
            </Link>
            <Link
              to="/tarifs"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors border border-blue-600"
            >
              Voir les tarifs
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;