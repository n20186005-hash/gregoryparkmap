import editorial from './nearby-editorial.json';
import { district, managementFor, nearby, referenceFor } from './nearby-places';

type Place = (typeof nearby)[number];
type Text = { en: string; si: string };
type Management = Text & { source: string };

const gazette = 'https://efl.lk/wp-content/uploads/2020/04/enviromental-foundation-quick-refernce-gide-to-relevant-indusrial-standards-of-sri-lanka-a4-bookred-190430211019.pdf#page=187';
const hydro = 'https://www.ceb.lk/plant-operation/en';

const management: Record<string, Management> = {
  'lovers-leap-waterfall': {
    en: 'Nuwara Eliya Municipal Council is the local authority identified in the development plan. The plan identifies Pedro Estate land adjoining the waterfall. Use the signed approach and respect estate boundaries.',
    si: 'සංවර්ධන සැලැස්ම අනුව ප්‍රාදේශීය බලධාරියා නුවරඑළිය මහ නගර සභාවයි. ඇල්ලට යාබද පේද්‍රෝ වත්තේ ඉඩම් එහි සඳහන් වේ. පුවරු සහිත පිවිසුම භාවිත කර වතු සීමා පිළිපදින්න.',
    source: 'https://www.uda.gov.lk/attachments/dev-plans-2021-2030/Nuwara%20Eliya.pdf#page=235',
  },
  'ramboda-falls': {
    en: 'Ramboda Falls PLC operates the hotel property by the lower falls. The roadside view and the upper walking approach have separate access, so follow the notices at the entrance you choose.',
    si: 'පහළ ඇල්ල අසල හෝටල් පරිශ්‍රය රම්බොඩ ෆෝල්ස් පීඑල්සී සමාගම පවත්වාගෙන යයි. මාර්ගාසන්න නැරඹුම හා ඉහළ පාමඟට වෙනම ප්‍රවේශ ඇත. ඔබ තෝරාගත් පිවිසුමේ දැන්වීම් පිළිපදින්න.',
    source: 'https://cdn.cse.lk/cmt/upload_report_file/1185_1788173338455.pdf#page=119',
  },
  'devon-falls': {
    en: 'Upper Kotmale project conditions assign the Ministry of Irrigation and Water Management responsibility for the specified waterfall-flow measures. For visitor access, use the signed Devon Falls roadside lookout.',
    si: 'ඉහළ කොත්මලේ ව්‍යාපෘති කොන්දේසි අනුව නියමිත ඇල්ලේ ජල ප්‍රවාහ පියවර වාරිමාර්ග හා ජල කළමනාකරණ අමාත්‍යාංශයේ වගකීමකි. නැරඹීමට පුවරු සහිත ඩෙවොන් මාර්ගාසන්න නැරඹුම් තැන භාවිත කරන්න.',
    source: gazette,
  },
  'st-clairs-falls': {
    en: 'The Upper Kotmale environmental conditions assign oversight of waterfall-flow measures to the Ministry of Irrigation and Water Management. Use the Talawakelle roadside viewpoint for the visit.',
    si: 'ඉහළ කොත්මලේ පාරිසරික කොන්දේසි අනුව ඇල්ලේ ජල ප්‍රවාහ පියවර අධීක්ෂණය වාරිමාර්ග හා ජල කළමනාකරණ අමාත්‍යාංශයට අයත්ය. නැරඹීමට තලවකැලේ මාර්ගාසන්න නැරඹුම් ස්ථානය භාවිත කරන්න.',
    source: gazette,
  },
  'bomburu-ella-waterfall': {
    en: 'Uva Paranagama Pradeshiya Sabha is the local council for the Perawella approach and publishes directions to the falls. Follow the trailhead notices for access and charges.',
    si: 'පේරවැල්ල පිවිසුම අයත් ඌව පරණගම ප්‍රාදේශීය සභාව ඇල්ලට යන මඟ පළ කරයි. ප්‍රවේශය හා ගාස්තු සඳහා පාමඟ ආරම්භයේ දැන්වීම් පිළිපදින්න.',
    source: 'https://uvaparanagama.ps.gov.lk/bomburu-ella-waterfall/',
  },
  pidurutalagala: {
    en: 'The Sri Lanka Air Force has a station on Pidurutalagala. Follow checkpoint instructions for the summit road and use a public viewpoint when the approach is restricted.',
    si: 'පිදුරුතලාගල ශ්‍රී ලංකා ගුවන් හමුදා ස්ථානයක් ඇත. මුදුනේ පාර සඳහා මුරපොළ උපදෙස් පිළිපදින්න. පිවිසුම සීමා කළ විට පොදු නැරඹුම් තැනක් භාවිත කරන්න.',
    source: 'https://www.airforce.lk/pages.php?pages=Piduruthalagala',
  },
  'grand-hotel-nuwara-eliya': {
    en: 'The Nuwara Eliya Hotels Company operates the historic hotel. Ask hotel reception about garden access, dining and the Grand Veranda.',
    si: 'ඓතිහාසික හෝටලය නුවරඑළියා හෝටල් සමාගම පවත්වාගෙන යයි. උද්‍යානය, ආහාර සහ ග්‍රෑන්ඩ් වෙරන්ඩාව ගැන පිළිගැනීමේ කවුළුවෙන් විමසන්න.',
    source: 'https://www.thegrandhotelnuwaraeliya.com/about-us/',
  },
  'shanthipura-viewpoint': {
    en: 'The Sri Lanka Air Force opened the named Eagle’s Viewpoint tower. Follow its entrance notices if visiting that facility and use the marked public approach for the village lookout.',
    si: 'ඊගල්ස් නැරඹුම් කුලුන ශ්‍රී ලංකා ගුවන් හමුදාව විවෘත කළේය. කුලුනට යන්නේ නම් එහි පිවිසුම් දැන්වීම් බලන්න. ගමේ නැරඹුම් තැනට සලකුණු කළ පොදු පිවිසුම භාවිත කරන්න.',
    source: 'https://www.airforce.lk/news.php?news=7105',
  },
  'moon-plains': {
    en: 'The Department of Agriculture runs the Seetha Eliya seed farm through which the visitor approach passes. At Sandathenna’s visitor reception, check the designated transfer and that day’s admission arrangements.',
    si: 'අමුත්තන්ගේ මාර්ගය හරහා යන සීතාඑළිය බීජ ගොවිපළ කෘෂිකර්ම දෙපාර්තමේන්තුව පවත්වාගෙන යයි. සඳතැන්න කවුළුවෙන් නියමිත රථය හා එදින ප්‍රවේශ පිළිවෙත් විමසන්න.',
    source: 'https://tourismmin.gov.lk/web/en/news-ministry/306-2022-02-18-04-45-28',
  },
  'adams-peak': {
    en: 'The Sri Padasthana chief incumbent oversees the summit shrine. Follow the seasonal notices posted for the Nallathanniya approach and current pilgrimage arrangements.',
    si: 'මුදුනේ පූජා ස්ථානය ශ්‍රී පාදස්ථානාධිපති හිමියන්ගේ අධීක්ෂණය යටතේ පවතී. නල්ලතන්නිය පිවිසුමේ වන්දනා සමයේ පළ කරන දැන්වීම් හා එදින පිළිවෙත් බලන්න.',
    source: 'https://asianmirror.lk/news/sri-pada-access-road-belongs-to-the-public-not-wildlife-department-chief-incumbent/',
  },
  'castlereagh-reservoir': {
    en: 'The Ceylon Electricity Board identifies Castlereagh as a reservoir in its Laxapana hydropower complex. Use a public lookout and follow signs around working facilities.',
    si: 'කාසල්රී ලංකා විදුලිබල මණ්ඩලයේ ලක්ෂපාන ජලවිදුලි සංකීර්ණයේ ජලාශයකි. පොදු නැරඹුම් තැනක් භාවිත කර ක්‍රියාත්මක පහසුකම් අවට පුවරු පිළිපදින්න.',
    source: hydro,
  },
  'kotmale-dam': {
    en: 'The Mahaweli Authority manages and maintains the Kotmale reservoir. The Ceylon Electricity Board operates the power plant. Follow posted boundaries at the dam.',
    si: 'කොත්මලේ ජලාශයේ කළමනාකරණය හා නඩත්තුව මහවැලි අධිකාරියට අයත්ය. විදුලි බලාගාරය ලංකා විදුලිබල මණ්ඩලය පවත්වාගෙන යයි. වේල්ලේ පුවරු සහිත සීමා පිළිපදින්න.',
    source: 'https://naosl.gov.lk/web/images/audit-reports/upload/2023/State-Corporations/2-XXXVI/Mahaweli-Authority-of-Sri-Lanka-and-Group--E.pdf#page=52',
  },
  'kotmale-mahaweli-maha-seya': {
    en: 'The Cabinet recorded transfer of the sacred site to the Mahaweli Cultural Foundation Trust for completion, maintenance and renovation of the Maha Seya.',
    si: 'මහා සෑයේ ඉදිකිරීම අවසන් කිරීම, නඩත්තුව හා ප්‍රතිසංස්කරණය සඳහා පූජා භූමිය මහවැලි සංස්කෘතික පදනම් භාරයට පැවරීම අමාත්‍ය මණ්ඩලය සටහන් කර ඇත.',
    source: 'https://www.cabinetoffice.gov.lk/cab/index.php?Itemid=49&dID=7900&id=16&lang=en&option=com_content&view=article',
  },
  'labookellie-tea-centre': {
    en: 'Damro runs the Labookellie tea centre, formerly known as the Mackwoods Labookellie Tea Centre. Its visitor desk handles lounge access and enquiries about tours.',
    si: 'කලින් මැක්වුඩ්ස් ලබුකැලේ තේ මධ්‍යස්ථානය ලෙස හැඳින්වූ මෙය ඩැම්රෝ පවත්වාගෙන යයි. තේ මැදිරියට පිවිසීම හා සංචාර ගැන අමුත්තන්ගේ කවුළුවෙන් විමසන්න.',
    source: 'https://tourism.cp.gov.lk/en/labookelle-tea-centre',
  },
  'gartmore-falls': {
    en: 'The district lists the falls within Gartmore Tea Estate. Follow estate gate instructions for the road to the lookout and keep to the visitor approach.',
    si: 'දිස්ත්‍රික් ලැයිස්තුව ඇල්ල ගාට්මෝර් තේ වත්ත තුළ දක්වයි. නැරඹුම් තැනට යන පාර සඳහා වතු ගේට්ටුවේ උපදෙස් අනුගමනය කර අමුත්තන්ගේ පිවිසුමේ රැඳෙන්න.',
    source: district,
  },
  'st-xaviers-church': {
    en: 'This is the Roman Catholic St. Francis Xavier parish church on Chapel Street. Ask the church office about visiting and follow its service notices.',
    si: 'මෙය චැපල් වීදියේ රෝමානු කතෝලික ශාන්ත ෆ්‍රැන්සිස් සේවියර් පල්ලියයි. නැරඹීම ගැන කාර්යාලයෙන් විමසා දේව මෙහෙය දැන්වීම් පිළිපදින්න.',
    source: 'https://www.christian.gov.lk/churches/nuwaraeliya-district.html',
  },
  'japan-peace-pagoda-walapane': {
    en: 'The district attributes the construction of the pagoda to Nipponzan Myohoji monks. Follow the instructions given at the pagoda’s own entrance for the worship area.',
    si: 'දිස්ත්‍රික් ලැයිස්තුව චෛත්‍යයේ ඉදිකිරීම නිප්පොන්සන් මියෝහෝජි භික්ෂූන්ට අයත් කරයි. වන්දනා ප්‍රදේශයට චෛත්‍ය පිවිසුමේ දෙන උපදෙස් පිළිපදින්න.',
    source: district,
  },
};

const access: Record<string, Text> = {
  'dunsinane-falls': { en: 'Use the posted public approach in the Pundaluoya valley. Obtain permission at the relevant estate gate before leaving the public road for an estate path.', si: 'පුඬළුඔය නිම්නයේ පුවරු සහිත පොදු පිවිසුම භාවිත කරන්න. පොදු පාරෙන් වතු මාවතකට යාමට පෙර අදාළ වතු ගේට්ටුවෙන් අවසර ගන්න.' },
  'glassaugh-falls': { en: 'Ask at the Glassaugh Estate entrance about the permitted route. Use signed public access where provided and respect estate boundaries.', si: 'අවසර ඇති මාර්ගය ග්ලාසෝ වතු පිවිසුමෙන් විමසන්න. පුවරු සහිත පොදු ප්‍රවේශය භාවිත කර වතු සීමා පිළිපදින්න.' },
  'single-tree-hill': { en: 'The Nuwara Eliya Municipal Council identifies Single Tree Hill as a local attraction. Use the public approach and follow signs where it meets plantation land.', si: 'නුවරඑළිය මහ නගර සභාව සිංගල් ට්‍රී කන්ද දේශීය නැරඹුම් තැනක් ලෙස දක්වයි. පොදු පිවිසුම භාවිත කර වතු ඉඩම හමුවන තැන්වල පුවරු පිළිපදින්න.' },
  'aberdeen-falls': { en: 'Follow notices at the Ginigathhena trail entrance. The signed visitor approach is the point to check current trail access.', si: 'ගිනිගත්හේන පාමඟ පිවිසුමේ දැන්වීම් බලන්න. එදින පාමඟ ප්‍රවේශය නියමිත අමුත්තන්ගේ පිවිසුමෙන් විමසන්න.' },
  'laxapana-falls': { en: 'Follow the notices at the waterfall entrance. The Ceylon Electricity Board operates hydropower facilities in this valley, which have their own access boundaries.', si: 'ඇල්ලේ පිවිසුම් දැන්වීම් පිළිපදින්න. ලංකා විදුලිබල මණ්ඩලයේ මෙම නිම්නයේ ජලවිදුලි පහසුකම්වලට වෙනම ප්‍රවේශ සීමා ඇත.' },
  'nanu-oya-falls': { en: 'Check signs at the village-side waterfall approach. Sri Lanka Railways operates the separate station and railway premises.', si: 'ගම පැත්තේ ඇල්ලට යන පිවිසුම් පුවරු බලන්න. වෙනම දුම්රිය ස්ථානය හා දුම්රිය පරිශ්‍රය ශ්‍රී ලංකා දුම්රිය පවත්වාගෙන යයි.' },
  'gayathri-peedam': { en: 'Ask the temple attendants at the gate about visiting during worship, footwear and photos.', si: 'වන්දනාව අතරතුර පිවිසීම, පාවහන් සහ ඡායාරූප පිළිබඳ ගේට්ටුව අසල කෝවිල් භාර කාර්ය මණ්ඩලයෙන් විමසන්න.' },
  'kadiyanlena-falls': { en: 'Follow access and stopping notices for the public road and bridge. Use the permitted viewing space off the road.', si: 'පොදු පාරේ හා පාලමේ ප්‍රවේශ සහ නැවතුම් දැන්වීම් පිළිපදින්න. පාරෙන් ඉවත අවසර ඇති නැරඹුම් ඉඩ භාවිත කරන්න.' },
  'harasbadda-mini-worlds-end': { en: 'The Nuwara Eliya District Secretariat lists the Harasbadda lookout on the Walapane side. Follow the access notices at the viewing area.', si: 'නුවරඑළිය දිස්ත්‍රික් ලේකම් කාර්යාලය වලපනේ පැත්තේ හරස්බැද්ද නැරඹුම් තැන ලැයිස්තුගත කරයි. එහි ප්‍රවේශ දැන්වීම් පිළිපදින්න.' },
};

const mapNames: Record<string, string> = {
  'lovers-leap-waterfall': 'Lover’s Leap Waterfall, Hawa Eliya, Nuwara Eliya',
  'ramboda-falls': 'Ramboda Falls, Ramboda Pass, Nuwara Eliya Road',
  'devon-falls': 'Devon Falls Viewpoint, Dimbula, A7',
  'st-clairs-falls': 'St Clair’s Falls Viewpoint, Talawakelle, A7',
  'bomburu-ella-waterfall': 'Bomburu Ella Waterfall Entrance, Perawella, Uva Paranagama',
  'shanthipura-viewpoint': 'Shanthipura View Point, Shanthipura, Nuwara Eliya',
  'moon-plains': 'Moon Plains Sandathenna, Seetha Eliya, Nuwara Eliya',
  'adams-peak': 'Sri Pada Nallathanniya Trailhead, Maskeliya',
  'kotmale-dam': 'Kotmale Dam, Kadadora, Kotmale',
  'labookellie-tea-centre': 'Damro Labookellie Tea Centre, A5, Nuwara Eliya',
  'st-xaviers-church': 'St Francis Xavier’s Church, Chapel Street, Nuwara Eliya',
  'harasbadda-mini-worlds-end': 'Harasbedda Mini World’s End, Haragama Road, Walapane',
  'glassaugh-falls': 'Glassaugh Falls (Glasogh Falls), Glassaugh Estate, Nanu Oya',
};

export function editorialFor(place: Place) {
  const entry = editorial[place.slug as keyof typeof editorial];
  if (!entry) throw new Error('Missing editorial details for ' + place.slug);
  return entry;
}

export function destinationFor(place: Place) {
  return (mapNames[place.slug] ?? place.name.en + ', ' + place.area.en) + ', Sri Lanka';
}

export function managementNoteFor(place: Place) {
  return management[place.slug] ?? managementFor(place) ?? { ...access[place.slug], source: place.slug === 'laxapana-falls' ? hydro : referenceFor(place) };
}
