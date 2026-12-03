import localFont from 'next/font/local';

// Self-hosted from app/fonts (SIL Open Font License) so the font CSS, and the class names hashed from it,
// are identical on every build and hot reload; next/font/google re-downloads and can drift in dev.
// The Urdu Nastaliq face is a plain @font-face in globals.css (public/fonts) so only the Urdu page downloads it.
export const display = localFont({
  src: [
    { path: './fonts/cormorant-garamond-500.woff2', weight: '500', style: 'normal' },
    { path: './fonts/cormorant-garamond-500-italic.woff2', weight: '500', style: 'italic' },
    { path: './fonts/cormorant-garamond-600.woff2', weight: '600', style: 'normal' },
    { path: './fonts/cormorant-garamond-600-italic.woff2', weight: '600', style: 'italic' },
  ],
  variable: '--font-display',
  adjustFontFallback: 'Times New Roman',
});

export const body = localFont({ src: './fonts/hanken-grotesk-variable.woff2', weight: '100 900', variable: '--font-body' });
