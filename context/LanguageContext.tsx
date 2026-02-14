import React, { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'de' | 'en';

interface Translations {
  nav: {
    home: string;
    gallery: string;
    menu: string;
    values: string;
    reviews: string;
    contact: string;
    order: string;
  };
  ticker: {
    original: string;
    meat: string;
    standard: string;
    craft: string;
  };
  hero: {
    badge: string;
    card1_title: string;
    card1_desc: string;
    card2_title: string;
    card2_desc: string;
    mobile_open: string;
    meat_label: string;
    bread_label: string;
    bread_desc: string;
  };
  gallery: {
    title: string;
    desc: string;
    labels: string[];
  };
  menu: {
    headline_main: string;
    headline_sub: string;
    sticker: string;
    subline: string;
    board_title: string;
    cta: string;
    categories: {
      beef: string;
      chicken: string;
      burger: string;
      snacks: string;
    };
    items: {
      beef: { name: string; price: string; desc: string }[];
      chicken: { name: string; price: string; desc: string }[];
      burger: { name: string; price: string; desc: string }[];
      snacks: { name: string; price: string; desc: string }[];
    };
    vat: string;
  };
  values: {
    items: {
      title: string;
      subtitle: string;
      desc: string;
    }[];
    sticker: string;
  };
  reviews: {
    label_top: string;
    headline: string;
    google: string;
    best: string;
    list: {
      title: string;
      quote: string;
    }[];
  };
  footer: {
    desc: string;
    location: string;
    route: string;
    hours_label: string;
    kitchen: string;
    impressum: string;
    privacy: string;
  };
  legal: {
    modal_title_impressum: string;
    modal_title_privacy: string;
    imprint_content: {
      name_label: string;
      name_value: string;
      address_label: string;
      address_value_1: string;
      address_value_2: string;
      contact_label: string;
      phone_label: string;
      phone_value: string;
      email_label: string;
      email_value: string;
      vat_label: string;
      vat_value: string;
      disclaimer: string;
    };
    privacy_content: {
      intro: string;
      data_collection: string;
      analytics: string;
      contact: string;
    };
    cookie_banner: {
      text: string;
      accept: string;
      decline: string;
    }
  };
}

const translations: Record<Language, Translations> = {
  de: {
    nav: {
      home: 'Start',
      gallery: 'Spieß',
      menu: 'Karte',
      values: 'Craft',
      reviews: 'Fans',
      contact: 'Location',
      order: 'Route'
    },
    legal: {
      modal_title_impressum: 'Impressum',
      modal_title_privacy: 'Datenschutz',
      imprint_content: {
        name_label: 'Angaben gemäß § 5 TMG',
        name_value: 'Emin Bayram',
        address_label: 'Anschrift',
        address_value_1: 'Rudi-Dutschke-Straße 20',
        address_value_2: '10969 Berlin',
        contact_label: 'Kontakt',
        phone_label: 'Telefon',
        phone_value: '0163 8034967',
        email_label: 'E-Mail',
        email_value: 'info@meat-kebab.de',
        vat_label: 'Umsatzsteuer-Identifikationsnummer',
        vat_value: 'DE458086934',
        disclaimer: 'Wir sind nicht bereit oder verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.'
      },
      privacy_content: {
        intro: 'Der Schutz Ihrer persönlichen Daten ist uns ein wichtiges Anliegen. Nachfolgend informieren wir Sie über die Erhebung und Verwendung persönlicher Daten bei Nutzung unserer Webseite.',
        data_collection: 'Datenerfassung: Wir erfassen personenbezogene Daten nur, wenn Sie uns diese freiwillig mitteilen (z.B. per E-Mail).',
        analytics: 'Analyse-Tools: Diese Seite nutzt keine Tracking-Tools oder Cookies von Drittanbietern ohne Ihre Zustimmung.',
        contact: 'Bei Fragen zum Datenschutz wenden Sie sich bitte an uns.'
      },
      cookie_banner: {
        text: 'Wir nutzen Cookies, um dir das beste Erlebnis zu bieten. Cool?',
        accept: 'Alles klar!',
        decline: 'Nur notwendige'
      }
    },
    ticker: {
      original: 'DAS ORIGINAL VOM SPIESS.',
      meat: 'PREMIUM MEAT',
      standard: 'GOLD STANDARD',
      craft: 'ECHTES HANDWERK.'
    },
    hero: {
      badge: 'BERLINER DÖNER HABIBI',
      card1_title: '100% BEEF',
      card1_desc: 'Täglich frisch gesteckt. Kein Hack, nur Scheibenfleisch. Das ist der Berliner Standard.',
      card2_title: 'SAUCEN GAME',
      card2_desc: 'Hausgemachte Kräuter, Knoblauch und unsere legendäre Scharf-Sauce.',
      mobile_open: 'Jetzt geöffnet',
      meat_label: 'Fleisch',
      bread_label: 'Brot',
      bread_desc: 'Knusprig'
    },
    gallery: {
      title: 'KULTURGUT \n VOM SPIESS',
      desc: 'Wir servieren keinen Standard. Wir servieren Berliner Geschichte im Brot. Täglich frisch gesteckt, hausgemachte Saucen und ein Vibe, der knallt.',
      labels: ['100% SCHICHTFLEISCH', 'KNACKIG FRISCH', 'BERLIN ORIGINAL', 'BEILAGEN GOLD']
    },
    menu: {
      headline_main: 'MIT',
      headline_sub: 'ALLES?',
      sticker: 'OHNE SCHARF?',
      subline: 'Kräuter • Knoblauch • Scharf',
      board_title: 'Preistafel',
      cta: 'Zur ganzen Karte',
      categories: {
        beef: 'Beef',
        chicken: 'Chicken',
        burger: 'Burger',
        snacks: 'Snacks'
      },
      items: {
        beef: [
          { name: 'Döner Kebap', price: '9,00€', desc: 'Salat, Sauce' },
          { name: 'Dürüm Kebap', price: '10,00€', desc: 'Salat, Sauce' },
          { name: 'Döner Kebap Big', price: '10,00€', desc: 'Salat, Sauce' },
          { name: 'Döner Kebap', price: '9,50€', desc: 'mit Käse, Salat, Sauce' },
          { name: 'Meat Teller', price: '15,50€', desc: 'Salat, Sauce' },
          { name: 'Döner Teller', price: '16,50€', desc: 'Reis/Pommes, Salat, Sauce' },
          { name: 'Döner Box', price: '10,00€', desc: 'Pommes oder Salat' }
        ],
        chicken: [
          { name: 'Chicken Döner', price: '7,50€', desc: 'Gemüse, Käse, Salat, Sauce' },
          { name: 'Chicken Dürüm', price: '8,50€', desc: 'Gemüse, Käse, Salat, Sauce' },
          { name: 'Chicken Döner Big', price: '8,50€', desc: 'Gemüse, Käse, Salat, Sauce' },
          { name: 'Chicken Döner Teller', price: '14,50€', desc: 'Gemüse, Käse, Salat, Sauce' },
          { name: 'Chicken Döner Teller', price: '15,50€', desc: 'Reis/Pommes, Salat, Sauce' },
          { name: 'Chicken Döner Box', price: '8,50€', desc: 'Gemüse, Käse, Salat, Sauce' }
        ],
        burger: [
          { name: 'Hamburger', price: '7,50€', desc: '' },
          { name: 'Cheeseburger', price: '8,50€', desc: '' },
          { name: 'Vegan Burger', price: '7,50€', desc: '' },
          { name: 'Chicken Burger', price: '7,50€', desc: '' }
        ],
        snacks: [
          { name: 'Pommes Frites', price: '3,50€', desc: '' },
          { name: 'Pommes Frites Groß', price: '5,00€', desc: '' },
          { name: 'Currywurst', price: '3,50€', desc: '' },
          { name: 'Currywurst', price: '6,50€', desc: 'mit Pommes' },
          { name: 'Nuggets', price: '4,50€', desc: '6 Stück' },
          { name: 'Chicken Wings', price: '5,50€', desc: '6 Stück' },
          { name: 'Schnitzel Döner', price: '7,50€', desc: '' }
        ]
      },
      vat: 'Alle Preise in Euro inkl. MwSt.'
    },
    values: {
      items: [
        { title: '100% BEEF', subtitle: 'DER SPIESS', desc: 'KEIN HACK. KEIN BULLSHIT.' },
        { title: 'OFEN FRISCH', subtitle: 'DAS BROT', desc: 'AUSSEN KROSS. INNEN WOLKE.' },
        { title: 'UNSER BROT', subtitle: 'TEIG', desc: 'JEDEN TAG FRISCH & SELBSTGEMACHT.' },
        { title: 'DIE SAUCEN', subtitle: 'REZEPT', desc: 'ALLE HAUSGEMACHT. PUNKT.' }
      ],
      sticker: 'Certified Berlin Quality'
    },
    reviews: {
      label_top: 'Bewertung',
      headline: 'KUNDEN \n FEEDBACK.',
      google: '4.9 / 5.0 Google',
      best: 'Best Kebap 2025',
      list: [
        { title: 'Local Guide', quote: 'Endlich wieder richtiger Yaprak in Berlin. Kein Hack-Gemisch, 100% Scheibenfleisch. Stabil.' },
        { title: 'Nachtschwärmer', quote: 'Komme wegen der Knoblauch-Sauce, bleibe weil es der einzige Laden ist, der um 4 Uhr noch liefert wie am Mittag.' },
        { title: 'Stammgast', quote: 'Besser als der Hype-Laden zwei Straßen weiter. Das Brot ist selbstgebacken und das schmeckst du sofort.' }
      ]
    },
    footer: {
      desc: 'Das Original aus Berlin Kreuzberg. Handgesteckt. Holzkohle. Keine Kompromisse.',
      location: 'Location',
      route: 'Route berechnen →',
      hours_label: 'Open Late',
      kitchen: 'Küche bis Schluss',
      impressum: 'Impressum',
      privacy: 'Datenschutz'
    }
  },
  en: {
    nav: {
      home: 'Start',
      gallery: 'Spit',
      menu: 'Menu',
      values: 'Craft',
      reviews: 'Fans',
      contact: 'Location',
      order: 'Route'
    },
    ticker: {
      original: 'THE ORIGINAL FROM THE SPIT.',
      meat: 'PREMIUM MEAT',
      standard: 'GOLD STANDARD',
      craft: 'REAL CRAFTSMANSHIP.'
    },
    hero: {
      badge: 'BERLIN KEBAP HABIBI',
      card1_title: '100% BEEF',
      card1_desc: 'Stacked fresh daily. No mince, only sliced meat. That is the Berlin standard.',
      card2_title: 'SAUCE GAME',
      card2_desc: 'Homemade herbs, garlic and our legendary spicy sauce.',
      mobile_open: 'Open Now',
      meat_label: 'Meat',
      bread_label: 'Bread',
      bread_desc: 'Crispy'
    },
    gallery: {
      title: 'CULTURE \n ON A SPIT',
      desc: 'We don\'t serve average. We serve Berlin history in bread. Stacked fresh daily, homemade sauces, and a vibe that hits different.',
      labels: ['100% LAYERED MEAT', 'CRISP & FRESH', 'BERLIN ORIGINAL', 'SIDE DISH GOLD']
    },
    menu: {
      headline_main: 'THE',
      headline_sub: 'WORKS?',
      sticker: 'NO SPICY?',
      subline: 'Herbs • Garlic • Spicy',
      board_title: 'Price Board',
      cta: 'Full Menu',
      categories: {
        beef: 'Beef',
        chicken: 'Chicken',
        burger: 'Burger',
        snacks: 'Snacks'
      },
      items: {
        beef: [
          { name: 'Döner Kebap', price: '9,00€', desc: 'Salad, Sauce' },
          { name: 'Dürüm Kebap', price: '10,00€', desc: 'Salad, Sauce' },
          { name: 'Döner Kebap Big', price: '10,00€', desc: 'Salad, Sauce' },
          { name: 'Döner Kebap', price: '9,50€', desc: 'with Cheese' },
          { name: 'Meat Plate', price: '15,50€', desc: 'Salad, Sauce' },
          { name: 'Döner Plate', price: '16,50€', desc: 'Fries/Rice, Salad, Sauce' },
          { name: 'Döner Box', price: '10,00€', desc: 'Fries or Salad' }
        ],
        chicken: [
          { name: 'Chicken Döner', price: '7,50€', desc: 'Veggies, Cheese, Salad, Sauce' },
          { name: 'Chicken Dürüm', price: '8,50€', desc: 'Veggies, Cheese, Salad, Sauce' },
          { name: 'Chicken Döner Big', price: '8,50€', desc: 'Veggies, Cheese, Salad, Sauce' },
          { name: 'Chicken Döner Plate', price: '14,50€', desc: 'Veggies, Cheese, Salad, Sauce' },
          { name: 'Chicken Döner Plate', price: '15,50€', desc: 'Rice/Fries, Salad, Sauce' },
          { name: 'Chicken Döner Box', price: '8,50€', desc: 'Veggies, Cheese, Salad, Sauce' }
        ],
        burger: [
          { name: 'Hamburger', price: '7,50€', desc: '' },
          { name: 'Cheeseburger', price: '8,50€', desc: '' },
          { name: 'Vegan Burger', price: '7,50€', desc: '' },
          { name: 'Chicken Burger', price: '7,50€', desc: '' }
        ],
        snacks: [
          { name: 'French Fries', price: '3,50€', desc: '' },
          { name: 'French Fries Large', price: '5,00€', desc: '' },
          { name: 'Currywurst', price: '3,50€', desc: '' },
          { name: 'Currywurst', price: '6,50€', desc: 'with Fries' },
          { name: 'Nuggets', price: '4,50€', desc: '6 Pcs' },
          { name: 'Chicken Wings', price: '5,50€', desc: '6 Pcs' },
          { name: 'Schnitzel Döner', price: '7,50€', desc: '' }
        ]
      },
      vat: 'All prices in Euro incl. VAT.'
    },
    values: {
      items: [
        { title: '100% BEEF', subtitle: 'THE SPIT', desc: 'NO MINCE. NO BULLSHIT.' },
        { title: 'OVEN FRESH', subtitle: 'THE BREAD', desc: 'CRISPY OUTSIDE. CLOUD INSIDE.' },
        { title: 'OUR BREAD', subtitle: 'DOUGH', desc: 'FRESHLY BAKED IN-HOUSE DAILY.' },
        { title: 'THE SAUCES', subtitle: 'RECIPE', desc: 'ALL HOMEMADE. PERIOD.' }
      ],
      sticker: 'Certified Berlin Quality'
    },
    reviews: {
      label_top: 'Reviews',
      headline: 'CUSTOMER \n FEEDBACK.',
      google: '4.9 / 5.0 Google',
      best: 'Best Kebap 2025',
      list: [
        { title: 'Local Guide', quote: 'Finally real Yaprak in Berlin again. No mince mix, 100% sliced meat. Solid.' },
        { title: 'Night Owl', quote: 'I come for the garlic sauce, I stay because it\'s the only place delivering at 4 AM like it\'s noon.' },
        { title: 'Regular', quote: 'Better than the hype spot two streets over. The bread is baked in-house and you taste it immediately.' }
      ]
    },
    footer: {
      desc: 'The original from Berlin Kreuzberg. Hand-stacked. Charcoal. No compromises.',
      location: 'Location',
      route: 'Get Directions →',
      hours_label: 'Open Late',
      kitchen: 'Kitchen open till close',
      impressum: 'Imprint',
      privacy: 'Privacy'
    },
    legal: {
      modal_title_impressum: 'Imprint',
      modal_title_privacy: 'Privacy Policy',
      imprint_content: {
        name_label: 'Information according to § 5 TMG',
        name_value: 'Emin Bayram',
        address_label: 'Address',
        address_value_1: 'Rudi-Dutschke-Straße 20',
        address_value_2: '10969 Berlin',
        contact_label: 'Contact',
        phone_label: 'Phone',
        phone_value: '0163 8034967',
        email_label: 'Email',
        email_value: 'info@meat-kebab.de',
        vat_label: 'VAT ID',
        vat_value: 'DE458086934',
        disclaimer: 'We are not willing or obliged to participate in dispute resolution proceedings before a consumer arbitration board.'
      },
      privacy_content: {
        intro: 'The protection of your personal data is very important to us. Below we inform you about the collection and use of personal data when using our website.',
        data_collection: 'Data Collection: We only collect personal data if you voluntarily provide it to us (e.g. via email).',
        analytics: 'Analytics: This site does not use tracking tools or third-party cookies without your consent.',
        contact: 'If you have questions about privacy, please contact us.'
      },
      cookie_banner: {
        text: 'We use cookies to give you the best experience. Cool?',
        accept: 'Got it!',
        decline: 'Necessary only'
      }
    }
  }
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('de');

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: translations[language] }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
