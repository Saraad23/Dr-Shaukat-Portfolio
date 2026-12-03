import '../globals.css';
import { display, body } from '../typefaces';
import Shell from '../components/Shell';
import { languages } from '../languages';

// The single root layout for both languages: /ur is Urdu, and / is English (next.config.js rewrites / to /en).
// Setting lang and dir on <html> here keeps the server-rendered page correct for browsers, screen readers and search.
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(languages).map((lang) => ({ lang }));

const meta = {
  en: {
    title: 'Dr. Shaukat Hussain | Consultant Physician (Homeo)',
    description: 'Research-minded Consultant Physician (Homeo) focused on chronic case consultation, health education and clinical learning. Care Well Clinic, Lahore.',
    locale: 'en_PK',
  },
  ur: {
    title: 'ڈاکٹر شوکت حسین | کنسلٹنٹ فزیشن (ہومیو)',
    description: 'تحقیقی سوچ رکھنے والے کنسلٹنٹ فزیشن (ہومیو)، دائمی امراض کی مشاورت، صحت کی تعلیم اور کلینیکل آموزش پر توجہ۔ کیئر ویل کلینک، لاہور۔',
    locale: 'ur_PK',
  },
};

export function generateMetadata({ params }) {
  const { title, description, locale } = meta[params.lang] ?? meta.en;
  return { title, description, openGraph: { title, description, siteName: (languages[params.lang] ?? languages.en).site.name, locale, type: 'website' } };
}

export const viewport = { themeColor: '#14352A' };

export default function RootLayout({ children, params }) {
  const lang = params.lang in languages ? params.lang : 'en';
  return (
    // The font classes must sit on <html>: globals.css reads their variables in :root.
    <html lang={lang} dir={lang === 'ur' ? 'rtl' : 'ltr'} className={`${display.variable} ${body.variable}`}>
      <head>
        {/* the Nastaliq face (public/fonts, @font-face in globals.css) is only fetched on the Urdu page */}
        {lang === 'ur' && <link rel="preload" href="/fonts/noto-nastaliq-urdu-variable.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />}
      </head>
      <body>
        <Shell c={languages[lang]}>{children}</Shell>
      </body>
    </html>
  );
}
