import { useState } from 'react';

const Pricing = () => {
  const [copies, setCopies] = useState(1);

  const pricingItems = [
    {
      title: 'Impression Noir & Blanc',
      price: '0,5 DT',
      unit: '/ page',
      features: [
        'Papier 90g standard',
        'Haute netteté',
        'Idéal pour le texte',
        'Recto ou Recto-Verso',
      ],
      featured: false,
    },
    {
      title: 'Impression Couleur',
      price: '2 DT',
      unit: '/ page',
      features: [
        'Papier 90g Premium',
        'Couleurs vibrantes',
        'Idéal pour graphiques',
        'Rendu photo haute qualité',
      ],
      featured: true,
    },
    {
      title: 'Reliure Complète',
      price: '10 DT',
      unit: '/ rapport',
      features: [
        'Spirale métallique ou plastique',
        'Couverture cartonnée (au choix)',
        'Dos transparent',
        'Assemblage inclus',
      ],
      featured: false,
    },
  ];

  const calculateTotal = () => {
    // Logique de calcul simplifiée
    const bwPages = 10; // Exemple
    const colorPages = 5; // Exemple
    return (bwPages * 5 + colorPages * 20 + 200) * copies;
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Nos Tarifs</h2>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {pricingItems.map((item, index) => (
            <div
              key={index}
              className={`bg-white rounded-xl shadow-lg overflow-hidden ${
                item.featured ? 'ring-2 ring-blue-500 transform scale-105' : ''
              }`}
            >
              <div className="p-8">
                <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                <div className="mb-6">
                  <span className="text-4xl font-bold text-blue-600">{item.price}</span>
                  <span className="text-gray-600">{item.unit}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {item.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center">
                      <svg className="w-5 h-5 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                <button className="
                              bg-blue-600 
                              text-black 
                              font-bold 
                              text-lg 
                              px-10 
                              py-4 
                              rounded-xl 
                              shadow-lg 
                              hover:bg-blue-700  
                              hover:shadow-xl 
                              active:scale-95 
                              transition-all 
                              duration-300 
                              animate-pulse 
                              hover:animate-none">
                  Commander
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Calculateur de prix */}
        <div className="bg-white rounded-xl shadow-lg p-8 max-w-4xl mx-auto">
          <h3 className="text-2xl font-bold mb-6">Calculateur de prix</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Nombre de copies
              </label>
              <div className="flex items-center">
                <button
                  onClick={() => setCopies(Math.max(1, copies - 1))}
                  className="px-4 py-2 bg-gray-100 rounded-l-lg"
                >
                  -
                </button>
                <input
                  type="number"
                  value={copies}
                  onChange={(e) => setCopies(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-20 text-center py-2 border-y"
                />
                <button
                  onClick={() => setCopies(copies + 1)}
                  className="px-4 py-2 bg-gray-100 rounded-r-lg"
                >
                  +
                </button>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-600">Total estimé</p>
              <p className="text-3xl font-bold text-blue-600">{calculateTotal()} DT</p>
            </div>
          </div>
          <div className="text-center">
            <p className="text-gray-600 mb-4">* Ceci est une estimation. Le prix final peut varier selon vos options.</p>
            <button     
                    className="
                              bg-blue-600 
                              text-black 
                              font-bold 
                              text-lg 
                              px-10 
                              py-4 
                              rounded-xl 
                              shadow-lg 
                              hover:bg-blue-700  
                              hover:shadow-xl 
                              active:scale-95 
                              transition-all 
                              duration-300 
                              animate-pulse 
                              hover:animate-none">
                    Commander maintenant
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;