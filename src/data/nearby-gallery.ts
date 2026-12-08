interface Photo {
  file: string;
  width: number;
  height: number;
  en: string;
  si: string;
  author: string;
  source: string;
}

export const extraPhotos: Record<string, Photo[]> = {
  'holy-trinity-church': [{
    file: 'holy-trinity-church-exterior.webp',
    width: 960,
    height: 720,
    en: 'Holy Trinity Church nave and stained-glass windows',
    si: 'ශුද්ධ ත්‍රිත්ව දේවස්ථානයේ ඇතුළත සහ වර්ණ වීදුරු ජනේල',
    author: 'Dan arndt',
    source: 'https://commons.wikimedia.org/wiki/File:All_Saints_Church,_Nuwara_Eliya_(1).jpg',
  }],
  'ramboda-falls': [{
    file: 'ramboda-lower-falls.webp',
    width: 675,
    height: 900,
    en: 'Lower Ramboda Falls in the stream gorge',
    si: 'ඇළ ගිරි දුර්ගයේ පහළ රම්බොඩ ඇල්ල',
    author: 'A.Savin',
    source: 'https://commons.wikimedia.org/wiki/File:SL_NuwaraEDistrict_asv2020-01_img08_Lower_Ramboda_Falls.jpg',
  }],
  'nanu-oya-railway-station': [{
    file: 'nanu-oya-platform.webp',
    width: 960,
    height: 640,
    en: 'Passengers under the canopy at Nanu Oya station',
    si: 'නානුඔය දුම්රිය ස්ථානයේ වහලය යට සිටින මගීන්',
    author: 'Dan arndt',
    source: 'https://commons.wikimedia.org/wiki/File:Nanu_Oya_(Railway_platform).jpg',
  }],
};
