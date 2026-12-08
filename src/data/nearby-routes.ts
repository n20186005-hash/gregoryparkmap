type Bilingual = { si: string; en: string };

interface Stop {
  slug: string;
  minutes: string;
  optional?: boolean;
  note: Bilingual;
}

interface Route {
  slug: string;
  title: Bilingual;
  summary: Bilingual;
  start: Bilingual;
  short: Bilingual;
  access: Bilingual;
  origin: string;
  destination: string;
  waypoints: string[];
  mode: 'walking' | 'driving';
  stops: Stop[];
  sources: Array<{ href: string; label: Bilingual }>;
}

export const townWalk: Route = {
  slug: 'town-centre-heritage-walk',
  title: { en: 'Nuwara Eliya town centre heritage walk', si: 'නුවරඑළිය නගර මධ්‍යයේ ඓතිහාසික පාගමන' },
  summary: {
    en: 'Allow 2½–3½ hours for the old post office, Victoria Park, the Grand Hotel exterior and an optional church visit. Start at the post office on Queen Elizabeth Drive.',
    si: 'පැරණි තැපැල් කාර්යාලය, වික්ටෝරියා උද්‍යානය, ග්‍රෑන්ඩ් හෝටලයේ පිටත සහ කැමති නම් දේවස්ථානය නැරඹීමට පැය දෙකහමාරක් සිට තුනහමාරක් වෙන් කරන්න. ක්වීන් එලිසබෙත් ඩ්‍රයිව්හි තැපැල් කාර්යාලයෙන් පටන් ගන්න.',
  },
  start: {
    en: 'From Gregory Park, take a tuk-tuk to the historic post office building on Queen Elizabeth Drive. Start on the public pavement by the red-brick façade. Walk to Victoria Park’s public entrance, then continue along the town streets to Grand Hotel Road. Finish at the Grand Hotel or continue to Holy Trinity Church on Church Road and arrange your return from there.',
    si: 'ග්‍රෙගරි උද්‍යානයෙන් ත්‍රිරෝද රථයකින් ක්වීන් එලිසබෙත් ඩ්‍රයිව්හි ඓතිහාසික තැපැල් කාර්යාල ගොඩනැගිල්ලට යන්න. රතු ගඩොල් ඉදිරිපස අසල පොදු පදික මාවතෙන් ගමන අරඹන්න. වික්ටෝරියා උද්‍යානයේ පොදු පිවිසුමට ඇවිද ගොස් නගර වීදි ඔස්සේ ග්‍රෑන්ඩ් හෝටල් පාරට යන්න. හෝටලයෙන් ගමන අවසන් කරන්න. නැතහොත් පල්ලිය පාරේ ශුද්ධ ත්‍රිත්ව දේවස්ථානය දක්වා ගොස් එතැනින් ආපසු රථයක් සූදානම් කරගන්න.',
  },
  short: {
    en: 'With 60–90 minutes, keep the post office and the Grand Hotel exterior. Skip the church detour first and pass Victoria Park without entering if the ticket queue is long. Save a sit-down tea for a longer visit.',
    si: 'මිනිත්තු 60–90ක් තිබේ නම් තැපැල් කාර්යාලය සහ ග්‍රෑන්ඩ් හෝටලයේ පිටත බලන්න. මුලින් දේවස්ථානයට යන අමතර කොටස අත්හරින්න. ප්‍රවේශ පත්‍ර පෝලිම දිගු නම් වික්ටෝරියා උද්‍යානයට ඇතුළු නොවී ඉදිරියට යන්න. වාඩි වී තේ බීමට වැඩි කාලයක් ඇති දිනක් තෝරන්න.',
  },
  access: {
    en: 'Allow 30–45 minutes in total for walking and road crossings, plus time for any queues. The park has its own admission arrangements. For the church interior, contact the parish ahead of time and give services priority. Ask hotel reception before entering guest areas.',
    si: 'පාගමනට සහ මාර්ග හරස් කිරීමට එකතුව මිනිත්තු 30–45ක්ද පෝලිම් සඳහා අමතර කාලයක්ද තබන්න. උද්‍යානයට වෙනම ප්‍රවේශ ක්‍රමයක් ඇත. දේවස්ථානය ඇතුළත බැලීමට කලින් කාර්යාලය අමතා දේව මෙහෙයන්ට ප්‍රමුඛත්වය දෙන්න. හෝටලයේ අමුත්තන්ගේ ප්‍රදේශවලට ඇතුළු වීමට පෙර පිළිගැනීමේ කවුළුවෙන් විමසන්න.',
  },
  origin: 'Nuwara Eliya Post Office, Queen Elizabeth Drive, Sri Lanka',
  destination: 'Holy Trinity Church, Church Road, Nuwara Eliya, Sri Lanka',
  waypoints: ['Victoria Park, Nuwara Eliya, Sri Lanka', 'Grand Hotel Nuwara Eliya, Sri Lanka'],
  mode: 'walking',
  stops: [
    { slug: 'nuwara-eliya-post-office', minutes: '15–20', note: {
      en: 'Look for the red brick and the clock tower from the pavement. Use the entrance only if it is open to visitors. If you need postal services, check the current counter location separately.',
      si: 'පදික මාවතේ සිට රතු ගඩොල් සහ ඔරලෝසු කුලුන බලන්න. අමුත්තන්ට විවෘත නම් පමණක් පිවිසුම භාවිත කරන්න. තැපැල් සේවාවක් අවශ්‍ය නම් දැනට කවුළුව තිබෙන ස්ථානය වෙනම විමසන්න.',
    } },
    { slug: 'victoria-park-nuwara-eliya', minutes: '35–50', note: {
      en: 'Use the public ticket entrance. Follow the garden paths past the main flower beds and lawns, then return to a public exit for the walk to Grand Hotel Road.',
      si: 'පොදු ප්‍රවේශ පත්‍ර පිවිසුම භාවිත කරන්න. ප්‍රධාන මල් පාත්ති සහ තණබිම් පසුකර උද්‍යාන මාවත්වල ඇවිදින්න. ග්‍රෑන්ඩ් හෝටල් පාරට යාමට පොදු පිටවීමකින් පිටවන්න.',
    } },
    { slug: 'grand-hotel-nuwara-eliya', minutes: '20–30', note: {
      en: 'Allow this time for the exterior and garden approach. Look up at the timber detailing and projecting gables. If you book tea at the Grand Veranda, add about an hour as a planning allowance.',
      si: 'පිටත සහ උද්‍යාන පිවිසුම බැලීමට මෙම කාලය තබන්න. දැව සැරසිලි සහ ඉදිරියට නෙරා ඇති වහල කොටස් බලන්න. ග්‍රෑන්ඩ් වෙරන්ඩාවේ තේ සංග්‍රහයක් වෙන් කළොත් සැලසුමට තවත් පැයක් පමණ එක් කරන්න.',
    } },
    { slug: 'holy-trinity-church', minutes: '20–30', optional: true, note: {
      en: 'Continue to the gate on Church Road. Look for the pointed arches and steep roof from the permitted approach. If there is a service or the gate is closed, finish the walk at the hotel instead.',
      si: 'පල්ලිය පාරේ ගේට්ටුව වෙත යන්න. අවසර ඇති පිවිසුමෙන් තුඩු සහිත ආරුක්කු සහ බෑවුම් වහල බලන්න. දේව මෙහෙයක් පවතී නම් හෝ ගේට්ටුව වසා තිබේ නම් හෝටලයෙන් පාගමන අවසන් කරන්න.',
    } },
  ],
  sources: [
    { href: 'https://tourism.cp.gov.lk/en/victoria-park', label: { en: 'Central Province Tourism Department: Victoria Park', si: 'මධ්‍යම පළාත් සංචාරක දෙපාර්තමේන්තුව: වික්ටෝරියා උද්‍යානය' } },
    { href: 'https://www.thegrandhotelnuwaraeliya.com/dining/tea-lounge/', label: { en: 'Grand Hotel: Grand Veranda', si: 'ග්‍රෑන්ඩ් හෝටලය: ග්‍රෑන්ඩ් වෙරන්ඩාව' } },
    { href: 'https://dioceseofcolombo.com/churches/holy-trinity-church-nuwara-eliya/', label: { en: 'Diocese of Colombo: Holy Trinity Church', si: 'කොළඹ දියෝකීසිය: ශුද්ධ ත්‍රිත්ව දේවස්ථානය' } },
  ],
};

export const rambodaDrive: Route = {
  slug: 'ramboda-labookellie-half-day-drive',
  title: { en: 'Ramboda Falls and Labookellie tea: half-day drive', si: 'රම්බොඩ ඇල්ල සහ ලබුකැලේ තේ: අර්ධ දින රථ ගමන' },
  summary: {
    en: 'Allow 3–4 hours from Gregory Park and back. Follow the A5 toward Kandy, stop for tea at Labookellie, then see Ramboda Falls from an established viewpoint.',
    si: 'ග්‍රෙගරි උද්‍යානයෙන් පිටත්ව එතැනටම ආපසු යාමට පැය 3–4ක් තබන්න. මහනුවර දෙසට ඒ5 මාර්ගය ඔස්සේ ලබුකැලේ තේ මධ්‍යස්ථානයට ගොස්, ඉන් පසු නියමිත නැරඹුම් ස්ථානයකින් රම්බොඩ ඇල්ල බලන්න.',
  },
  start: {
    en: 'Meet your driver at the Gregory Park gate you used. Drive through Nuwara Eliya onto the A5 toward Kandy. Ask for the signed Damro visitor entrance at Labookellie, then continue toward Ramboda Pass. After the waterfall, return to Gregory Park on the A5. Agree on the precise waterfall stopping point and return pickup before setting out.',
    si: 'ඔබ භාවිත කළ ග්‍රෙගරි උද්‍යානයේ ගේට්ටුව අසල රියැදුරු හමුවන්න. නුවරඑළිය හරහා මහනුවර දෙසට ඒ5 මාර්ගයට පිවිසෙන්න. ලබුකැලේ ඩැම්රෝ අමුත්තන්ගේ පිවිසුම් පුවරුව ඇති තැන නවතා, ඉන් පසු රම්බොඩ කපොල්ල දෙසට යන්න. ඇල්ලෙන් පසු ඒ5 මාර්ගයෙන් ග්‍රෙගරි උද්‍යානයට ආපසු එන්න. පිටත් වීමට පෙර ඇල්ල අසල නිශ්චිත නැවතුම සහ ආපසු රථයට නැඟිය යුතු තැන තීරණය කරන්න.',
  },
  short: {
    en: 'Skip the optional Hanuman temple first. Keep Labookellie to a 20–30 minute tea stop and Ramboda to a 15–20 minute viewpoint stop. Leave out the factory tour and the upper-falls climb. If rain or road works prevent a safe stop at the falls, make Labookellie your turnaround.',
    si: 'මුලින් විකල්ප හනුමාන් කෝවිල් නැවතුම අත්හරින්න. ලබුකැලේ තේ විවේකයට මිනිත්තු 20–30ක් සහ රම්බොඩ නැරඹුමට මිනිත්තු 15–20ක් තබන්න. කර්මාන්තශාලා සංචාරය සහ ඉහළ ඇල්ලට නැගීම අත්හරින්න. වැස්ස හෝ මාර්ග වැඩ නිසා ඇල්ල අසල ආරක්ෂිතව නවත්වන්න බැරි නම් ලබුකැලෙන් ආපසු හැරෙන්න.',
  },
  access: {
    en: 'The total is a planning estimate for daylight driving, the two main stops and a buffer. Use the map for current drive times and ask your driver about road conditions after heavy rain. Keep parking and pickups off the A5 traffic lane. Confirm tea service or factory tour arrangements before leaving town.',
    si: 'මුළු කාලය දිවා රථ ගමන, ප්‍රධාන නැවතුම් දෙක සහ අමතර කාලය සඳහා සැලසුම් ඇස්තමේන්තුවකි. එදින රථ ගමන් කාලය සිතියමෙන් බලන්න. තද වැස්සෙන් පසු මාර්ග තත්ත්වය රියැදුරුගෙන් විමසන්න. රථය නැවැත්වීම සහ මගීන් ගැනීම ඒ5 ධාවන මංතීරුවෙන් පිටත සිදු කරන්න. නගරයෙන් පිටත් වීමට පෙර තේ සේවාව හෝ කර්මාන්තශාලා සංචාරය ගැන විමසන්න.',
  },
  origin: 'Gregory Park, Nuwara Eliya, Sri Lanka',
  destination: 'Gregory Park, Nuwara Eliya, Sri Lanka',
  waypoints: ['Damro Labookellie Tea Centre, Sri Lanka', 'Ramboda Falls, Ramboda Pass, Sri Lanka'],
  mode: 'driving',
  stops: [
    { slug: 'labookellie-tea-centre', minutes: '35–50', note: {
      en: 'Start at the signed Damro visitor entrance for a tea break and estate views. Ask at the desk about tour availability. If the visit centres on a factory tour, allow extra time and skip the temple.',
      si: 'තේ විවේකය සහ වතු දර්ශන සඳහා පුවරුව ඇති ඩැම්රෝ අමුත්තන්ගේ පිවිසුමෙන් පටන් ගන්න. සංචාර තිබේදැයි කවුළුවෙන් විමසන්න. කර්මාන්තශාලා සංචාරය ප්‍රධාන අරමුණ නම් අමතර කාලයක් තබා කෝවිල අත්හරින්න.',
    } },
    { slug: 'ramboda-falls', minutes: '25–40', note: {
      en: 'Use an established viewpoint reached from a safe pull-off. The pass has several waterfall views. Ask for the Ramboda Falls viewpoint before getting out and budget this stop for viewing and photos. If you choose the separate upper-falls walk, check trail access and allow more time.',
      si: 'ආරක්ෂිත රථ නැවතුමකින් ළඟා විය හැකි නියමිත නැරඹුම් තැනක් භාවිත කරන්න. කපොල්ලේ ඇලි නැරඹිය හැකි තැන් කිහිපයක් තිබේ. රථයෙන් බැසීමට පෙර රම්බොඩ ඇල්ලේ නැරඹුම් තැන විමසා ඡායාරූප සඳහා කාලය තබන්න. ඉහළ ඇල්ලට වෙනම පාගමන තෝරාගන්නේ නම් මාවතට ප්‍රවේශය විමසා වැඩි කාලයක් වෙන් කරන්න.',
    } },
    { slug: 'sri-bhakta-hanuman-temple', minutes: '25–35', optional: true, note: {
      en: 'Add the hillside temple only if the road, visiting hours and your return time allow it. Use the marked temple turnoff and ask at the entrance where visitors may go during worship.',
      si: 'මාර්ග තත්ත්වය, අමුත්තන්ගේ වේලාව සහ ආපසු ගමනට ඇති කාලය ඉඩ දෙන්නේ නම් පමණක් කඳු බෑවුමේ කෝවිල එක් කරන්න. කෝවිලට හැරෙන පුවරුව සහිත මාර්ගය භාවිත කර වන්දනාව අතරතුර අමුත්තන්ට යා හැකි තැන් පිවිසුමෙන් විමසන්න.',
    } },
  ],
  sources: [
    { href: 'https://www.nuwaraeliyadist.lk/en/places', label: { en: 'Nuwara Eliya District Secretariat: nearby attractions', si: 'නුවරඑළිය දිස්ත්‍රික් ලේකම් කාර්යාලය: අවට සංචාරක ස්ථාන' } },
    { href: 'https://tourism.cp.gov.lk/en/tour-itinerary/glimpse-ceylon-tea', label: { en: 'Central Province Tourism Department: Ramboda Falls', si: 'මධ්‍යම පළාත් සංචාරක දෙපාර්තමේන්තුව: රම්බොඩ ඇල්ල' } },
  ],
};

export const nearbyRoutes = [townWalk, rambodaDrive];
export const routePath = (route: Route) => '/nearby/routes/' + route.slug + '/';

export function routeDirections(route: Route) {
  return 'https://www.google.com/maps/dir/?' + new URLSearchParams({
    api: '1', origin: route.origin, destination: route.destination,
    waypoints: route.waypoints.join('|'), travelmode: route.mode,
  }).toString();
}
