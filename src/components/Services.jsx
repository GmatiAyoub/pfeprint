const Services = () => {
  const services = [
    {
      title: 'Impression Haute Définition',
      description: 'Résolution 300 DPI garantie pour des textes nets et des graphiques précis. Papier 80g ou 90g au choix.',
    },
    {
      title: 'Reliure Sur Mesure',
      description: 'Spirale métallique, plastique ou dos carré collé pour un rendu livre professionnel.',
    },
    {
      title: 'Commande Simplifiée',
      description: 'Calculez votre prix instantanément en ligne. Plus de surprise à la caisse.',
    },
  ];

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Tout pour un rendu parfait</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Nous comprenons l'importance de votre PFE. C'est pourquoi nous offrons des options de finition haut de gamme.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <h3 className="text-xl font-semibold mb-4 text-blue-600">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;