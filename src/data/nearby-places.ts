import places from './nearby-places.json';
import { existingNearby } from './existing-nearby';
import { visit } from './nearby-visit';

export const nearby = places;
export const nearbyDirectory = [
  ...existingNearby.map(([slug, en, si]) => ({ slug, name: { en, si }, url: '/' + slug })),
  ...nearby.map(({ slug, name }) => ({ slug, name, url: '/nearby/' + slug + '/' })),
];

export function nearbyLanguageUrl(url: string, language: 'si' | 'en') {
  if (language === 'si') return url;
  return url + (url.startsWith('/nearby/') ? '#english' : '#visit-en');
}

export const district = 'https://www.nuwaraeliyadist.lk/en/places';
export const railway = 'https://www.railway.gov.lk/web/index.php?Itemid=0&catid=49%3Astation-details-&id=166%3Amain-line&lang=en&option=com_content&view=article';
const municipality = 'https://www.nuwaraeliya.mc.gov.lk/index.php/information/about';
const teaItinerary = 'https://tourism.cp.gov.lk/en/tour-itinerary/glimpse-ceylon-tea';

const managers: Record<string, { en: string; si: string; source: string }> = {
  'grand-hotel-nuwara-eliya': {
    en: 'The Grand Hotel Nuwara Eliya',
    si: 'නුවරඑළිය ග්‍රෑන්ඩ් හෝටලය',
    source: 'https://www.thegrandhotelnuwaraeliya.com/dining/tea-lounge/',
  },
  'hill-club': {
    en: 'The Hill Club',
    si: 'හිල් ක්ලබ් සමාජය',
    source: 'https://hillclubsrilanka.lk/contact-us/',
  },
  'sri-bhakta-hanuman-temple': {
    en: 'Chinmaya Mission Trust',
    si: 'චින්මය මෙහෙවර භාරය',
    source: 'https://www.mandirmaps.com/lk/central/ramboda/',
  },
  'holy-trinity-church': {
    en: 'Holy Trinity Church office, Diocese of Colombo',
    si: 'කොළඹ දියෝකීසිය, ශුද්ධ ත්‍රිත්ව දේවස්ථාන කාර්යාලය',
    source: 'https://dioceseofcolombo.com/churches/holy-trinity-church-nuwara-eliya/',
  },
  'christ-church-warleigh': {
    en: 'Christ Church, Dickoya, Diocese of Colombo',
    si: 'කොළඹ දියෝකීසිය, දික්ඔය ක්‍රිස්තු දේවස්ථානය',
    source: 'https://dioceseofcolombo.com/churches/christ-church-dickoya/',
  },
};

export function visitFor(kind: string) {
  switch (kind) {
    case 'church':
    case 'temple':
      return visit.worship;
    case 'heritage':
    case 'tea':
      return visit.business;
    case 'hill':
    case 'waterfall':
    case 'station':
    case 'reservoir':
    case 'pilgrimage':
      return visit[kind];
    default:
      throw new Error('Unknown attraction type: ' + kind);
  }
}

export function managementFor(place: (typeof nearby)[number]) {
  if (place.kind === 'station') {
    return { en: 'Sri Lanka Railways', si: 'ශ්‍රී ලංකා දුම්රිය දෙපාර්තමේන්තුව', source: railway };
  }
  return managers[place.slug];
}

export function referenceFor(place: (typeof nearby)[number]) {
  switch (place.slug) {
    case 'ramboda-falls':
    case 'lovers-leap-waterfall':
      return teaItinerary;
    case 'pidurutalagala':
    case 'single-tree-hill':
    case 'shanthipura-viewpoint':
      return municipality;
    case 'kotmale-dam':
      return 'https://www.ceb.lk/front_img/img_reports/1748839124LTGEP-2025-2044-FINAL_c.pdf#page=275';
    case 'dunsinane-falls':
    case 'castlereagh-reservoir':
      return place.photo.source;
    default:
      return managementFor(place)?.source ?? district;
  }
}

const hours: Record<string, { en: string; si: string }> = {
  'grand-hotel-nuwara-eliya': {
    en: 'The hotel lists Grand Veranda opening from 9:00 a.m. to 9:00 p.m. and high tea from noon to 6:00 p.m.',
    si: 'හෝටලය ග්‍රෑන්ඩ් වෙරන්ඩාව පෙ.ව. 9 සිට ප.ව. 9 දක්වා විවෘත බවත්, විශේෂ තේ සංග්‍රහය දහවල් 12 සිට ප.ව. 6 දක්වා බවත් දක්වයි.',
  },
  'hill-club': {
    en: 'The private club asks eligible day visitors to enquire about tours. Contact the club before going.',
    si: 'පෞද්ගලික සමාජය නැරඹුම් සංචාර සඳහා සුදුසු අමුත්තන්ට කලින් විමසන ලෙස දන්වයි. යාමට පෙර සමාජය අමතන්න.',
  },
};
export function openingFor(place: (typeof nearby)[number], language: 'si' | 'en') {
  return hours[place.slug]?.[language] ?? visitFor(place.kind)[language].hours;
}
