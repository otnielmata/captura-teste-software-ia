import '@fontsource-variable/newsreader/opsz.css';
import '@fontsource/ibm-plex-sans/400.css';
import '@fontsource/ibm-plex-sans/600.css';
import '@fontsource/ibm-plex-mono/400.css';
import '@fontsource/ibm-plex-mono/500.css';
import './relatorio.css';

export const metadata = { title: 'Relatórios da captação', robots: { index: false, follow: false } };

export default function Layout({ children }) {
  return <div className="rel">{children}</div>;
}
