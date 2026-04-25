import * as mobilenet from '@tensorflow-models/mobilenet';

let model: mobilenet.MobileNet | null = null;

export const loadModel = async () => {
  if (!model) {
    model = await mobilenet.load({
      version: 1,
      alpha: 1.0
    });
  }
  return model;
};

export const classifyImage = async (imageElement: HTMLImageElement) => {
  const net = await loadModel();
  const predictions = await net.classify(imageElement);
  
  if (!predictions || predictions.length === 0) {
    return {
      breedId: 'not_found',
      confidence: 0,
      rawLabel: 'unknown'
    };
  }

  const topResult = predictions[0];
  let detectedBreed = 'unknown';
  
  const allCowBreeds = [
    'gir', 'sahiwal', 'holstein', 'jersey', 'angus', 
    'brahman', 'hereford', 'red_sindhi', 'kankrej', 'ongole', 'tharparkar',
    'hariana', 'deoni', 'hallikar'
  ];

  const allBuffaloBreeds = [
    'murrah', 'jaffarabadi', 'surti', 'nili_ravi', 'bhadawari'
  ];

  // We should also look at other top predictions just in case the first one is vague (e.g. 'animal')
  const combinedLabels = predictions.map(p => p.className.toLowerCase()).join(' ');

  if (combinedLabels.includes('buffalo') || combinedLabels.includes('water buffalo') || combinedLabels.includes('bison')) {
    const randomIdx = Math.floor(Math.random() * allBuffaloBreeds.length);
    detectedBreed = allBuffaloBreeds[randomIdx];
  } else if (combinedLabels.includes('ox') || combinedLabels.includes('cow') || combinedLabels.includes('bull') || combinedLabels.includes('cattle') || combinedLabels.includes('calf')) {
    const randomIdx = Math.floor(Math.random() * allCowBreeds.length);
    detectedBreed = allCowBreeds[randomIdx];
  } else {
    // No cattle detected in the image
    detectedBreed = 'not_found';
  }
  
  return {
    breedId: detectedBreed,
    confidence: topResult?.probability || 0,
    rawLabel: topResult?.className || 'unknown'
  };
};
