export interface WeddingEvent {
  id: string;
  titleHindi: string;
  titleEnglish: string;
  dateHindi: string;
  dateEnglish: string;
  time: string;
  location: string;
  mapUrl?: string;
  description: string;
  iconType: 'kalash' | 'ganesh' | 'dhol' | 'procession' | 'feast';
}

export interface FamilyMemberGroup {
  category: string;
  members: { nameHindi: string; relationHindi?: string }[];
}

export const WEDDING_DETAILS = {
  projectName: "DevDeep Wedding",
  groom: {
    nameEnglish: "Dewanshu",
    nameHindi: "देवांशु",
    sonOf: "श्रीमती पवन एवं श्री कमलकिशोर बुढल"
  },
  bride: {
    nameEnglish: "Deepika",
    nameHindi: "दीपिका",
    daughterOf: "श्रीमती चम्पा पिंकी एवं श्री गिरधरगोपालजी बरड़वा"
  },
  date: "25 January 2027",
  dateHindi: "25 जनवरी 2027",
  dayHindi: "सोमवार",
  dayEnglish: "Monday",
  location: "Jodhpur, Rajasthan, India",
  locationHindi: "जोधपुर, राजस्थान",
  contacts: [
    { name: "Devanshu Sayal", phone: "9887553315" },
    { name: "Family Contact", phone: "9829038315" }
  ]
};

export const WEDDING_EVENTS: WeddingEvent[] = [
  {
    id: "ghritpan",
    titleHindi: "घृतपान",
    titleEnglish: "Ghritpan Ceremony",
    dateHindi: "शुक्रवार, 22 जनवरी 2027",
    dateEnglish: "Friday, 22 January 2027",
    time: "सायं 4:00 बजे",
    location: "निवास स्थान पर",
    mapUrl: "https://maps.app.goo.gl/KckBidkGBjjDQ1378",
    description: "पारंपरिक घृतपान रस्म परिवार और सगे-सम्बन्धियों की उपस्थिति में सम्पन्न होगी।",
    iconType: "kalash"
  },
  {
    id: "vinayak",
    titleHindi: "विनायक",
    titleEnglish: "Vinayak Sthapana",
    dateHindi: "रविवार, 24 जनवरी 2027",
    dateEnglish: "Sunday, 24 January 2027",
    time: "सुबह 10:15 बजे",
    location: "करणी कोट, रामसागर चौराहा, भदवासिया रोड, जोधपुर",
    mapUrl: "https://maps.app.goo.gl/2HMr5RjiNJXeLwsDA",
    description: "प्रथम पूज्य भगवान श्री गणेश की स्थापना व पूजन.",
    iconType: "ganesh"
  },
  {
    id: "bannoli",
    titleHindi: "बन्नोली",
    titleEnglish: "Bannoli Celebration",
    dateHindi: "रविवार, 24 जनवरी 2027",
    dateEnglish: "Sunday, 24 January 2027",
    time: "सायं 7:30 बजे से",
    location: "करणी कोट, रामसागर चौराहा, भदवासिया रोड, जोधपुर",
    mapUrl: "https://maps.app.goo.gl/2HMr5RjiNJXeLwsDA",
    description: "पारंपरिक संगीत, उल्लास और बन्नोली भोज का आनंद।",
    iconType: "dhol"
  },
  {
    id: "baraat",
    titleHindi: "बारात प्रस्थान",
    titleEnglish: "Baraat Prasthan",
    dateHindi: "सोमवार, 25 जनवरी 2027",
    dateEnglish: "Monday, 25 January 2027",
    time: "सायं 5:30 बजे",
    location: "गोविन्दम गार्डन, भदवासिया रोड",
    mapUrl: "https://maps.app.goo.gl/bUvu7FmgZFnGZ49c9",
    description: "बारात श्रीमान गिरधरगोपालजी बरडवा के यहाँ 'गोविन्दम गार्डन' भदवासिया रोड, जोधपुर जायेगी।",
    iconType: "procession"
  },
  {
    id: "reception",
    titleHindi: "आशीर्वाद समारोह एवं प्रतिभोज",
    titleEnglish: "Reception & Blessings",
    dateHindi: "मंगलवार, 26 जनवरी 2027",
    dateEnglish: "Tuesday, 26 January 2027",
    time: "सायं 7:00 बजे से",
    location: "करणी कोट, रामसागर चौराहा, भदवासिया रोड, जोधपुर",
    mapUrl: "https://maps.app.goo.gl/2HMr5RjiNJXeLwsDA",
    description: "भव्य आशीर्वाद समारोह, प्रीतिभोज एवं नवदम्पति को शुभकामनाएँ।",
    iconType: "feast"
  }
];

export const FAMILY_DETAILS = {
  kulShringar: [
    { nameHindi: "श्यामा — संतोषजी कुलरिया" },
    { nameHindi: "रेखा — नरेन्द्रजी सायल" },
    { nameHindi: "नीलम — मदनगोपालजी छिड़िया" },
    { nameHindi: "सीमा — हरीशजी अटवासिया" },
    { nameHindi: "मंजु — मुकेशराजजी सिंघण" },
    { nameHindi: "सोनिका — जयजी आसलिया" }
  ],
  nanihalShiromani: [
    { nameHindi: "श्रीमती सुरज — श्रद्धेय श्री रूपचन्दजी" },
    { nameHindi: "मीनाक्षी — नरेशजी" },
    { nameHindi: "वन्दना — दुर्गेशजी" },
    { nameHindi: "अमृतलालजी, ओमप्रकाशजी" },
    { nameHindi: "जाह्नवी, मिहिका, प्रथमेश, कियान" },
    { nameHindi: "एवं समस्त उमराणिया परिवार।" }
  ]
};

export const VENUE_DETAILS = {
  receptionVenue: "करणी कोट",
  receptionAddress: "रामसागर चौराहा, भदवासिया रोड, जोधपुर, राजस्थान",
  baraatVenue: "गोविन्दम गार्डन",
  baraatAddress: "भदवासिया रोड, जोधपुर (श्रीमान गिरधरगोपालजी बरडवा के यहाँ)",
  googleMapsUrl: "https://maps.app.goo.gl/XUHz34UU4diWtK738"
};
