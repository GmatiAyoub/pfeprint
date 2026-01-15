const HowItWorks = () => {
  const steps = [
    {
      number: '01',
      title: 'Déposez',
      description: 'Uploadez votre fichier PDF sécurisé.',
    },
    {
      number: '02',
      title: 'Personnalisez',
      description: 'Choisissez papier, couleur et reliure.',
    },
    {
      number: '03',
      title: 'Validez',
      description: 'Obtenez un devis immédiat et confirmez.',
    },
    {
      number: '04',
      title: 'Récupérez',
      description: 'Retrait rapide à nos locaux.',
    },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Comment ça marche ?</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step) => (
            <div key={step.number} className="bg-white p-6 rounded-xl shadow-md text-center">
              <div className="text-4xl font-bold text-blue-600 mb-4">{step.number}</div>
              <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;