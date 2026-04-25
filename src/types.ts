export interface BreedInfo {
  id: string;
  name: string;
  scientificName: string;
  origin: string;
  characteristics: string[];
  description: string;
  confidence?: number;
}

export const CATTLE_BREEDS: Record<string, BreedInfo> = {
  gir: {
    id: 'gir',
    name: 'Gir',
    scientificName: 'Bos indicus',
    origin: 'Gujarat, India',
    characteristics: ['Convex forehead', 'Long pendulous ears', 'High milk yield', 'Heat tolerant'],
    description: 'The Gir is one of the principal Zebu breeds originating in India. It is famous for its tolerance to stress and high milk production.'
  },
  sahiwal: {
    id: 'sahiwal',
    name: 'Sahiwal',
    scientificName: 'Bos indicus',
    origin: 'Punjab, Pakistan',
    characteristics: ['Reddish-brown color', 'Prominent hump', 'Tick resistant', 'Dairy breed'],
    description: 'Sahiwal is an endangered breed of Zebu cattle which is used in dairy production, considered one of the best in the subcontinent.'
  },
  murrah: {
    id: 'murrah',
    name: 'Murrah Buffalo',
    scientificName: 'Bubalus bubalis',
    origin: 'Haryana, India',
    characteristics: ['Jet black skin', 'Tightly curled horns', 'High milk fat', 'Robust built'],
    description: 'The Murrah buffalo is a breed of water buffalo originally from Haryana, used globally to improve dairy buffalo milk production.'
  },
  holstein: {
    id: 'holstein',
    name: 'Holstein Friesian',
    scientificName: 'Bos taurus',
    origin: 'Netherlands / Germany',
    characteristics: ['Black and white patched', 'Highest milk production', 'Large size', 'Adaptable'],
    description: 'The world\'s highest-production dairy animals, instantly recognizable by their distinct black and white color patterns.'
  },
  jersey: {
    id: 'jersey',
    name: 'Jersey',
    scientificName: 'Bos taurus',
    origin: 'Jersey (Channel Islands)',
    characteristics: ['Light brown color', 'High butterfat milk', 'Small frame', 'Docile nature'],
    description: 'Jerseys are known for their high milk fat and protein content, and they are highly adaptable to hot climates.'
  },
  angus: {
    id: 'angus',
    name: 'Angus',
    scientificName: 'Bos taurus',
    origin: 'Scotland',
    characteristics: ['Solid black or red', 'Naturally polled (no horns)', 'Excellent meat quality', 'Weather resistant'],
    description: 'One of the most popular beef breeds globally, known for highly marbled meat and excellent maternal traits.'
  },
  brahman: {
    id: 'brahman',
    name: 'Brahman',
    scientificName: 'Bos indicus',
    origin: 'United States',
    characteristics: ['Large hump over shoulders', 'Excess skin (dewlap)', 'Heat tolerance', 'Insect resistance'],
    description: 'Bred in the US from cattle imported from India. Highly adaptable to hot, harsh climates and resistant to many parasites.'
  },
  hereford: {
    id: 'hereford',
    name: 'Hereford',
    scientificName: 'Bos taurus',
    origin: 'England',
    characteristics: ['Red body with white face', 'High foraging ability', 'Docile', 'Excellent beef quality'],
    description: 'A widely used beef breed known for its distinctive red and white face pattern and strong foraging abilities on rugged terrain.'
  },
  red_sindhi: {
    id: 'red_sindhi',
    name: 'Red Sindhi',
    scientificName: 'Bos indicus',
    origin: 'Sindh, Pakistan',
    characteristics: ['Deep red color', 'High heat tolerance', 'Good milk yield', 'Disease resistant'],
    description: 'A very popular Zebu dairy breed. Highly adaptable to extreme heat and widely used for cross-breeding.'
  },
  kankrej: {
    id: 'kankrej',
    name: 'Kankrej',
    scientificName: 'Bos indicus',
    origin: 'Gujarat / Rajasthan',
    characteristics: ['Silver-grey to dark black', 'Large lyre-shaped horns', 'Fast active gait', 'Dual-purpose'],
    description: 'One of the heaviest Indian cattle breeds, known for large horns and used both for agriculture draft work and dairy.'
  },
  ongole: {
    id: 'ongole',
    name: 'Ongole',
    scientificName: 'Bos indicus',
    origin: 'Andhra Pradesh, India',
    characteristics: ['Glossy white coat', 'Giant muscular frame', 'Disease resistance', 'Sturdy hooves'],
    description: 'Famous globally for establishing the Brahman breed in America. Very strong, heavy breed used for draft and meat internationally.'
  },
  tharparkar: {
    id: 'tharparkar',
    name: 'Tharparkar',
    scientificName: 'Bos indicus',
    origin: 'Sindh, Pakistan',
    characteristics: ['White or light grey', 'Medium size', 'Drought resistant', 'Good dairy yield'],
    description: 'A dual-purpose breed that remains productive even on poor dry forage and extreme desert heat environments.'
  },
  hariana: {
    id: 'hariana',
    name: 'Hariana',
    scientificName: 'Bos indicus',
    origin: 'Haryana, India',
    characteristics: ['White or light grey', 'Compact body', 'Dual-purpose', 'Powerful draft animals'],
    description: 'One of the most prominent dual-purpose breeds in North India, valued equally for milk production and strong draft power.'
  },
  deoni: {
    id: 'deoni',
    name: 'Deoni',
    scientificName: 'Bos indicus',
    origin: 'Maharashtra, India',
    characteristics: ['Spotted black and white', 'Drooping ears', 'Disease resistant', 'Dual-purpose'],
    description: 'A popular dual-purpose breed from the Deccan plateau, known for its distinct black and white spots and strong immunity.'
  },
  hallikar: {
    id: 'hallikar',
    name: 'Hallikar',
    scientificName: 'Bos indicus',
    origin: 'Karnataka, India',
    characteristics: ['Dark grey to black', 'Long backward curving horns', 'Extremely compact', 'Draft breed'],
    description: 'The premier draft breed of South India, famous for its trotting ability and immense stamina for carting and plowing.'
  },
  jaffarabadi: {
    id: 'jaffarabadi',
    name: 'Jaffarabadi Buffalo',
    scientificName: 'Bubalus bubalis',
    origin: 'Gujarat, India',
    characteristics: ['Massive black body', 'Broad flat horns', 'Very high milk yield', 'Heavy weight'],
    description: 'One of the heaviest buffalo breeds in India, renowned for extremely high milk production and massive physical frame.'
  },
  surti: {
    id: 'surti',
    name: 'Surti Buffalo',
    scientificName: 'Bubalus bubalis',
    origin: 'Gujarat, India',
    characteristics: ['Medium size', 'Sickle-shaped horns', 'Two white collars', 'Good milk fat'],
    description: 'A well-known dairy buffalo breed from Western India. Easily identifiable by its sickle-shaped horns and white V-shaped collars.'
  },
  nili_ravi: {
    id: 'nili_ravi',
    name: 'Nili-Ravi Buffalo',
    scientificName: 'Bubalus bubalis',
    origin: 'Punjab, India/Pakistan',
    characteristics: ['Wall eyes (white iris)', 'White markings on face/legs', 'Excellent milk yield', 'Wedge-shaped body'],
    description: 'A prized dairy buffalo prominent in Punjab, distinctively known for its "wall eyes" and white markings on the extremities.'
  },
  bhadawari: {
    id: 'bhadawari',
    name: 'Bhadawari Buffalo',
    scientificName: 'Bubalus bubalis',
    origin: 'Uttar Pradesh, India',
    characteristics: ['Copper colored body', 'Two white lines on neck', 'Highest milk fat percentage', 'Heat tolerant'],
    description: 'Famous for producing milk with the highest fat content among all buffalo breeds (up to 13%), and highly adapted to extreme harsh climates.'
  }
};
