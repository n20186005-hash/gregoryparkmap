type Bilingual = { en: string; si: string };
type Practical = { hours?: Bilingual; fees?: Bilingual; source?: string };

export const practical: Record<string, Practical> = {
  'hakgala-botanic-gardens': {
    hours: { en: 'Daily 7:30 am–6 pm. The main-gate ticket counter closes at 5 pm.', si: 'දිනපතා පෙ.ව. 7.30–ප.ව. 6.00. ප්‍රධාන ගේට්ටුවේ ප්‍රවේශ පත්‍ර කවුළුව ප.ව. 5.00ට වසයි.' },
    fees: { en: 'Published overseas rates are LKR 3,540 for adults over 12, LKR 2,360 for students with proof and LKR 1,770 for children aged 5–12. Use the department’s fee list for your category.', si: 'ප්‍රකාශිත විදේශීය ගාස්තු වයස 12ට වැඩි අයට රු. 3,540ක්ද, හැඳුනුම් සාක්ෂි සහිත සිසුන්ට රු. 2,360ක්ද, වයස 5–12 දරුවන්ට රු. 1,770ක්ද වේ. ඔබේ කාණ්ඩයට අදාළ ගාස්තුව දෙපාර්තමේන්තු ලැයිස්තුවෙන් බලන්න.' },
    source: 'https://botanicgardens.gov.lk/service/botanic-gardens-hakgala/',
  },
  'new-zealand-farm-pattipola': {
    hours: { en: 'The Pattipola farm lists daily visitor hours of 8 am–6 pm. Ask for the day’s milking-parlour session when you arrive.', si: 'පට්ටිපොළ ගොවිපළ දිනපතා පෙ.ව. 8 සිට ප.ව. 6 දක්වා අමුත්තන් පිළිගනී. එදින කිරි දොවන මධ්‍යස්ථානයේ නැරඹුම් වාරය පැමිණි විට විමසන්න.' },
    fees: { en: 'The operator lists local admission of LKR 400 for adults and LKR 200 for children, and overseas admission of LKR 1,500 for adults and LKR 1,000 for children. The farm also publishes a school rate.', si: 'ගොවිපළ දේශීය වැඩිහිටියන්ට රු. 400ක් සහ දරුවන්ට රු. 200ක් දක්වයි. විදේශීය වැඩිහිටියන්ට රු. 1,500ක් සහ දරුවන්ට රු. 1,000කි. පාසල් කණ්ඩායම් සඳහා වෙනම ගාස්තුවක් ඇත.' },
    source: 'https://lmfgroup.lk/subsidiaries/',
  },
  'pedro-tea-estate': {
    hours: { en: 'The local tourism directory lists visits in the morning until 12:30 pm and again after 2 pm. Ask the estate for the day’s last guided entry.', si: 'දේශීය සංචාරක ලැයිස්තුවේ උදෑසන සිට දහවල් 12.30 දක්වාත් ප.ව. 2.00ට පසුවත් සංචාර සඳහන් වේ. එදින අවසන් මඟපෙන්වූ සංචාරයට ඇතුළු විය හැකි වේලාව වත්තෙන් අසන්න.' },
    source: 'https://nuwaraeliyainfo.com/index.php/things-to-do/pedro-tea-estate',
  },
  'grand-hotel-nuwara-eliya': {
    fees: { en: 'Grand Veranda high tea is a separately priced hotel service. Use the hotel menu or reservations desk for the package you want.', si: 'ග්‍රෑන්ඩ් වෙරන්ඩා තේ සංග්‍රහය වෙනම මිලක් ඇති හෝටල් සේවාවකි. අවශ්‍ය පැකේජය සඳහා මෙනුව හෝ වෙන්කිරීමේ කවුළුව භාවිත කරන්න.' },
    source: 'https://www.thegrandhotelnuwaraeliya.com/dining/tea-lounge/',
  },
  'nuwara-eliya-golf-club': {
    hours: { en: 'Arrange a tee time with the club office or pro shop before arriving, then use the reception check-in.', si: 'පැමිණීමට පෙර සමාජ කාර්යාලයෙන් හෝ ගොල්ෆ් උපකරණ අලෙවිසලෙන් ආරම්භක වේලාවක් වෙන්කර පිළිගැනීමේ කවුළුවට යන්න.' },
    fees: { en: 'Use the club’s visitor golf information for green fees. Ask for caddie and equipment charges as separate items.', si: 'පිටිය භාවිත ගාස්තුව සඳහා සමාජයේ අමුත්තන්ගේ ගොල්ෆ් තොරතුරු බලන්න. සහායකයා සහ උපකරණ සඳහා ගාස්තු වෙන වෙනම අසන්න.' },
    source: 'https://www.nuwaraeliyagolfclub.com/visitor-golf',
  },
  'moon-plains': {
    fees: { en: 'Use the Sandathenna reception desk for admission and the authorized transfer. Ask whether the vehicle price is per group before paying.', si: 'ප්‍රවේශ පත්‍රය සහ අවසර ලත් රථය සඳහා සඳතැන්න පිළිගැනීමේ කවුළුව භාවිත කරන්න. ගෙවීමට පෙර රථ ගාස්තුව කණ්ඩායමකටදැයි අසන්න.' },
    source: 'https://tourismmin.gov.lk/web/en/news-ministry/306-2022-02-18-04-45-28',
  },
  'ramboda-falls': {
    fees: { en: 'Plan the roadside view as its own stop. Check the upper-path gate for trail charges and ask the hotel separately before using its lower-falls access.', si: 'පාර අසල දර්ශනය වෙනම නැවතුමක් ලෙස සැලසුම් කරන්න. ඉහළ පාමඟේ ගාස්තු ගේට්ටුවෙන් බලන්න. පහළ ඇල්ලට හෝටලය හරහා යාමට පෙර එහිදී වෙනම විමසන්න.' },
  },
  'victoria-park-nuwara-eliya': {
    hours: { en: 'Plan a daylight garden visit. For same-day opening and last admission call the Municipal Council on +94 52 222 2275.', si: 'දිවා කාලයේ උද්‍යානයට යන්න. එදින විවෘත වේලාව සහ අවසන් ප්‍රවේශය සඳහා මහ නගර සභාව +94 52 222 2275 අමතන්න.' },
    source: 'https://www.cp.gov.lk/web/institutions/?id=43&lang=en',
  },
};

export const practicalFaq: Record<string, { q: Bilingual; a: Bilingual }[]> = {
  station: [
    { q: { en: 'How do I avoid missing my onward ride?', si: 'ඊළඟ ගමන මඟ නොහැරීමට කුමක් කරන්නද?' }, a: { en: 'Give the driver your train number and arrange pickup at the station forecourt. Keep the return train time written down if you are doing a round trip.', si: 'දුම්රිය අංකය රියැදුරුට දී ඉදිරි මිදුලේදී රථය ගැනීමට සූදානම් වන්න. දෙපැත්තටම යන්නේ නම් ආපසු දුම්රිය වේලාව ලියා තබන්න.' } },
    { q: { en: 'What name should I use when buying a train ticket?', si: 'දුම්රිය ප්‍රවේශ පත්‍රය ගන්නා විට කුමන නම භාවිත කරන්නද?' }, a: { en: 'Use the railway station’s name. Check that the chosen train lists it as a stop and that its arrival fits your pickup.', si: 'දුම්රිය ස්ථානයේ නම භාවිත කරන්න. තෝරාගත් දුම්රිය එහි නවත්වන බවත් පැමිණීම රථ වේලාවට ගැළපෙන බවත් බලන්න.' } },
  ],
  waterfall: [
    { q: { en: 'What footwear should I bring?', si: 'කුමන පාවහන් රැගෙන යන්නද?' }, a: { en: 'Wear shoes with grip on uneven steps and damp rocks. Turn back at the established lookout when the walking surface becomes slippery.', si: 'අසම පියගැට හා තෙත් ගල් මත ග්‍රහණය ඇති පාවහන් පළඳින්න. මාවත ලිස්සන විට නියමිත නැරඹුම් තැනෙන් ආපසු හැරෙන්න.' } },
    { q: { en: 'Where should my driver pick me up?', si: 'රියැදුරු මාව ගන්නේ කොතැනින්ද?' }, a: { en: 'Agree on a pull-off or parking area before walking. Send the name of that stopping point rather than the pin for the waterfall itself.', si: 'පාගමනට පෙර රථ නැවතුමක් තීරණය කරන්න. ඇල්ලේ සිතියම් ලකුණ වෙනුවට එම නැවතුමේ නම රියැදුරුට යවන්න.' } },
  ],
  worship: [
    { q: { en: 'What should I wear for the visit?', si: 'නැරඹීමට කුමන ඇඳුම් සුදුසුද?' }, a: { en: 'Cover your shoulders and knees. Follow the posted footwear instructions at the entrance and carry socks if you prefer to keep your feet covered.', si: 'උරහිස් හා දණහිස් ආවරණය කරන්න. පිවිසුමේ පාවහන් උපදෙස් පිළිපදින්න. පාද වැසීමට අවශ්‍ය නම් මේස් රැගෙන යන්න.' } },
    { q: { en: 'Can I take photographs inside?', si: 'ඇතුළත ඡායාරූප ගන්න පුළුවන්ද?' }, a: { en: 'Ask an attendant before photographing the interior. Keep worshippers and active ceremonies out of the frame unless invited.', si: 'ඇතුළත ඡායාරූප ගැනීමට පෙර භාරකරුවකුගෙන් විමසන්න. ආරාධනා ලැබුණොත් පමණක් වන්දනාකරුවන් සහ පැවැත්වෙන පූජා රාමුවට ගන්න.' } },
  ],
  highland: [
    { q: { en: 'What should I pack for wind and mist?', si: 'සුළඟ සහ මීදුම සඳහා රැගෙන යන්නේ කුමක්ද?' }, a: { en: 'Carry a light windproof layer, water and shoes with grip. Keep your return route and pickup point available offline.', si: 'සැහැල්ලු සුළං ආවරණයක්, ජලය සහ ග්‍රහණය ඇති පාවහන් රැගෙන යන්න. ආපසු මාර්ගය හා රථ නැවතුම අන්තර්ජාලය නැතිව බලන්නට සුරකින්න.' } },
    { q: { en: 'Should I wait for a better view or move on?', si: 'දර්ශනය පැහැදිලි වන තුරු සිටින්නද ඉදිරියට යන්නද?' }, a: { en: 'Wait only at an established stopping point, away from edges. If visibility stays poor, return to the road and spend the remaining time at a lower stop.', si: 'මායිම්වලින් ඈත් නියමිත නැවතුමක පමණක් රැඳෙන්න. දෘශ්‍යතාව අඩුව පවතී නම් පාරට ආපසු ගොස් පහළ නැවතුමකට ඉතිරි කාලය යොදන්න.' } },
  ],
  venue: [
    { q: { en: 'What do I ask when booking?', si: 'වෙන්කරන විට කුමක් අසන්නද?' }, a: { en: 'Give your arrival time and group size. Ask whether you are booking entry, a meal, a tour or another specific service and where to check in.', si: 'පැමිණෙන වේලාව හා කණ්ඩායමේ ගණන දන්වන්න. ප්‍රවේශය, ආහාරය, සංචාරය හෝ වෙනත් සේවාවක්ද වෙන් කරන්නේ සහ කවුළුව කොතැනදැයි අසන්න.' } },
    { q: { en: 'What fits a short visit?', si: 'කෙටි නැරඹීමකට ගැළපෙන්නේ කුමක්ද?' }, a: { en: 'Start with the visitor area and the main view. Move the seated service or longer guided visit to a separate booking if your departure time is fixed.', si: 'අමුත්තන්ගේ ප්‍රදේශය හා ප්‍රධාන දර්ශනයෙන් පටන් ගන්න. පිටත්වීමේ වේලාව ස්ථිර නම් ආහාරය හෝ දිගු මඟපෙන්වූ සංචාරය වෙනම වෙන්කරගන්න.' } },
  ],
};

const legacyAccess: Record<string, { hours: Bilingual; fees: Bilingual }> = {
  'galways-land-national-park': {
    hours: { en: 'Start at the Upper Lake Road ticket office during daylight. Leave time for a full return to the gate before its posted closing time.', si: 'දිවා කාලයේ ඉහළ වැව පාරේ ප්‍රවේශ කවුළුවෙන් පටන් ගන්න. පුවරුවේ වසා දැමීමේ වේලාවට පෙර ගේට්ටුවට ආපසු එන්නට කාලය තබන්න.' },
    fees: { en: 'Get the national park day permit at the entrance. Use the Department of Wildlife Conservation fee schedule for your visitor category.', si: 'ජාතික වනෝද්‍යානයේ දින බලපත්‍රය පිවිසුමෙන් ගන්න. ඔබේ අමුත්තන්ගේ කාණ්ඩයට අදාළ වනජීවී සංරක්ෂණ දෙපාර්තමේන්තු ගාස්තු බලන්න.' },
  },
  'horton-plains-national-park': {
    hours: { en: 'Aim for the Pattipola gate early in the morning to walk before cloud builds over World’s End. Use the gate notice for the final entry time.', si: 'ලෝකාන්තයට වලාකුළු එකතු වීමට පෙර ඇවිදීමට උදෑසනම පට්ටිපොළ ගේට්ටුවට යන්න. අවසන් ප්‍රවේශ වේලාව ගේට්ටුවේ පුවරුවෙන් බලන්න.' },
    fees: { en: 'Buy a national park permit before starting the circuit. Ask the gate to itemize visitor admission and vehicle charges for your group.', si: 'වට මාවතට පෙර ජාතික වනෝද්‍යාන බලපත්‍රය ගන්න. කණ්ඩායමේ ප්‍රවේශ හා රථ ගාස්තු වෙන වෙනම ගේට්ටුවෙන් අසන්න.' },
  },
  'victoria-park-nuwara-eliya': {
    hours: { en: 'Visit the garden in daylight and leave time for the posted last admission.', si: 'දිවා කාලයේ උද්‍යානයට යන්න. පුවරුවේ දක්වා ඇති අවසන් ප්‍රවේශයට පෙර කාලය තබන්න.' },
    fees: { en: 'Buy the garden ticket at the park gate. Ask for the rate for your visitor category before paying.', si: 'උද්‍යාන ප්‍රවේශ පත්‍රය ගේට්ටුවෙන් ගන්න. ගෙවීමට පෙර ඔබේ කාණ්ඩයේ ගාස්තුව අසන්න.' },
  },
  'nuwara-eliya-post-office': {
    hours: { en: 'See the façade from the public pavement in daylight. Plan postal business around the operating hours of the serving counter.', si: 'දිවා කාලයේ පොදු පදික මාවතෙන් ඉදිරිපස බලන්න. තැපැල් සේවාවක් සඳහා සේවය සපයන කවුළුවේ වේලාව අනුව යන්න.' },
    fees: { en: 'The pavement stop is free. Postal services such as stamps or parcel dispatch have their own tariffs.', si: 'පදික මාවතෙන් නැරඹීම නොමිලේය. මුද්දර හා පාර්සල් යැවීම වැනි තැපැල් සේවාවලට වෙනම ගාස්තු ඇත.' },
  },
  'seetha-amman-kovil': {
    hours: { en: 'Plan the stop in daylight and follow the temple gate’s visiting arrangements around worship.', si: 'දිවා කාලයේ නැවතුම සැලසුම් කර වන්දනා වේලාවල කෝවිල් ගේට්ටුවේ අමුත්තන්ගේ පිළිවෙත් අනුගමනය කරන්න.' },
    fees: { en: 'Use the visitor entrance for any admission or donation arrangements. Ask temple staff separately about offerings or a ceremony.', si: 'ප්‍රවේශ හෝ පරිත්‍යාග පිළිවෙත් සඳහා අමුත්තන්ගේ පිවිසුම භාවිත කරන්න. පූජා ද්‍රව්‍ය හෝ විශේෂ පූජාවක් ගැන කෝවිල් කාර්ය මණ්ඩලයෙන් වෙනම අසන්න.' },
  },
  'pedro-tea-estate': {
    hours: { en: 'Use the visitor desk’s scheduled factory tour, or make a shorter visit to the tea boutique.', si: 'අමුත්තන්ගේ කවුළුවේ කර්මාන්තශාලා වාරයක් තෝරන්න. නැතහොත් තේ අලෙවිසලට කෙටි නැවතුමක් කරන්න.' },
    fees: { en: 'Ask at the visitor entrance for the factory tour price. Budget separately for tea bought at the boutique.', si: 'කර්මාන්තශාලා සංචාරයේ මිල අමුත්තන්ගේ පිවිසුමෙන් අසන්න. අලෙවිසලෙන් තේ ගැනීමට වෙනම මුදලක් තබන්න.' },
  },
};

export function legacyPractical(slug: string) {
  const fallback = legacyAccess[slug];
  const published = practical[slug];
  const hours = published?.hours ?? fallback?.hours;
  const fees = published?.fees ?? fallback?.fees;
  if (!hours || !fees) throw new Error('Missing opening or admission facts for ' + slug);
  return { hours, fees, source: published?.source };
}
