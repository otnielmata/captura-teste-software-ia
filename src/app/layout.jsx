import '@fontsource-variable/archivo/wdth.css';
import './globals.css';
import Script from 'next/script';
import { evento } from '@/config';

const dominio = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const metadata = {
  metadataBase: new URL(dominio ? `https://${dominio}` : 'http://localhost:3000'),
  title: evento.nome,
  description: `Evento online e gratuito com Júlio de Lima. ${evento.dataCompleta}.`,
  openGraph: {
    title: evento.nome,
    description: `Evento online e gratuito com Júlio de Lima. ${evento.dataCompleta}.`,
    locale: 'pt_BR',
    type: 'website',
    images: [{ url: '/compartilhar.jpg', width: 1200, height: 675 }],
  },
};

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#05071c' };

export default function Layout({ children }) {
  const gtm = process.env.NEXT_PUBLIC_GTM_ID;
  return (
    <html lang="pt-BR">
      <body>
        {children}
        {gtm && (
          <Script id="gtm" strategy="afterInteractive">
            {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer',${JSON.stringify(gtm)});`}
          </Script>
        )}
      </body>
    </html>
  );
}
