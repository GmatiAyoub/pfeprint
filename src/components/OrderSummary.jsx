const OrderSummary = ({
  bwPages,
  colorPages,
  bindingType,
  bindingOptions,
  paperQuality,
  paperOptions,
  copies,
  setCopies,
  doubleSided,
  totals // Reçoit les totaux calculés
}) => {
  
  // Récupérer les détails
  const binding = bindingOptions.find(b => b.id === bindingType);
  const paper = paperOptions.find(p => p.id === paperQuality);
  const coverPrice = 15;

  return (
    <div className="bg-gray-50 rounded-xl p-6 h-fit sticky top-6">
      <h3 className="text-lg font-semibold mb-4">Résumé de la commande</h3>
      
      {/* Détails de la commande */}
      <div className="space-y-3 mb-6">
        {/* Pages N&B */}
        <div className="flex justify-between">
          <div>
            <span className="text-gray-600">Pages N&B</span>
            <span className="text-gray-400 text-sm ml-1">({bwPages} pages)</span>
          </div>
          <span className="font-medium">{(bwPages * 0.5).toFixed(2)} DT</span>
        </div>
        
        {/* Pages Couleur */}
        {colorPages > 0 && (
          <div className="flex justify-between">
            <div>
              <span className="text-gray-600">Pages Couleur</span>
              <span className="text-gray-400 text-sm ml-1">({colorPages} pages)</span>
            </div>
            <span className="font-medium">{(colorPages * 2).toFixed(2)} DT</span>
          </div>
        )}
        
        {/* Reliure */}
        <div className="flex justify-between">
          <span className="text-gray-600">{binding?.name}</span>
          <span className="font-medium">{binding?.price} DT</span>
        </div>
        
        {/* Papier */}
        <div className="flex justify-between">
          <span className="text-gray-600">{paper?.name}</span>
          <span className="font-medium">{paper?.price} DT</span>
        </div>
        
        {/* Couverture */}
        <div className="flex justify-between">
          <span className="text-gray-600">Couverture plastifiée</span>
          <span className="font-medium">{coverPrice} DT</span>
        </div>
        
        {/* Option recto-verso AVEC DISCOUNT */}
        {doubleSided && (
          <>
            <div className="flex justify-between text-green-600 pt-2 border-t border-green-100">
              <div className="flex items-center">
                <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Impression recto-verso</span>
              </div>
              <span className="font-semibold">-10%</span>
            </div>
            
            {totals.discount > 0 && (
              <div className="flex justify-between text-green-600 bg-green-50 p-2 rounded-lg">
                <span className="font-medium">Réduction appliquée</span>
                <span className="font-bold">-{totals.discount.toFixed(2)} DT</span>
              </div>
            )}
          </>
        )}
      </div>
      
      {/* Nombre d'exemplaires */}
      <div className="mb-6">
        <label className="block text-gray-700 mb-2">Nombre d'exemplaires</label>
        <div className="flex items-center">
          <button
            onClick={() => setCopies(Math.max(1, copies - 1))}
            className="px-4 py-2 bg-gray-100 rounded-l-lg hover:bg-gray-200 transition-colors"
          >
            -
          </button>
          <input
            type="number"
            value={copies}
            onChange={(e) => setCopies(Math.max(1, parseInt(e.target.value) || 1))}
            className="w-20 text-center py-2 border-y border-gray-300"
            min="1"
          />
          <button
            onClick={() => setCopies(copies + 1)}
            className="px-4 py-2 bg-gray-100 rounded-r-lg hover:bg-gray-200 transition-colors"
          >
            +
          </button>
        </div>
      </div>
      
      {/* Total avec breakdown */}
      <div className="pt-4 border-t">
        {/* Sous-total */}
        <div className="flex justify-between items-center mb-2">
          <span className="text-gray-600">Sous-total</span>
          <span>{totals.subtotal.toFixed(2)} DT</span>
        </div>
        
        {/* Discount */}
        {totals.discount > 0 && (
          <div className="flex justify-between items-center mb-2 text-green-600">
            <span>Réduction recto-verso (10%)</span>
            <span>-{totals.discount.toFixed(2)} DT</span>
          </div>
        )}
        
        {/* Ligne de séparation */}
        <div className="border-t my-3"></div>
        
        {/* Total final */}
        <div className="flex justify-between items-center">
          <span className="text-lg font-semibold">Total</span>
          <span className="text-2xl font-bold text-blue-600">{totals.total.toFixed(2)} DT</span>
        </div>
        
        <p className="text-sm text-gray-500 mt-1 text-right">TVA incluse</p>
      </div>
      
      {/* Message d'information */}
      <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-100">
        <div className="flex items-start">
          <svg className="w-5 h-5 text-blue-500 mt-0.5 mr-2 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div>
            <p className="text-sm text-blue-700">
              Le prix final pourra être ajusté après vérification du PDF
            </p>
            {doubleSided && (
              <p className="text-sm text-green-600 mt-1">
                ✓ Vous économisez {totals.discount.toFixed(2)} DT avec l'option recto-verso
              </p>
            )}
          </div>
        </div>
      </div>
      
      {/* Exemple d'économie */}
      {doubleSided && totals.discount > 0 && (
        <div className="mt-4 p-3 bg-green-50 rounded-lg border border-green-100">
          <div className="flex items-center">
            <svg className="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-sm text-green-700">
              Économie réalisée : {totals.discount.toFixed(2)} DT
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default OrderSummary;