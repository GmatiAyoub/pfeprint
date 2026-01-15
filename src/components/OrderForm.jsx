import { useState } from 'react';
import OrderSummary from './OrderSummary';

const OrderForm = () => {
  const [file, setFile] = useState(null);
  const [fileName, setFileName] = useState('');
  const [bwPages, setBwPages] = useState(0);
  const [colorPages, setColorPages] = useState(0);
  const [bindingType, setBindingType] = useState('spirale-metallique');
  const [paperQuality, setPaperQuality] = useState('standard');
  const [doubleSided, setDoubleSided] = useState(false); // Changé à false par défaut
  const [copies, setCopies] = useState(1);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);

  const bindingOptions = [
    { id: 'spirale-metallique', name: 'Spirale Métallique', price: 20 },
    { id: 'spirale-plastique', name: 'Spirale Plastique', price: 15 },
    { id: 'dos-carre', name: 'Dos Carré Collé', price: 30 },
  ];

  const paperOptions = [
    { id: 'standard', name: 'Standard (60g)', price: 5 },
    { id: 'premium-80g', name: 'Premium (80g)', price: 10 },
    { id: 'premium-90g', name: 'Premium (90g)', price: 15 },
  ];

  // Fonction de calcul du total AVEC DISCOUNT
  const calculateTotal = () => {
    const bwTotal = bwPages * 0.5;
    const colorTotal = colorPages * 2;
    const binding = bindingOptions.find(b => b.id === bindingType)?.price || 0;
    const paper = paperOptions.find(p => p.id === paperQuality)?.price || 0;
    const cover = 15;
    
    let subtotal = (bwTotal + colorTotal + binding + paper + cover) * copies;
    let discount = 0;
    
    // DISCOUNT DE 10% POUR RECTO-VERSO
    if (doubleSided) {
      discount = subtotal * 0.10; // 10% de réduction
    }
    
    return {
      subtotal: subtotal,
      discount: discount,
      total: subtotal - discount
    };
  };

  // Gestion de l'upload de fichier (inchangé)
  const handleFileUpload = async (event) => {
    const selectedFile = event.target.files[0];
    
    if (!selectedFile) return;
    
    if (selectedFile.type !== 'application/pdf') {
      alert('Veuillez sélectionner un fichier PDF');
      return;
    }
    
    if (selectedFile.size > 100 * 1024 * 1024) {
      alert('Le fichier est trop volumineux (max 100 Mo)');
      return;
    }
    
    setFileName(selectedFile.name);
    setIsUploading(true);
    setUploadProgress(0);
    
    const simulateUpload = () => {
      let progress = 0;
      const interval = setInterval(() => {
        progress += 10;
        setUploadProgress(progress);
        
        if (progress >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          setFile(selectedFile);
          
          // Simulation: extraire le nombre de pages
          const simulatedPages = Math.floor(Math.random() * 100) + 50;
          setBwPages(simulatedPages);
          setColorPages(0);
        }
      }, 100);
    };
    
    simulateUpload();
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const event = { target: { files: e.dataTransfer.files } };
      handleFileUpload(event);
    }
  };

  const totals = calculateTotal(); // Calculer les totaux

  // Rendu de la zone d'upload (inchangé)
  const renderUploadZone = () => {
    if (file) {
      return (
        <div className="border-2 border-green-200 bg-green-50 rounded-lg p-6 text-center">
          <div className="flex items-center justify-center mb-3">
            <svg className="w-10 h-10 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <p className="font-medium text-green-700 mb-1">{fileName}</p>
          <p className="text-sm text-green-600 mb-3">Fichier uploadé avec succès</p>
          <button
            onClick={() => {
              setFile(null);
              setFileName('');
              setBwPages(0);
              setColorPages(0);
            }}
            className="text-sm text-red-500 hover:text-red-700"
          >
            Changer de fichier
          </button>
        </div>
      );
    }

    if (isUploading) {
      return (
        <div className="border-2 border-blue-200 bg-blue-50 rounded-lg p-6 text-center">
          <div className="mb-4">
            <div className="w-full bg-gray-200 rounded-full h-2.5">
              <div 
                className="bg-blue-600 h-2.5 rounded-full transition-all duration-300"
                style={{ width: `${uploadProgress}%` }}
              ></div>
            </div>
            <p className="text-sm text-blue-600 mt-2">Upload en cours... {uploadProgress}%</p>
          </div>
          <p className="text-sm text-gray-600">Traitement de votre fichier PDF</p>
        </div>
      );
    }

    return (
      <div 
        className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-blue-400 transition-colors cursor-pointer"
        onClick={() => document.getElementById('fileInput').click()}
        onDragOver={handleDragOver}
        onDrop={handleDrop}
      >
        <input
          type="file"
          id="fileInput"
          accept=".pdf"
          onChange={handleFileUpload}
          className="hidden"
        />
        <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
        </svg>
        <p className="text-gray-600 mb-2">Cliquez ou glissez-déposez votre PDF</p>
        <p className="text-sm text-gray-500">PDF uniquement, max 100 Mo</p>
      </div>
    );
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      <div className="p-8">
        <h2 className="text-2xl font-bold mb-6">Configuration de l'impression</h2>
        
        {/* Zone d'upload de fichier */}
        <div className="mb-8">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Fichier PDF
          </label>
          {renderUploadZone()}
        </div>

        {/* Options d'impression */}
        {file && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">Options d'impression</h3>
              
              {/* Pages N&B */}
              <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-gray-700">Pages Noir & Blanc</label>
                  <span className="font-semibold">0,5 DT / page</span>
                </div>
                <div className="flex items-center">
                  <button
                    onClick={() => setBwPages(Math.max(0, bwPages - 1))}
                    className="px-4 py-2 bg-gray-100 rounded-l-lg hover:bg-gray-200 transition-colors"
                  >
                    -
                  </button>
                  <input
                    type="number"
                    value={bwPages}
                    onChange={(e) => setBwPages(Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-20 text-center py-2 border-y border-gray-300"
                    min="0"
                  />
                  <button
                    onClick={() => setBwPages(bwPages + 1)}
                    className="px-4 py-2 bg-gray-100 rounded-r-lg hover:bg-gray-200 transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Pages Couleur */}
              <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-gray-700">Pages Couleur</label>
                  <span className="font-semibold">2 DT / page</span>
                </div>
                <div className="flex items-center">
                  <button
                    onClick={() => setColorPages(Math.max(0, colorPages - 1))}
                    className="px-4 py-2 bg-gray-100 rounded-l-lg hover:bg-gray-200 transition-colors"
                  >
                    -
                  </button>
                  <input
                    type="number"
                    value={colorPages}
                    onChange={(e) => setColorPages(Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-20 text-center py-2 border-y border-gray-300"
                    min="0"
                  />
                  <button
                    onClick={() => setColorPages(colorPages + 1)}
                    className="px-4 py-2 bg-gray-100 rounded-r-lg hover:bg-gray-200 transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Type de reliure */}
              <div className="mb-6">
                <label className="block text-gray-700 mb-2">Type de Reliure</label>
                <select
                  value={bindingType}
                  onChange={(e) => setBindingType(e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                >
                  {bindingOptions.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.name} ({option.price} DT)
                    </option>
                  ))}
                </select>
              </div>

              {/* Qualité papier */}
              <div className="mb-6">
                <label className="block text-gray-700 mb-2">Qualité Papier</label>
                <select
                  value={paperQuality}
                  onChange={(e) => setPaperQuality(e.target.value)}
                  className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                >
                  {paperOptions.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.name} {option.price > 0 ? `(+${option.price} DT)` : ''}
                    </option>
                  ))}
                </select>
              </div>

              {/* Option recto-verso AVEC DISCOUNT */}
              <div className="space-y-3">
                <label className="flex items-center cursor-pointer bg-blue-50 p-4 rounded-lg border border-blue-100">
                  <input
                    type="checkbox"
                    checked={doubleSided}
                    onChange={(e) => setDoubleSided(e.target.checked)}
                    className="rounded text-blue-600 mr-3 focus:ring-blue-500 h-5 w-5"
                  />
                  <div>
                    <span className="text-gray-700 font-medium">Impression Recto-Verso</span>
                    <div className="flex items-center mt-1">
                      <span className="text-sm text-green-600 font-semibold bg-green-100 px-2 py-1 rounded mr-2">
                        -10% de réduction
                      </span>
                      <span className="text-sm text-gray-500">Économisez du papier</span>
                    </div>
                  </div>
                </label>
              </div>
            </div>

            {/* Résumé de la commande */}
            <div>
              <OrderSummary
                bwPages={bwPages}
                colorPages={colorPages}
                bindingType={bindingType}
                bindingOptions={bindingOptions}
                paperQuality={paperQuality}
                paperOptions={paperOptions}
                copies={copies}
                setCopies={setCopies}
                doubleSided={doubleSided}
                totals={totals} // Passer les totaux calculés
              />
            </div>
          </div>
        )}

        {/* Bouton de soumission */}
        {file && (
          <div className="mt-8 pt-6 border-t">
            <button
              onClick={() => {
                alert(`Commande validée ! Total: ${totals.total.toFixed(2)} DT\nSous-total: ${totals.subtotal.toFixed(2)} DT\nRéduction: ${totals.discount.toFixed(2)} DT`);
              }}
              className="w-full py-4 bg-blue-600 text-black font-semibold rounded-lg hover:bg-blue-700 transition-colors focus:ring-4 focus:ring-blue-300"
            >
              Valider la commande ({totals.total.toFixed(2)} DT)
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderForm;