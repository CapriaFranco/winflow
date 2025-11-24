import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Home from '../pages/home/Home';
import Guides from '../pages/guides/Guides';
import GuideDetail from '../pages/guides/GuideDetail';
import WPIndex from '../pages/wp/WPIndex';
import WPAnimated from '../pages/wp/WPAnimated';
import WPStatic from '../pages/wp/WPStatic';
import WPCategory from '../pages/wp/WPCategory';
import WPDetail from '../pages/wp/WPDetail';
import NotFound from '../pages/not-found/NotFound';

const AppContent = () => {
  const location = useLocation();
  const { i18n } = useTranslation();
  const isChangingRef = useRef(false);
  const prevLangRef = useRef<string>('');

  useEffect(() => {
    const pathLang = location.pathname.split('/')[1];
    
    // Solo cambiar si es un idioma válido y diferente al anterior
    if (pathLang && ['es', 'en', 'pt'].includes(pathLang)) {
      if (pathLang !== prevLangRef.current && !isChangingRef.current) {
        isChangingRef.current = true;
        prevLangRef.current = pathLang;
        
        i18n.changeLanguage(pathLang).finally(() => {
          setTimeout(() => {
            isChangingRef.current = false;
          }, 100);
        });
      }
    }
  }, [location.pathname, i18n]);

  return (
    <>
      <Header />
      <main>
        <Routes>
          {/* Redirect root to default language */}
          <Route path="/" element={<Navigate to="/es" replace />} />

          {/* Language-based routes */}
          <Route path="/:lang" element={<Home />} />
          <Route path="/:lang/guias" element={<Guides />} />
          <Route path="/:lang/guias/:slug" element={<GuideDetail />} />
          <Route path="/:lang/wp" element={<WPIndex />} />
          <Route path="/:lang/wp/a" element={<WPAnimated />} />
          <Route path="/:lang/wp/s" element={<WPStatic />} />
          <Route path="/:lang/wp/:type/:category" element={<WPCategory />} />
          <Route path="/:lang/wp/:type/:category/:slug" element={<WPDetail />} />

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
};

const AppRouter = () => {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
};

export default AppRouter;
