/**
 * COFFEE DATA - Comprehensive coffee bean database
 * 
 * Design Philosophy: "Morning Ritual" – Each coffee tells a story
 * Data includes flavor profiles, brewing compatibility, and lifestyle matching
 */

export interface CoffeeBean {
  id: string;
  name: string;
  origin: string;
  region: string;
  roastLevel: 'light' | 'medium' | 'medium-dark' | 'dark';
  flavorProfile: {
    primary: string[];
    secondary: string[];
    body: 'light' | 'medium' | 'full';
    acidity: 'low' | 'medium' | 'high' | 'bright';
    sweetness: 'low' | 'medium' | 'high';
  };
  brewingMethods: string[];
  idealFor: string[];
  description: string;
  story: string;
  intensity: number; // 1-10
  caffeineLevel: 'low' | 'medium' | 'high';
  priceRange: 'budget' | 'mid' | 'premium' | 'specialty';
  imageUrl?: string;
  affiliateUrl?: string;
  price?: number; // Preis in Euro
  pricePerKg?: number; // Preis pro kg in Euro
}

export const coffeeBeans: CoffeeBean[] = [
  {
    id: 'ethiopian-yirgacheffe',
    name: 'Ethiopian Yirgacheffe',
    origin: 'Äthiopien',
    region: 'Yirgacheffe, Sidamo',
    roastLevel: 'light',
    flavorProfile: {
      primary: ['Blaubeere', 'Jasmin', 'Zitrus'],
      secondary: ['Bergamotte', 'Honig', 'Tee-artig'],
      body: 'light',
      acidity: 'bright',
      sweetness: 'high'
    },
    brewingMethods: ['Pour-Over', 'Chemex', 'AeroPress', 'French Press'],
    idealFor: ['Morgengenießer', 'Fruchtliebhaber', 'Kaffee-Entdecker'],
    description: 'Ein lebhafter, komplexer Kaffee mit floralen und fruchtigen Noten.',
    story: 'Aus dem Geburtsland des Kaffees – wilde Kaffeewälder, in denen die Bohnen unter Schatten von Bananenstauden reifen.',
    intensity: 4,
    caffeineLevel: 'medium',
    priceRange: 'specialty',
    affiliateUrl: 'https://www.amazon.de/dp/B009RNV0JG/?tag=repairhub02-21'
  },
  {
    id: 'colombian-supremo',
    name: 'Colombian Supremo',
    origin: 'Kolumbien',
    region: 'Huila, Nariño',
    roastLevel: 'medium',
    flavorProfile: {
      primary: ['Karamell', 'Nuss', 'Rote Früchte'],
      secondary: ['Schokolade', 'Zitrus', 'Süß'],
      body: 'medium',
      acidity: 'medium',
      sweetness: 'high'
    },
    brewingMethods: ['Espresso', 'Pour-Over', 'French Press', 'Vollautomaten', 'Filterkaffee'],
    idealFor: ['Allrounder', 'Einsteiger', 'Milchgetränke'],
    description: 'Ausgewogen und vielseitig – der perfekte Alltagskaffee.',
    story: 'Von den steilen Hängen der Anden, wo Kleinbauern seit Generationen erstklassigen Kaffee anbauen.',
    intensity: 5,
    caffeineLevel: 'medium',
    priceRange: 'mid',
    affiliateUrl: 'https://www.amazon.de/dp/B09YLYBL84/?tag=repairhub02-21'
  },
  {
    id: 'kenyan-aa',
    name: 'Kenya AA',
    origin: 'Kenia',
    region: 'Mount Kenya, Nyeri',
    roastLevel: 'light',
    flavorProfile: {
      primary: ['Schwarze Johannisbeere', 'Tomate', 'Zitrus'],
      secondary: ['Wein', 'Gewürze', 'Komplex'],
      body: 'medium',
      acidity: 'high',
      sweetness: 'medium'
    },
    brewingMethods: ['Pour-Over', 'AeroPress', 'Chemex', 'Siphon'],
    idealFor: ['Abenteurer', 'Säureliebhaber', 'Kaffee-Kenner'],
    description: 'Intensiv und komplex – ein Kaffee für Entdecker.',
    story: 'Die vulkanischen Böden Kenias verleihen diesem Kaffee seine einzigartige Säure und Komplexität.',
    intensity: 6,
    caffeineLevel: 'high',
    priceRange: 'premium',
    affiliateUrl: 'https://www.amazon.de/dp/B003UAFL56/?tag=repairhub02-21'
  },
  {
    id: 'brazilian-santos',
    name: 'Brazilian Santos',
    origin: 'Brasilien',
    region: 'São Paulo, Minas Gerais',
    roastLevel: 'medium-dark',
    flavorProfile: {
      primary: ['Nuss', 'Schokolade', 'Karamell'],
      secondary: ['Erde', 'Mild', 'Cremig'],
      body: 'full',
      acidity: 'low',
      sweetness: 'medium'
    },
    brewingMethods: ['Espresso', 'French Press', 'Mokka', 'Vollautomaten', 'Filterkaffee'],
    idealFor: ['Espresso-Liebhaber', 'Milchgetränke', 'Klassiker'],
    description: 'Sanft und schokoladig – der Klassiker für jeden Tag.',
    story: 'Aus den endlosen Kaffeeplantagen Brasiliens, dem größten Kaffeeproduzenten der Welt.',
    intensity: 6,
    caffeineLevel: 'medium',
    priceRange: 'budget',
    affiliateUrl: 'https://www.amazon.de/dp/B009RNVHSK/?tag=repairhub02-21'
  },
  {
    id: 'sumatra-mandheling',
    name: 'Sumatra Mandheling',
    origin: 'Indonesien',
    region: 'Sumatra, Aceh',
    roastLevel: 'dark',
    flavorProfile: {
      primary: ['Erde', 'Tabak', 'Dunkle Schokolade'],
      secondary: ['Gewürze', 'Kräuter', 'Rauchig'],
      body: 'full',
      acidity: 'low',
      sweetness: 'low'
    },
    brewingMethods: ['French Press', 'Espresso', 'Cold Brew', 'Mokka'],
    idealFor: ['Dunkle Röstung Fans', 'Abendgenießer', 'Experimentierfreudige'],
    description: 'Tiefgründig und erdig – ein Kaffee mit Charakter.',
    story: 'Die einzigartige Wet-Hulling Methode verleiht diesem Kaffee seinen unverwechselbaren erdigen Geschmack.',
    intensity: 8,
    caffeineLevel: 'high',
    priceRange: 'mid',
    affiliateUrl: 'https://www.amazon.de/dp/B009RNVCVM/?tag=repairhub02-21'
  },
  {
    id: 'guatemala-antigua',
    name: 'Guatemala Antigua',
    origin: 'Guatemala',
    region: 'Antigua',
    roastLevel: 'medium',
    flavorProfile: {
      primary: ['Schokolade', 'Rauch', 'Gewürze'],
      secondary: ['Karamell', 'Nuss', 'Blumig'],
      body: 'full',
      acidity: 'medium',
      sweetness: 'medium'
    },
    brewingMethods: ['Espresso', 'Pour-Over', 'French Press', 'Vollautomaten'],
    idealFor: ['Schokoladen-Fans', 'Espresso-Trinker', 'Genießer'],
    description: 'Reich, rauchig und schokoladig – vulkanische Eleganz in der Tasse.',
    story: 'Angebaut zwischen drei Vulkanen, deren mineralreiche Böden diesem Kaffee seine besondere Tiefe verleihen.',
    intensity: 7,
    caffeineLevel: 'medium',
    priceRange: 'mid',
    affiliateUrl: 'https://www.amazon.de/dp/B00XP6K6E6/?tag=repairhub02-21'
  },
  {
    id: 'costa-rica-tarrazu',
    name: 'Costa Rica Tarrazú',
    origin: 'Costa Rica',
    region: 'Tarrazú',
    roastLevel: 'light',
    flavorProfile: {
      primary: ['Honig', 'Aprikose', 'Mandel'],
      secondary: ['Vanille', 'Zitrus', 'Blumig'],
      body: 'light',
      acidity: 'high',
      sweetness: 'high'
    },
    brewingMethods: ['Pour-Over', 'Chemex', 'AeroPress', 'Filterkaffee'],
    idealFor: ['Süße-Liebhaber', 'Morgenrituale', 'Feinschmecker'],
    description: 'Strahlend süß mit Honignoten – pure Lebensfreude.',
    story: 'Aus den Hochlagen Costa Ricas, wo nachhaltige Anbaumethoden und perfektes Klima zusammentreffen.',
    intensity: 4,
    caffeineLevel: 'medium',
    priceRange: 'specialty',
    affiliateUrl: 'https://www.amazon.de/dp/B003WOOKS4/?tag=repairhub02-21'
  },
  {
    id: 'italian-espresso-blend',
    name: 'Italienischer Espresso Blend',
    origin: 'Blend',
    region: 'Brasilien, Vietnam, Indien',
    roastLevel: 'dark',
    flavorProfile: {
      primary: ['Dunkle Schokolade', 'Geröstete Nüsse', 'Karamell'],
      secondary: ['Rauch', 'Gewürze', 'Bitter-süß'],
      body: 'full',
      acidity: 'low',
      sweetness: 'medium'
    },
    brewingMethods: ['Espresso', 'Mokka', 'Vollautomaten', 'Siebträger'],
    idealFor: ['Espresso-Puristen', 'Latte-Liebhaber', 'Cappuccino-Fans'],
    description: 'Klassisch italienisch – kräftig, cremig und perfekt für Milchgetränke.',
    story: 'Eine traditionelle Mischung, wie sie in den Bars von Mailand und Rom serviert wird.',
    intensity: 9,
    caffeineLevel: 'high',
    priceRange: 'mid',
    affiliateUrl: 'https://www.amazon.de/dp/B0BJXR666C/?tag=repairhub02-21'
  },
  {
    id: 'jamaican-blue-mountain',
    name: 'Jamaica Blue Mountain',
    origin: 'Jamaika',
    region: 'Blue Mountains',
    roastLevel: 'medium',
    flavorProfile: {
      primary: ['Blumig', 'Nuss', 'Mild süß'],
      secondary: ['Kräuter', 'Schokolade', 'Cremig'],
      body: 'medium',
      acidity: 'medium',
      sweetness: 'high'
    },
    brewingMethods: ['Pour-Over', 'French Press', 'Siphon', 'Chemex'],
    idealFor: ['Luxus-Genießer', 'Sammler', 'Besondere Anlässe'],
    description: 'Legendär mild und ausgewogen – einer der begehrtesten Kaffees der Welt.',
    story: 'Gewachsen in den nebelverhangenen Blue Mountains, streng kontrolliert und weltweit begehrt.',
    intensity: 4,
    caffeineLevel: 'low',
    priceRange: 'premium',
    affiliateUrl: 'https://www.amazon.de/dp/B009M60C4W/?tag=repairhub02-21'
  },
  {
    id: 'vietnam-robusta',
    name: 'Vietnam Robusta',
    origin: 'Vietnam',
    region: 'Central Highlands',
    roastLevel: 'dark',
    flavorProfile: {
      primary: ['Nuss', 'Holz', 'Bitter'],
      secondary: ['Erde', 'Rauch', 'Kräftig'],
      body: 'full',
      acidity: 'low',
      sweetness: 'low'
    },
    brewingMethods: ['Vietnamese Phin', 'Espresso', 'Cold Brew', 'Mokka'],
    idealFor: ['Koffein-Junkies', 'Vietnamesischer Kaffee', 'Starke Nerven'],
    description: 'Kräftig und wach machend – der Energiekick am Morgen.',
    story: 'Traditionell mit süßer Kondensmilch als Cà phê sữa đá genossen.',
    intensity: 10,
    caffeineLevel: 'high',
    priceRange: 'budget',
    affiliateUrl: 'https://www.amazon.de/dp/B09CMP1Y61/?tag=repairhub02-21'
  },
  {
    id: 'peru-organic',
    name: 'Peru Bio Hochland',
    origin: 'Peru',
    region: 'Cajamarca',
    roastLevel: 'medium',
    flavorProfile: {
      primary: ['Milchschokolade', 'Nuss', 'Karamell'],
      secondary: ['Zitrus', 'Floral', 'Süß'],
      body: 'medium',
      acidity: 'medium',
      sweetness: 'high'
    },
    brewingMethods: ['Pour-Over', 'French Press', 'Filterkaffee', 'Vollautomaten'],
    idealFor: ['Bio-Bewusste', 'Alltagsgenießer', 'Einsteiger'],
    description: 'Sanft und ausgewogen – nachhaltig angebaut in den Anden.',
    story: 'Von Kooperativen in den peruanischen Hochanden, die auf biologischen Anbau setzen.',
    intensity: 5,
    caffeineLevel: 'medium',
    priceRange: 'mid',
    affiliateUrl: 'https://www.amazon.de/dp/B015EH24QG/?tag=repairhub02-21'
  },
  {
    id: 'geisha-panama',
    name: 'Panama Geisha',
    origin: 'Panama',
    region: 'Boquete, Chiriquí',
    roastLevel: 'light',
    flavorProfile: {
      primary: ['Jasmin', 'Bergamotte', 'Pfirsich'],
      secondary: ['Honig', 'Tropisch', 'Tee-artig'],
      body: 'light',
      acidity: 'bright',
      sweetness: 'high'
    },
    brewingMethods: ['Pour-Over', 'Chemex', 'Siphon', 'AeroPress'],
    idealFor: ['Kaffee-Enthusiasten', 'Sammler', 'Besondere Momente'],
    description: 'Der Champagner unter den Kaffees – außergewöhnlich und unvergesslich.',
    story: 'Eine legendäre Varietät, die bei Auktionen Rekordpreise erzielt.',
    intensity: 3,
    caffeineLevel: 'low',
    priceRange: 'premium',
    affiliateUrl: 'https://www.amazon.de/dp/B09MFPXKDK/?tag=repairhub02-21'
  },
  {
    id: 'amazon-espresso-crema',
    name: 'by Amazon Espresso Crema',
    origin: 'Italien',
    region: 'Blend (Rainforest Alliance)',
    roastLevel: 'medium',
    flavorProfile: {
      primary: ['Karamell', 'Dunkle Schokolade', 'Nuss'],
      secondary: ['Cremig', 'Süß', 'Vollmundig'],
      body: 'medium',
      acidity: 'low',
      sweetness: 'medium'
    },
    brewingMethods: ['Espresso', 'Vollautomaten', 'Siebträger', 'Mokka', 'French Press'],
    idealFor: ['Alltagsgenießer', 'Einsteiger', 'Milchgetränke', 'Büro'],
    description: 'Ein cremiger, ausgewogener Espresso mit Karamell- und Schokoladennoten – perfekt für den täglichen Genuss.',
    story: 'In Italien geröstet und mit Rainforest Alliance-Zertifizierung – ein nachhaltiger Alltagskaffee mit über 7.000 positiven Bewertungen.',
    intensity: 6,
    caffeineLevel: 'medium',
    priceRange: 'budget',
    affiliateUrl: 'https://amzn.to/4pW2uyi',
    imageUrl: '/images/products/amazon-espresso-crema.jpg',
    price: 14.99,
    pricePerKg: 14.99
  },
  {
    id: 'mariasole-caffe-crema',
    name: 'MariaSole Caffè Crema',
    origin: 'Italien',
    region: 'Sizilien (Holzfeuerröstung)',
    roastLevel: 'medium',
    flavorProfile: {
      primary: ['Walnuss', 'Schokolade', 'Fruchtig'],
      secondary: ['Holzig', 'Cremig', 'Aromatisch'],
      body: 'medium',
      acidity: 'low',
      sweetness: 'medium'
    },
    brewingMethods: ['Vollautomaten', 'Siebträger', 'Espresso'],
    idealFor: ['Genießer', 'Kaffee-Enthusiasten', 'Traditionsbewusste'],
    description: 'Traditionelle Holzfeuerröstung aus Sizilien – handwerklich hergestellt mit nussig-schokoladigem Aroma.',
    story: 'In Handarbeit über Holzfeuer in Sizilien geröstet – eine Premium-Röstung mit mediterranem Charakter.',
    intensity: 5,
    caffeineLevel: 'medium',
    priceRange: 'premium',
    affiliateUrl: 'https://amzn.to/4reulLs',
    imageUrl: '/images/products/mariasole-caffe-crema.jpg',
    price: 19.99,
    pricePerKg: 19.99
  },
  {
    id: 'schwiizer-schuuemli-crema',
    name: 'Schwiizer Schüümli Crema',
    origin: 'Schweiz',
    region: 'Blend (100% Arabica)',
    roastLevel: 'medium',
    flavorProfile: {
      primary: ['Rote Beeren', 'Toffee', 'Würzig'],
      secondary: ['Beerig', 'Mild', 'Harmonisch'],
      body: 'medium',
      acidity: 'medium',
      sweetness: 'medium'
    },
    brewingMethods: ['Vollautomaten', 'Siebträger', 'Espresso'],
    idealFor: ['Alltagsgenießer', 'Schweizer Kaffeeliebhaber', 'Nachhaltigkeitsbewusste'],
    description: 'Schweizer Röstkunst mit würzig-beerigem Aroma – 100% Arabica mit Rainforest Alliance Zertifizierung.',
    story: 'Von erfahrenen Schweizer Röstmeistern veredelt – alpine Leidenschaft in jeder Bohne.',
    intensity: 5,
    caffeineLevel: 'medium',
    priceRange: 'mid',
    affiliateUrl: 'https://amzn.to/4jWjpQ4',
    imageUrl: '/images/products/schwiizer-schuuemli-crema.jpg',
    price: 12.99,
    pricePerKg: 12.99
  },
  {
    id: 'bonka-seleccion-professional',
    name: 'Bonka Selección Professional Natural',
    origin: 'Blend',
    region: 'Arabica & Robusta Mix',
    roastLevel: 'medium',
    flavorProfile: {
      primary: ['Fruchtig', 'Röstnoten', 'Vollmundig'],
      secondary: ['Rund', 'Leichte Säure', 'Aromatisch'],
      body: 'full',
      acidity: 'medium',
      sweetness: 'medium'
    },
    brewingMethods: ['Vollautomaten', 'Siebträger', 'Espresso', 'Milchgetränke'],
    idealFor: ['Milchgetränke-Fans', 'Alltagsgenießer', 'Büro'],
    description: 'Runder, vollmundiger Kaffee mit fruchtigen Noten – ideal für Milchspezialitäten.',
    story: 'Eine feine Mischung aus Robusta und Arabica für einen ausgewogenen, vollmundigen Geschmack.',
    intensity: 6,
    caffeineLevel: 'medium',
    priceRange: 'budget',
    affiliateUrl: 'https://amzn.to/4t3bSTN',
    imageUrl: '/images/products/bonka-seleccion-professional.jpg',
    price: 16.99,
    pricePerKg: 16.99
  },
  {
    id: 'gorilla-super-bar-crema',
    name: 'Espresso Gorilla Super Bar Crema',
    origin: 'Süd- & Mittelamerika',
    region: 'Blend (80% Arabica, 20% Robusta)',
    roastLevel: 'medium-dark',
    flavorProfile: {
      primary: ['Nuss', 'Holz', 'Vollmundig'],
      secondary: ['Cremig', 'Sahnig', 'Aromatisch'],
      body: 'full',
      acidity: 'low',
      sweetness: 'medium'
    },
    brewingMethods: ['Espresso', 'Vollautomaten', 'Siebträger'],
    idealFor: ['Espresso-Liebhaber', 'Crema-Fans', 'Italienischer Stil'],
    description: 'Vollmundiges Aroma mit Nuss- und Holznoten – sortenrein geröstet für eine perfekte, stabile Crema.',
    story: 'Frisch von der Rösterei – sortenrein geröstet für maximale Aromaentfaltung.',
    intensity: 7,
    caffeineLevel: 'medium',
    priceRange: 'mid',
    affiliateUrl: 'https://amzn.to/4qAmXK6',
    imageUrl: '/images/products/gorilla-super-bar-crema.jpg',
    price: 17.99,
    pricePerKg: 17.99
  },
  {
    id: 'melitta-bellacrema-speciale',
    name: 'Melitta BellaCrema Speciale',
    origin: 'Süd- & Mittelamerika',
    region: '100% Arabica',
    roastLevel: 'light',
    flavorProfile: {
      primary: ['Mild', 'Cremig', 'Sanft'],
      secondary: ['Geringe Säure', 'Weich', 'Harmonisch'],
      body: 'light',
      acidity: 'low',
      sweetness: 'medium'
    },
    brewingMethods: ['Vollautomaten', 'Filterkaffee', 'French Press'],
    idealFor: ['Milchgetränke-Fans', 'Einsteiger', 'Mild-Liebhaber'],
    description: 'Cremig-milder Geschmack mit geringem Säuregehalt – ideal für Kaffee-Milch-Spezialitäten.',
    story: 'Deutsche Röstkunst aus Bremen seit 1908 – sanft geröstet für maximale Milde.',
    intensity: 3,
    caffeineLevel: 'medium',
    priceRange: 'budget',
    affiliateUrl: 'https://amzn.to/4jSY5uC',
    imageUrl: '/images/products/melitta-bellacrema-speciale.png',
    price: 13.99,
    pricePerKg: 13.99
  },
  {
    id: 'melitta-bellacrema-decaf',
    name: 'Melitta BellaCrema Decaf',
    origin: 'Deutschland',
    region: 'Blend (Entkoffeiniert)',
    roastLevel: 'medium',
    flavorProfile: {
      primary: ['Weich', 'Mild', 'Cremig'],
      secondary: ['Sanft', 'Harmonisch', 'Aromatisch'],
      body: 'medium',
      acidity: 'low',
      sweetness: 'medium'
    },
    brewingMethods: ['Vollautomaten', 'Siebträger', 'Espressokocher', 'French Press', 'Filterkaffee'],
    idealFor: ['Koffeinfreie Genießer', 'Abendkaffee', 'Gesundheitsbewusste'],
    description: 'Sanft entkoffeiniert für vollen Geschmack ohne Koffein – perfekt für Caffè Crema und Milchspezialitäten.',
    story: 'Vor der Röstung sanft entkoffeiniert – deutscher Qualitätsstandard seit 1908.',
    intensity: 4,
    caffeineLevel: 'low',
    priceRange: 'mid',
    affiliateUrl: 'https://amzn.to/4r9qKOA',
    imageUrl: '/images/products/melitta-bellacrema-decaf.png',
    price: 15.99,
    pricePerKg: 15.99
  },
  {
    id: 'melitta-bellacrema-lacrema',
    name: 'Melitta BellaCrema La Crema',
    origin: 'Süd- & Mittelamerika',
    region: 'Blend',
    roastLevel: 'medium',
    flavorProfile: {
      primary: ['Nuss', 'Fruchtig', 'Vollmundig'],
      secondary: ['Weich', 'Italienisch', 'Aromatisch'],
      body: 'medium',
      acidity: 'low',
      sweetness: 'medium'
    },
    brewingMethods: ['Vollautomaten', 'Siebträger', 'Espressokocher', 'French Press', 'Filterkaffee'],
    idealFor: ['Caffè Crema Liebhaber', 'Alltagsgenießer', 'Italienischer Stil'],
    description: 'Vollmundig mit dezenten Nussnoten und leichter Fruchtigkeit – italienischer Genuss aus Deutschland.',
    story: 'Deutsche Röstkunst trifft italienischen Geschmack – kräftig ohne bitter zu sein.',
    intensity: 5,
    caffeineLevel: 'medium',
    priceRange: 'budget',
    affiliateUrl: 'https://amzn.to/4r1D97c',
    imageUrl: '/images/products/melitta-bellacrema-lacrema.jpg',
    price: 14.49,
    pricePerKg: 14.49
  },
  {
    id: 'melitta-barista-classic-crema',
    name: 'Melitta Barista Classic Crema',
    origin: 'Deutschland',
    region: 'Blend',
    roastLevel: 'medium',
    flavorProfile: {
      primary: ['Harmonisch', 'Ausgewogen', 'Aromatisch'],
      secondary: ['Fein', 'Weich', 'Cremig'],
      body: 'medium',
      acidity: 'low',
      sweetness: 'medium'
    },
    brewingMethods: ['Vollautomaten', 'Siebträger', 'French Press'],
    idealFor: ['Caffè Crema Fans', 'Milchkaffee Liebhaber', 'Café au Lait'],
    description: 'Ausgewogen harmonischer Geschmack – perfekt für Caffè Crema, Milchkaffee oder Café au Lait.',
    story: 'Vom Röstmeister in Bremen entwickelt – individuelle Rezeptur für besten Geschmack aus jeder Bohne.',
    intensity: 5,
    caffeineLevel: 'medium',
    priceRange: 'mid',
    affiliateUrl: 'https://amzn.to/4qyBVjR',
    imageUrl: '/images/products/melitta-barista-classic-crema.jpg',
    price: 14.99,
    pricePerKg: 14.99
  },
  {
    id: 'gimoka-aroma-classico',
    name: 'Gimoka Aroma Classico',
    origin: 'Italien',
    region: 'Made in Italy',
    roastLevel: 'medium',
    flavorProfile: {
      primary: ['Klassisch', 'Ausgewogen', 'Intensiv'],
      secondary: ['Anhältend', 'Aromatisch', 'Vollmundig'],
      body: 'full',
      acidity: 'low',
      sweetness: 'medium'
    },
    brewingMethods: ['Espresso', 'Vollautomaten', 'Siebträger', 'Mokka'],
    idealFor: ['Espresso-Liebhaber', 'Intensiver Geschmack', 'Italienischer Stil'],
    description: 'Mit einem leichten und ausgewogenen Aroma zeichnet sich die klassische Mischung durch einen anhaltenden und anhaltenden Nachgeschmack aus.',
    story: 'Die Gimoka Group beschäftigt sich seit den 80er Jahren aktiv mit der Entwicklung von leicht recycelbaren, kompostierbaren und umweltfreundlichen Verpackungslösungen.',
    intensity: 10,
    caffeineLevel: 'high',
    priceRange: 'budget',
    affiliateUrl: 'https://amzn.to/3LXgcD4',
    imageUrl: '/images/products/gimoka-aroma-classico.jpg',
    price: 11.65,
    pricePerKg: 11.65
  },
  {
    id: 'amazon-house-blend',
    name: 'by Amazon House Blend',
    origin: 'Belgien',
    region: 'Rainforest Alliance',
    roastLevel: 'medium',
    flavorProfile: {
      primary: ['Ausgewogen', 'Mild', 'Harmonisch'],
      secondary: ['Weich', 'Süß', 'Vollmundig'],
      body: 'full',
      acidity: 'medium',
      sweetness: 'medium'
    },
    brewingMethods: ['Vollautomaten', 'Filterkaffee', 'French Press', 'Espresso', 'Pour-Over'],
    idealFor: ['Alltagsgenießer', 'Einsteiger', 'Nachhaltigkeitsbewusste', 'Büro'],
    description: 'Smooth, with well-rounded acidity, balanced sweetness, and full body – 100% Arabica, Rainforest Alliance zertifiziert.',
    story: 'Mit jedem Kauf helfen Sie Hunderten von Landwirten und ihren Familien auf der ganzen Welt und leisten auch Ihren Beitrag für den Regenwald.',
    intensity: 3,
    caffeineLevel: 'medium',
    priceRange: 'budget',
    affiliateUrl: 'https://amzn.to/461JGXj',
    imageUrl: '/images/products/amazon-house-blend.jpg',
    price: 14.73,
    pricePerKg: 14.73
  },
  {
    id: 'incapto-kolumbien-specialty',
    name: 'Incapto Spezialitäten-Kaffeebohnen Single-Origin Kolumbien',
    origin: 'Kolumbien',
    region: 'Huila',
    roastLevel: 'medium',
    flavorProfile: {
      primary: ['Kakao', 'Panela'],
      secondary: ['Blumig', 'Zitronig'],
      body: 'medium',
      acidity: 'medium',
      sweetness: 'medium'
    },
    brewingMethods: ['Espresso', 'Filterkaffee'],
    idealFor: ['Espresso-Liebhaber', 'Kräftig-Fans'],
    description: 'Kolumbianischer Kaffee mit blumigem Duft, Kakao und Panela, cremigem Körper und zitroniger Note. SCA 84 Punkte.',
    story: 'Von Incapto – Specialty Coffee Association (SCA) 84 Punkte.',
    intensity: 8,
    caffeineLevel: 'medium',
    priceRange: 'premium',
    affiliateUrl: 'https://amzn.to/3O45ueE',
    imageUrl: '/images/products/0_R6qH3PQPkWi2fE2Net8zWe_1769276511563_na1fn_L2hvbWUvdWJ1bnR1L2luY2FwdG8ta29sdW1iaWVuLWthZmZlZWJvaG5lbg.webp',
    price: 24.99,
    pricePerKg: 24.99
  },
  {
    id: 'delta-cafes-gold',
    name: 'Delta Cafés Kaffeebohnen Gold',
    origin: 'Amerika, Afrika',
    region: 'Delta Cafés',
    roastLevel: 'dark',
    flavorProfile: {
      primary: ['Honig', 'Reife Früchte', 'Geröstete Nüsse'],
      secondary: ['Würzig', 'Fruchtig'],
      body: 'full',
      acidity: 'medium',
      sweetness: 'medium'
    },
    brewingMethods: ['Vollautomaten', 'Espresso'],
    idealFor: ['Espresso-Liebhaber', 'Kräftig-Fans', 'Vollautomaten-Besitzer'],
    description: 'Kostbare Mischung mit afrikanischen Robustas und amerikanischen Arabicas. Rein, ausgewogen und voller Vitalität.',
    story: 'Von Delta Cafés – Intensität 12.',
    intensity: 10,
    caffeineLevel: 'high',
    priceRange: 'mid',
    affiliateUrl: 'https://amzn.to/3NBaU0K',
    imageUrl: '/images/products/1_K1ky6DASAO54AuAik55cW9_1769276471673_na1fn_L2hvbWUvdWJ1bnR1L3Byb2R1Y3RfaW1hZ2U.webp',
    price: 29.99,
    pricePerKg: 14.99
  },
  {
    id: 'joerges-gorilla-espresso-impianto',
    name: 'Joerges Gorilla Espresso Impianto',
    origin: 'Indien, Lateinamerika',
    region: 'Joerges',
    roastLevel: 'medium-dark',
    flavorProfile: {
      primary: ['Schokolade'],
      secondary: ['Fruchtig'],
      body: 'full',
      acidity: 'medium',
      sweetness: 'medium'
    },
    brewingMethods: ['Espresso', 'Vollautomaten'],
    idealFor: ['Alltagsgenießer', 'Vollautomaten-Besitzer'],
    description: 'Schokoladige ganze Bohnen mit fruchtigem Abgang.',
    story: 'Von Joerges – Qualitätskaffee.',
    intensity: 7,
    caffeineLevel: 'medium',
    priceRange: 'mid',
    affiliateUrl: 'https://amzn.to/49VFtFZ',
    imageUrl: '/images/products/2_5P9OfoPu6tEYwkK6dEdX0L_1769276570878_na1fn_L2hvbWUvdWJ1bnR1L2pvZXJnZXNfZ29yaWxsYV9lc3ByZXNzb19pbXBpYW50bw.jpeg',
    price: 17.99,
    pricePerKg: 17.99
  },
  {
    id: 'segafredo-intermezzo',
    name: 'Segafredo Zanetti Intermezzo',
    origin: 'Italien',
    region: 'Segafredo',
    roastLevel: 'medium-dark',
    flavorProfile: {
      primary: ['Würzig', 'Vollmundig'],
      secondary: ['Kräftig'],
      body: 'full',
      acidity: 'medium',
      sweetness: 'medium'
    },
    brewingMethods: ['Espresso', 'Vollautomaten', 'Siebträger'],
    idealFor: ['Espresso-Liebhaber', 'Kräftig-Fans', 'Vollautomaten-Besitzer'],
    description: 'Kraftvoller Kaffee mit Würze, Struktur und ausgezeichneter Fülle. Ein ausgezeichneter Kaffee für jede Gelegenheit.',
    story: 'Von Segafredo – Italienische Kaffeetradition.',
    intensity: 8,
    caffeineLevel: 'medium',
    priceRange: 'budget',
    affiliateUrl: 'https://amzn.to/49TCKfU',
    imageUrl: '/images/products/3_URnHahO0EQ7EvGGGyf952R_1769276527790_na1fn_L2hvbWUvdWJ1bnR1L3Byb2R1Y3RfaW1hZ2VzL3NlZ2FmcmVkb19pbnRlcm1lenpv.webp',
    price: 12.99,
    pricePerKg: 12.99
  },
  {
    id: 'melitta-bellacrema-intenso-pads',
    name: 'Melitta BellaCrema Intenso Kaffee-Pads',
    origin: 'Deutschland',
    region: 'Melitta',
    roastLevel: 'dark',
    flavorProfile: {
      primary: ['Kräftig', 'Nussig'],
      secondary: ['Aromatisch'],
      body: 'medium',
      acidity: 'medium',
      sweetness: 'medium'
    },
    brewingMethods: ['Kaffeepads für Pad-Maschine'],
    idealFor: ['Alltagsgenießer'],
    description: 'Kräftige Röstung, geröstet in Deutschland, Stärke 4.',
    story: 'Von Melitta – Bohnen aus 4C-konformen Anbau.',
    intensity: 4,
    caffeineLevel: 'high',
    priceRange: 'mid',
    affiliateUrl: 'https://amzn.to/4r9LFkm',
    imageUrl: '/images/products/4_IKRRq3bhZl3y64LaWzLL1G_1769276502748_na1fn_L2hvbWUvdWJ1bnR1L3Byb2R1Y3RfaW1hZ2U.jpeg',
    price: 24.99
  },
  {
    id: 'melitta-barista-classic-crema-new',
    name: 'Melitta Barista Classic Crema',
    origin: 'Deutschland',
    region: 'Melitta',
    roastLevel: 'medium',
    flavorProfile: {
      primary: ['Ausgewogen', 'Harmonisch'],
      secondary: ['Cremig'],
      body: 'medium',
      acidity: 'medium',
      sweetness: 'medium'
    },
    brewingMethods: ['Vollautomat', 'Siebträger', 'French Press'],
    idealFor: ['Einsteiger', 'Mild-Genießer', 'Vollautomaten-Besitzer'],
    description: 'Ausgewogener und harmonischer Kaffee, mittlere Röstung, Stärke 3. Besonders für Vollautomaten geeignet.',
    story: 'Von Melitta – 4C-konformer Anbau.',
    intensity: 3,
    caffeineLevel: 'high',
    priceRange: 'budget',
    affiliateUrl: 'https://amzn.to/4bOsHeK',
    imageUrl: '/images/products/5_PJdn4L3nC1amEYkg28LaFZ_1769276481846_na1fn_L2hvbWUvdWJ1bnR1L21lbGl0dGFfYmFyaXN0YV9jbGFzc2ljX2NyZW1h.webp',
    price: 12.99,
    pricePerKg: 12.99
  },
  {
    id: 'melitta-barista-crema-forte',
    name: 'Melitta Barista Classic Crema Forte',
    origin: 'Deutschland',
    region: 'Melitta',
    roastLevel: 'dark',
    flavorProfile: {
      primary: ['Kräftig', 'Vollmundig'],
      secondary: ['Aromatisch'],
      body: 'full',
      acidity: 'medium',
      sweetness: 'medium'
    },
    brewingMethods: ['Vollautomat', 'Siebträger', 'French Press'],
    idealFor: ['Alltagsgenießer', 'Vollautomaten-Besitzer'],
    description: 'Kräftige Röstung, Stärke 4. Für Kaffee-Vollautomaten.',
    story: 'Von Melitta – 4C-konformen Anbau.',
    intensity: 4,
    caffeineLevel: 'high',
    priceRange: 'mid',
    affiliateUrl: 'https://amzn.to/4qEDkFy',
    imageUrl: '/images/products/6_OtoESdzZcje4UWkSSaeqeo_1769276452485_na1fn_L2hvbWUvdWJ1bnR1L3VwbG9hZC9zZWFyY2hfaW1hZ2VzL0FoeXRVemMwQ0M0bg.jpg',
    price: 14.99,
    pricePerKg: 14.99
  },
  {
    id: 'melitta-bellacrema-crema-dolce',
    name: 'Melitta BellaCrema Crema Dolce',
    origin: 'Deutschland',
    region: 'Melitta',
    roastLevel: 'medium',
    flavorProfile: {
      primary: ['Cremig', 'Nussig'],
      secondary: ['Mild', 'Süß'],
      body: 'medium',
      acidity: 'medium',
      sweetness: 'medium'
    },
    brewingMethods: ['Vollautomat', 'Siebträger', 'Handfilter', 'French Press', 'Espressokocher'],
    idealFor: ['Alltagsgenießer', 'Vollautomaten-Besitzer'],
    description: 'Milder Kaffee mit nussigem Aroma und feiner Crema. Sanfte Röstung für ausgewogenen Charakter.',
    story: 'Von Melitta – Qualitätskaffee.',
    intensity: 4,
    caffeineLevel: 'medium',
    priceRange: 'premium',
    affiliateUrl: 'https://amzn.to/4qAFXIt',
    imageUrl: '/images/products/7_yaEksE2XO76rxHIqxqFKaI_1769276591707_na1fn_L2hvbWUvdWJ1bnR1L3Byb2R1Y3RfaW1hZ2U.jpeg',
    price: 14.99,
    pricePerKg: 14.99
  },
  {
    id: 'melitta-bellacrema-bio',
    name: 'Melitta BellaCrema Bio',
    origin: 'Deutschland',
    region: 'Melitta',
    roastLevel: 'medium',
    flavorProfile: {
      primary: ['Schokolade'],
      secondary: ['Cremig', 'Mild', 'Ausgewogen'],
      body: 'medium',
      acidity: 'medium',
      sweetness: 'medium'
    },
    brewingMethods: ['Kaffee-Vollautomat'],
    idealFor: ['Einsteiger', 'Mild-Genießer', 'Nachhaltigkeitsbewusste', 'Vollautomaten-Besitzer'],
    description: 'Hochwertige Bio-Qualität, ausgewogener Geschmack und vielseitig in der Zubereitung.',
    story: 'Von Melitta – EU Organic, Rainforest Alliance.',
    intensity: 3,
    caffeineLevel: 'high',
    priceRange: 'mid',
    affiliateUrl: 'https://amzn.to/4pXqFg0',
    imageUrl: '/images/products/9_zeLL5bxblELitxk2jyXhz4_1769276538615_na1fn_L2hvbWUvdWJ1bnR1L21lbGl0dGEtYmVsbGFjcmVtYS1iaW8.jpeg',
    price: 15.99,
    pricePerKg: 15.99
  },
  {
    id: 'lavazza-qualita-oro',
    name: 'Lavazza Qualita Oro',
    origin: 'Italien',
    region: 'Lavazza',
    roastLevel: 'medium',
    flavorProfile: {
      primary: ['Fruchtig', 'Blumig'],
      secondary: ['Süß', 'Aromatisch', 'Malz', 'Honig'],
      body: 'medium',
      acidity: 'medium',
      sweetness: 'medium'
    },
    brewingMethods: ['Espresso', 'Vollautomaten', 'Siebträger'],
    idealFor: ['Alltagsgenießer', 'Vollautomaten-Besitzer'],
    description: 'Lavazza Qualita Oro Kaffeebohnen – 100% Arabica.',
    story: 'Von Lavazza – Italienische Kaffeetradition seit 1895.',
    intensity: 5,
    caffeineLevel: 'medium',
    priceRange: 'mid',
    affiliateUrl: 'https://amzn.to/4q1fGBX',
    imageUrl: '/images/products/10_vZyhJNuoMbKzHGv5lcLv2Q_1769276555361_na1fn_L2hvbWUvdWJ1bnR1L2xhdmF6emFfcXVhbGl0YV9vcm8.webp',
    price: 18.99,
    pricePerKg: 18.99
  },
  {
    id: 'lavazza-crema-e-aroma-blau',
    name: 'Lavazza Crema e Aroma Blau',
    origin: 'Italien',
    region: 'Lavazza',
    roastLevel: 'medium',
    flavorProfile: {
      primary: ['Cremig', 'Aromatisch'],
      secondary: ['Ausgewogen'],
      body: 'full',
      acidity: 'medium',
      sweetness: 'medium'
    },
    brewingMethods: ['Espresso', 'Cappuccino', 'Latte Macchiato', 'Vollautomaten'],
    idealFor: ['Alltagsgenießer', 'Vollautomaten-Besitzer'],
    description: 'Lavazza Espresso-Mischung mit cremigem, aromatischem und ausgewogenem Geschmack. Ideal für Milchspezialitäten.',
    story: 'Von Lavazza – Vielseitiger Klassiker.',
    intensity: 5,
    caffeineLevel: 'medium',
    priceRange: 'mid',
    affiliateUrl: 'https://amzn.to/4pXqRvK',
    imageUrl: '/images/products/11_KQz4LcfUSo8u6QRrUij7Am_1769276500755_na1fn_L2hvbWUvdWJ1bnR1L3Byb2R1Y3RfaW1hZ2U.webp',
    price: 14.99,
    pricePerKg: 14.99
  },
  {
    id: 'lavazza-qualita-rossa',
    name: 'Lavazza Qualita Rossa',
    origin: 'Italien',
    region: 'Lavazza',
    roastLevel: 'medium-dark',
    flavorProfile: {
      primary: ['Schokolade', 'Nuss'],
      secondary: ['Cremig', 'Süß', 'Vollmundig'],
      body: 'full',
      acidity: 'medium',
      sweetness: 'medium'
    },
    brewingMethods: ['Espresso', 'Vollautomaten', 'Siebträger', 'Cappuccino'],
    idealFor: ['Alltagsgenießer', 'Vollautomaten-Besitzer'],
    description: 'Authentische italienische Mischung. Gleichmäßig geröstet für reichen und intensiven Geschmack.',
    story: 'Von Lavazza – Italienischer Klassiker.',
    intensity: 5,
    caffeineLevel: 'medium',
    priceRange: 'premium',
    affiliateUrl: 'https://amzn.to/49VTaVq',
    imageUrl: '/images/products/12_BBRgSRgAhXsj2kFi3sxVcx_1769276449546_na1fn_L2hvbWUvdWJ1bnR1L3VwbG9hZC9zZWFyY2hfaW1hZ2VzLzJ3TG1mNmZqWkhYNA.jpg',
    price: 15.99,
    pricePerKg: 15.99
  },
  {
    id: 'lavazza-crema-e-aroma-braun',
    name: 'Lavazza Crema e Aroma',
    origin: 'Brasilien, Afrika, Asien',
    region: 'Lavazza',
    roastLevel: 'medium',
    flavorProfile: {
      primary: ['Schokolade'],
      secondary: ['Cremig', 'Aromatisch'],
      body: 'full',
      acidity: 'medium',
      sweetness: 'medium'
    },
    brewingMethods: ['Espressomaschinen', 'Kaffeevollautomaten', 'Siebträgermaschine', 'Kaffeepresse', 'Mokkakanne'],
    idealFor: ['Espresso-Liebhaber', 'Kräftig-Fans'],
    description: 'Perfekte Mischung für morgendlichen Kaffee oder Espresso. Köstlich und cremig.',
    story: 'Von Lavazza – Intensität 8/10.',
    intensity: 8,
    caffeineLevel: 'medium',
    priceRange: 'mid',
    affiliateUrl: 'https://amzn.to/4pYrK74',
    imageUrl: '/images/products/13_H5i3SNUZZQu5D1acuWVsey_1769276457542_na1fn_L2hvbWUvdWJ1bnR1L3Byb2R1Y3RfaW1hZ2U.webp',
    price: 14.99,
    pricePerKg: 14.99
  },
  {
    id: 'lavazza-crema-e-gusto-classico',
    name: 'Lavazza Crema e Gusto Classico',
    origin: 'Italien',
    region: 'Lavazza',
    roastLevel: 'dark',
    flavorProfile: {
      primary: ['Schokolade', 'Nuss', 'Karamell'],
      secondary: ['Cremig', 'Süß', 'Vollmundig'],
      body: 'full',
      acidity: 'medium',
      sweetness: 'medium'
    },
    brewingMethods: ['Espresso', 'Vollautomaten', 'Siebträger'],
    idealFor: ['Alltagsgenießer', 'Vollautomaten-Besitzer'],
    description: 'Sanfte Mischung aus Arabica aus Brasilien und Robusta aus Südostasien. Vollmundiger Geschmack mit Schokoladennote.',
    story: 'Von Lavazza – Einhüllende Mischung.',
    intensity: 7,
    caffeineLevel: 'medium',
    priceRange: 'mid',
    affiliateUrl: 'https://amzn.to/3M6aajH',
    imageUrl: '/images/products/14_wSuTuht8enI3QPh1OSmYF5_1769276561013_na1fn_L2hvbWUvdWJ1bnR1L3VwbG9hZC9zZWFyY2hfaW1hZ2VzLzZvRVk4eTRjRm9VZA.jpg',
    price: 13.99,
    pricePerKg: 13.99
  },
  {
    id: 'lavazza-qualita-oro-perfect-symphony',
    name: 'Lavazza Qualita Oro Perfect Symphony',
    origin: 'Italien',
    region: 'Lavazza',
    roastLevel: 'medium',
    flavorProfile: {
      primary: ['Blumig', 'Fruchtig'],
      secondary: ['Schokolade'],
      body: 'full',
      acidity: 'medium',
      sweetness: 'medium'
    },
    brewingMethods: ['Caffè Crema', 'Caffè Latte', 'Cappuccino', 'Latte Macchiato'],
    idealFor: ['Alltagsgenießer'],
    description: 'Leicht verdaulich und für Kenner ein wahrer Genuss. 100% feine und süße Arabica-Kaffeebohnen.',
    story: 'Von Lavazza – Premium-Kaffee.',
    intensity: 5,
    caffeineLevel: 'medium',
    priceRange: 'mid',
    affiliateUrl: 'https://amzn.to/4r3EQRm',
    imageUrl: '/images/products/15_QWu54pH54XC83bKY0l4VZE_1769276492240_na1fn_L2hvbWUvdWJ1bnR1L2xhdmF6emFfcXVhbGl0YV9vcm8.webp',
    price: 18.99,
    pricePerKg: 18.99
  },
  {
    id: 'lavazza-caffe-crema-classico',
    name: 'Lavazza Caffè Crema Classico',
    origin: 'Italien',
    region: 'Lavazza',
    roastLevel: 'medium',
    flavorProfile: {
      primary: ['Schokolade', 'Holz'],
      secondary: ['Fruchtig', 'Würzig'],
      body: 'full',
      acidity: 'medium',
      sweetness: 'medium'
    },
    brewingMethods: ['Kaffee-Vollautomaten', 'Espresso- und Filtermaschinen', 'Siebträger', 'Filterkaffee', 'Mokka'],
    idealFor: ['Alltagsgenießer', 'Vollautomaten-Besitzer'],
    description: 'Aromatische und ausgewogene Mischung mit schokoladigen Aromen. Ideal für Milchrezepte.',
    story: 'Von Lavazza – Klassiker für Caffè Crema.',
    intensity: 7,
    caffeineLevel: 'high',
    priceRange: 'premium',
    affiliateUrl: 'https://amzn.to/3O20eZ2',
    imageUrl: '/images/products/16_UEQ1gqyJ2fgJ9c6CeYrFIq_1769276500557_na1fn_L2hvbWUvdWJ1bnR1L2xhdmF6emFfY2FmZmVfY3JlbWFfY2xhc3NpY28.webp',
    price: 16.99,
    pricePerKg: 16.99
  },
  {
    id: 'jacobs-cafe-crema-intense',
    name: 'Jacobs Café Crema Intense',
    origin: 'Deutschland',
    region: 'Jacobs',
    roastLevel: 'medium-dark',
    flavorProfile: {
      primary: ['Kakao', 'Nuss'],
      secondary: ['Cremig'],
      body: 'medium',
      acidity: 'medium',
      sweetness: 'medium'
    },
    brewingMethods: ['Kaffeevollautomat', 'Siebträger'],
    idealFor: ['Alltagsgenießer'],
    description: 'Intensiver Café Crema mit Noten von Kakao und Nuss. Ideal für Vollautomaten oder Siebträger.',
    story: 'Von Jacobs – Deutsche Kaffeetradition.',
    intensity: 7,
    caffeineLevel: 'high',
    priceRange: 'mid',
    affiliateUrl: 'https://amzn.to/3NJ1vnJ',
    imageUrl: '/images/products/17_Q16LYjIYD4NTjSGbeVTnq2_1769276472088_na1fn_L2hvbWUvdWJ1bnR1L2phY29ic19jYWZlX2NyZW1hX2ludGVuc2U.jpeg',
    price: 13.99,
    pricePerKg: 13.99
  }
];

export interface BrewingMethod {
  id: string;
  name: string;
  icon: string;
  description: string;
  grindSize: string;
  brewTime: string;
  difficulty: 'einfach' | 'mittel' | 'fortgeschritten';
  bestFor: string[];
}

export const brewingMethods: BrewingMethod[] = [
  {
    id: 'espresso',
    name: 'Espresso / Siebträger',
    icon: '☕',
    description: 'Konzentriert und intensiv unter hohem Druck.',
    grindSize: 'Sehr fein',
    brewTime: '25-30 Sekunden',
    difficulty: 'fortgeschritten',
    bestFor: ['Espresso', 'Cappuccino', 'Latte']
  },
  {
    id: 'vollautomaten',
    name: 'Vollautomat',
    icon: '🤖',
    description: 'Bequem und konsistent auf Knopfdruck.',
    grindSize: 'Fein bis mittel',
    brewTime: '30-60 Sekunden',
    difficulty: 'einfach',
    bestFor: ['Alltag', 'Büro', 'Schneller Genuss']
  },
  {
    id: 'pour-over',
    name: 'Pour-Over / Handfilter',
    icon: '🫖',
    description: 'Klarer, sauberer Geschmack durch langsames Aufgießen.',
    grindSize: 'Mittel',
    brewTime: '3-4 Minuten',
    difficulty: 'mittel',
    bestFor: ['Helle Röstungen', 'Komplexe Aromen', 'Morgenritual']
  },
  {
    id: 'french-press',
    name: 'French Press',
    icon: '🍶',
    description: 'Vollmundig und ölig durch Immersion.',
    grindSize: 'Grob',
    brewTime: '4 Minuten',
    difficulty: 'einfach',
    bestFor: ['Vollmundiger Geschmack', 'Mehrere Tassen', 'Einsteiger']
  },
  {
    id: 'aeropress',
    name: 'AeroPress',
    icon: '💨',
    description: 'Vielseitig und experimentierfreudig.',
    grindSize: 'Fein bis mittel',
    brewTime: '1-2 Minuten',
    difficulty: 'mittel',
    bestFor: ['Reisen', 'Experimente', 'Schneller guter Kaffee']
  },
  {
    id: 'mokka',
    name: 'Mokka / Bialetti',
    icon: '🔥',
    description: 'Italienischer Klassiker auf dem Herd.',
    grindSize: 'Fein',
    brewTime: '5 Minuten',
    difficulty: 'einfach',
    bestFor: ['Starker Kaffee', 'Tradition', 'Kleine Mengen']
  },
  {
    id: 'filter',
    name: 'Filterkaffeemaschine',
    icon: '☕',
    description: 'Der Klassiker für größere Mengen.',
    grindSize: 'Mittel',
    brewTime: '5-8 Minuten',
    difficulty: 'einfach',
    bestFor: ['Büro', 'Familie', 'Unkompliziert']
  },
  {
    id: 'cold-brew',
    name: 'Cold Brew',
    icon: '🧊',
    description: 'Sanft und süß durch kalte Extraktion.',
    grindSize: 'Sehr grob',
    brewTime: '12-24 Stunden',
    difficulty: 'einfach',
    bestFor: ['Sommer', 'Wenig Säure', 'Vorbereitung']
  }
];

export interface FlavorCategory {
  id: string;
  name: string;
  description: string;
  colors: string[];
  flavors: string[];
  image?: string;
}

export const flavorCategories: FlavorCategory[] = [
  {
    id: 'fruity',
    name: 'Fruchtig & Hell',
    description: 'Lebhafte Noten von Beeren, Zitrus und tropischen Früchten.',
    colors: ['#E57373', '#FFB74D', '#FFF176'],
    flavors: ['Beeren', 'Zitrus', 'Steinobst', 'Tropisch'],
    image: '/images/flavor-fruity.jpg'
  },
  {
    id: 'nutty',
    name: 'Nussig & Schokoladig',
    description: 'Warme Noten von Nüssen, Karamell und Schokolade.',
    colors: ['#8D6E63', '#A1887F', '#D7CCC8'],
    flavors: ['Nuss', 'Schokolade', 'Karamell', 'Mandel'],
    image: '/images/flavor-earthy.jpg'
  },
  {
    id: 'earthy',
    name: 'Erdig & Würzig',
    description: 'Tiefe Noten von Erde, Holz und Gewürzen.',
    colors: ['#5D4037', '#795548', '#A1887F'],
    flavors: ['Erde', 'Holz', 'Tabak', 'Gewürze'],
    image: '/images/flavor-earthy.jpg'
  },
  {
    id: 'floral',
    name: 'Blumig & Tee-artig',
    description: 'Elegante Noten von Jasmin, Bergamotte und Honig.',
    colors: ['#CE93D8', '#F8BBD9', '#E1BEE7'],
    flavors: ['Jasmin', 'Bergamotte', 'Honig', 'Tee'],
    image: '/images/flavor-fruity.jpg'
  }
];

export interface LifestyleType {
  id: string;
  name: string;
  icon: string;
  description: string;
  preferences: {
    intensity: [number, number];
    acidity: string[];
    roastLevel: string[];
  };
}

export const lifestyleTypes: LifestyleType[] = [
  {
    id: 'early-bird',
    name: 'Frühaufsteher',
    icon: '🌅',
    description: 'Der Tag beginnt mit dem ersten Sonnenstrahl und einer Tasse Kaffee.',
    preferences: {
      intensity: [3, 6],
      acidity: ['medium', 'bright'],
      roastLevel: ['light', 'medium']
    }
  },
  {
    id: 'power-worker',
    name: 'Power-Arbeiter',
    icon: '💼',
    description: 'Kaffee ist der Treibstoff für produktive Tage.',
    preferences: {
      intensity: [6, 10],
      acidity: ['low', 'medium'],
      roastLevel: ['medium', 'dark']
    }
  },
  {
    id: 'connoisseur',
    name: 'Genießer',
    icon: '🎩',
    description: 'Kaffee ist Kunst – jede Tasse ein Erlebnis.',
    preferences: {
      intensity: [4, 7],
      acidity: ['medium', 'bright', 'high'],
      roastLevel: ['light', 'medium']
    }
  },
  {
    id: 'social-sipper',
    name: 'Geselliger Genießer',
    icon: '👥',
    description: 'Kaffee verbindet – am besten mit Freunden.',
    preferences: {
      intensity: [4, 7],
      acidity: ['low', 'medium'],
      roastLevel: ['medium', 'medium-dark']
    }
  },
  {
    id: 'night-owl',
    name: 'Nachteule',
    icon: '🦉',
    description: 'Die besten Ideen kommen nach Mitternacht.',
    preferences: {
      intensity: [1, 5],
      acidity: ['low', 'medium'],
      roastLevel: ['medium', 'dark']
    }
  },
  {
    id: 'health-conscious',
    name: 'Gesundheitsbewusst',
    icon: '🌿',
    description: 'Qualität und Nachhaltigkeit stehen im Vordergrund.',
    preferences: {
      intensity: [3, 6],
      acidity: ['medium', 'high'],
      roastLevel: ['light', 'medium']
    }
  }
];

export type QuizAnswers = {
  flavorPreference?: string;
  brewingMethod?: string;
  intensity?: number;
  lifestyle?: string;
  drinkStyle?: string;
  timeOfDay?: string;
};

export function getRecommendations(answers: QuizAnswers): CoffeeBean[] {
  console.log('getRecommendations called with:', answers);
  console.log('coffeeBeans count:', coffeeBeans.length);
  
  // Score-based recommendation system - always returns results
  const scoredCoffees = coffeeBeans.map(coffee => {
    let score = 0;
    
    // Score by flavor preference (highest weight)
    if (answers.flavorPreference) {
      const flavorMap: Record<string, string[]> = {
        'fruity': ['blaubeere', 'jasmin', 'zitrus', 'beeren', 'aprikose', 'schwarze johannisbeere', 'rote früchte', 'honig', 'pfirsich', 'bergamotte', 'tropisch'],
        'nutty': ['nuss', 'schokolade', 'karamell', 'mandel', 'haselnuss', 'erdnuss', 'milchschokolade', 'dunkle schokolade', 'geröstete nüsse'],
        'earthy': ['erde', 'tabak', 'holz', 'rauch', 'gewürze', 'kräuter', 'zeder', 'rauchig'],
        'floral': ['jasmin', 'blumig', 'bergamotte', 'honig', 'tee-artig', 'vanille', 'floral']
      };
      
      const targetFlavors = flavorMap[answers.flavorPreference] || [];
      const allFlavors = [...coffee.flavorProfile.primary, ...coffee.flavorProfile.secondary];
      const matchCount = allFlavors.filter(f => 
        targetFlavors.some(tf => f.toLowerCase().includes(tf))
      ).length;
      score += matchCount * 4; // High weight for flavor match
    }
    
    // Score by brewing method
    if (answers.brewingMethod) {
      const methodMap: Record<string, string[]> = {
        'espresso': ['espresso', 'siebträger'],
        'vollautomaten': ['vollautomaten', 'espresso'],
        'pour-over': ['pour-over', 'chemex', 'handfilter'],
        'french-press': ['french press'],
        'aeropress': ['aeropress'],
        'mokka': ['mokka', 'bialetti'],
        'filter': ['filterkaffee', 'filter'],
        'cold-brew': ['cold brew']
      };
      
      const targetMethods = methodMap[answers.brewingMethod] || [];
      const hasMethod = coffee.brewingMethods.some(m => 
        targetMethods.some(tm => m.toLowerCase().includes(tm))
      );
      if (hasMethod) score += 6; // High weight for brewing method match
    }
    
    // Score by intensity (closer = better)
    if (answers.intensity !== undefined) {
      const intensityDiff = Math.abs(coffee.intensity - answers.intensity);
      score += Math.max(0, 5 - intensityDiff); // Max 5 points for exact match
    }
    
    // Score by drink style
    if (answers.drinkStyle === 'milk') {
      if (coffee.roastLevel === 'medium-dark' || coffee.roastLevel === 'dark') score += 4;
      if (coffee.roastLevel === 'medium') score += 3;
      if (coffee.flavorProfile.body === 'full') score += 2;
    } else if (answers.drinkStyle === 'black') {
      if (coffee.roastLevel === 'light') score += 4;
      if (coffee.roastLevel === 'medium') score += 3;
      if (coffee.flavorProfile.acidity === 'bright' || coffee.flavorProfile.acidity === 'high') score += 2;
    } else if (answers.drinkStyle === 'both') {
      if (coffee.roastLevel === 'medium') score += 4; // Versatile
      if (coffee.roastLevel === 'medium-dark') score += 2;
    }
    
    // Score by lifestyle
    if (answers.lifestyle === 'connoisseur') {
      if (coffee.priceRange === 'specialty' || coffee.priceRange === 'premium') score += 3;
    } else if (answers.lifestyle === 'power-worker') {
      if (coffee.caffeineLevel === 'high') score += 3;
      if (coffee.intensity >= 7) score += 2;
    } else if (answers.lifestyle === 'early-bird') {
      if (coffee.caffeineLevel !== 'low') score += 2;
      if (coffee.roastLevel === 'light' || coffee.roastLevel === 'medium') score += 2;
    } else if (answers.lifestyle === 'night-owl') {
      if (coffee.caffeineLevel === 'high') score += 2;
      if (coffee.intensity >= 6) score += 1;
    } else if (answers.lifestyle === 'health-conscious') {
      if (coffee.priceRange === 'specialty' || coffee.origin === 'Peru') score += 2;
    } else if (answers.lifestyle === 'social-sipper') {
      if (coffee.roastLevel === 'medium') score += 2; // Crowd-pleaser
    }
    
    // Add small random factor for variety
    score += Math.random() * 0.5;
    
    // AFFILIATE BOOST: Kaffees mit Affiliate-Links bekommen einen Bonus
    if (coffee.affiliateUrl) {
      score += 15; // Starker Bonus für Affiliate-Produkte
    }
    
    return { coffee, score };
  });
  
  // Sort by score descending
  scoredCoffees.sort((a, b) => b.score - a.score);
  
  console.log('Top 3 scored coffees:', scoredCoffees.slice(0, 3).map(s => ({ name: s.coffee.name, score: s.score, hasAffiliate: !!s.coffee.affiliateUrl })));
  
  // Always return top 3 recommendations
  const results = scoredCoffees.slice(0, 3).map(item => item.coffee);
  console.log('Returning results:', results.length, 'coffees');
  return results;
}
