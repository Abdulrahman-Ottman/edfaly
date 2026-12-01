import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';

/* الخطوط مستضافة محلياً (لا CDN): أسرع وأكثر موثوقية على الشبكات السورية،
   والموقع يبنى ويعمل بلا إنترنت. اللاتيني مطلوب للأرقام الغربية 0-9. */
import '@fontsource-variable/readex-pro/wght.css';
import '@fontsource/ibm-plex-sans-arabic/arabic-400.css';
import '@fontsource/ibm-plex-sans-arabic/arabic-500.css';
import '@fontsource/ibm-plex-sans-arabic/arabic-600.css';
import '@fontsource/ibm-plex-sans-arabic/latin-400.css';
import '@fontsource/ibm-plex-sans-arabic/latin-500.css';
import '@fontsource/ibm-plex-sans-arabic/latin-600.css';

import '@/styles/global.css';
import App from '@/App';
import { CatalogBootstrap } from '@/components/layout/CatalogBootstrap';

const container = document.getElementById('root');
if (!container) throw new Error('#root not found in index.html');

createRoot(container).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, '') || '/'}>
        <CatalogBootstrap><App /></CatalogBootstrap>
    </BrowserRouter>
  </StrictMode>,
);
