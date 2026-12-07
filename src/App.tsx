import React, { useCallback, useEffect, useState } from 'react';
import { User } from 'firebase/auth';
import {
  DEFAULT_SITE_SETTINGS,
  INITIAL_CATEGORIES,
  INITIAL_EQUIPMENT,
  INITIAL_SERVICES,
} from './data/kenyanCatalogueSeed';
import {
  checkIsAuthorisedAdmin,
  fetchPublicCategories,
  fetchPublicEquipment,
  fetchPublicServices,
  fetchPublicSiteSettings,
  subscribeToAuth,
} from './lib/firebase';
import {
  BiomedicalService,
  EquipmentCategory,
  MedicalEquipment,
  PageRoute,
  WebsiteSettings,
} from './types';
import { AdminDashboard } from './components/AdminDashboard';
import { ChapterVeil } from './components/ChapterVeil';
import { EquipmentCataloguePage } from './components/EquipmentCataloguePage';
import { ErrorBoundary } from './components/ErrorBoundary';
import { FloatingContacts } from './components/FloatingContacts';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import {
  AboutPage,
  ContactPage,
  PrivacyPolicyPage,
  QuotationPage,
  TermsConditionsPage,
} from './components/InfoPages';
import { IntroSplash } from './components/IntroSplash';
import { MaintenancePage } from './components/MaintenancePage';
import { Navbar } from './components/Navbar';
import { OurTeamPage } from './components/OurTeamPage';
import { ProductDetailModal } from './components/ProductDetailModal';
import { ProjectsPage } from './components/ProjectsPage';
import { ServicesPage } from './components/ServicesPage';
import { WatermarkLayer } from './components/WatermarkLayer';

const CHAPTER_ORDER: Record<PageRoute, number> = {
  home: 0,
  maintenance: 1,
  about: 2,
  services: 3,
  repair: 3,
  supply: 3,
  calibration: 3,
  consultancy: 3,
  equipment: 4,
  projects: 5,
  team: 6,
  contact: 7,
  quotation: 8,
  privacy: 9,
  terms: 10,
  admin: 11,
};

const HASH_TO_ROUTE: Record<string, PageRoute> = {
  '': 'home',
  '#home': 'home',
  '#maintenance': 'maintenance',
  '#repair': 'repair',
  '#supply': 'supply',
  '#calibration': 'calibration',
  '#consultancy': 'consultancy',
  '#services': 'services',
  '#products': 'equipment',
  '#equipment': 'equipment',
  '#projects': 'projects',
  '#our-team': 'team',
  '#team': 'team',
  '#about': 'about',
  '#about-us': 'about',
  '#quotation': 'quotation',
  '#contact': 'contact',
  '#contact-us': 'contact',
  '#privacy-policy': 'privacy',
  '#terms': 'terms',
  '#admin': 'admin',
};

const ROUTE_TO_HASH: Record<PageRoute, string> = {
  home: '#home',
  maintenance: '#maintenance',
  repair: '#repair',
  supply: '#supply',
  calibration: '#calibration',
  consultancy: '#consultancy',
  services: '#services',
  equipment: '#products',
  projects: '#projects',
  team: '#our-team',
  about: '#about-us',
  quotation: '#quotation',
  contact: '#contact-us',
  privacy: '#privacy-policy',
  terms: '#terms',
  admin: '#admin',
};

function readInitialRoute(): PageRoute {
  if (typeof window === 'undefined') return 'home';
  const normalized = window.location.hash.toLowerCase();
  return HASH_TO_ROUTE[normalized] || 'home';
}

export function App() {
  const [introDone, setIntroDone] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [currentPage, setCurrentPage] = useState<PageRoute>(readInitialRoute);
  const [slideDirection, setSlideDirection] = useState<'forward' | 'backward'>('forward');
  const [transitionId, setTransitionId] = useState<number>(0);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>('all');
  const [productSearchTerm, setProductSearchTerm] = useState<string>('');

  const [categories, setCategories] = useState<EquipmentCategory[]>(INITIAL_CATEGORIES);
  const [equipment, setEquipment] = useState<MedicalEquipment[]>(INITIAL_EQUIPMENT);
  const [services, setServices] = useState<BiomedicalService[]>(INITIAL_SERVICES);
  const [settings, setSettings] = useState<WebsiteSettings>(DEFAULT_SITE_SETTINGS);

  const [detailProduct, setDetailProduct] = useState<MedicalEquipment | null>(null);

  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);

  const applyRouteTransition = useCallback((nextPage: PageRoute, updateHistory: boolean) => {
    setCurrentPage((prev) => {
      if (prev === nextPage) return prev;
      const dir = CHAPTER_ORDER[nextPage] >= CHAPTER_ORDER[prev] ? 'forward' : 'backward';
      setSlideDirection(dir);
      setTransitionId((n) => n + 1);
      return nextPage;
    });

    if (updateHistory && typeof window !== 'undefined') {
      const targetHash = ROUTE_TO_HASH[nextPage] || '#home';
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash);
      }
    }
  }, []);

  const navigateTo = useCallback(
    (page: PageRoute) => {
      applyRouteTransition(page, true);
    },
    [applyRouteTransition]
  );

  useEffect(() => {
    const onHashChange = () => {
      const next = HASH_TO_ROUTE[window.location.hash.toLowerCase()] || 'home';
      applyRouteTransition(next, false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, [applyRouteTransition]);

  const loadPublicCatalogue = useCallback(async () => {
    const [cats, eqs, srvs, site] = await Promise.all([
      fetchPublicCategories(),
      fetchPublicEquipment(),
      fetchPublicServices(),
      fetchPublicSiteSettings(),
    ]);
    setCategories(cats);
    setEquipment(eqs);
    setServices(srvs);
    setSettings(site);
  }, []);

  useEffect(() => {
    loadPublicCatalogue();
  }, [loadPublicCatalogue]);

  useEffect(() => {
    const unsub = subscribeToAuth(async (u) => {
      setUser(u);
      const adminOk = await checkIsAuthorisedAdmin(u);
      setIsAdmin(adminOk);
      setAuthReady(true);
    });
    return unsub;
  }, []);

  const handleIntroComplete = useCallback(() => {
    setIntroDone(true);
  }, []);

  return (
    <ErrorBoundary>
      <div className="min-h-screen flex flex-col bg-white text-[#073B4C] relative overflow-x-clip">
        {!introDone && <IntroSplash onComplete={handleIntroComplete} />}

        {/* Layered non-blocking horizontal transition curtain */}
        <ChapterVeil transitionId={transitionId} direction={slideDirection} />

        {/* Global repeating ARJAY TECHNOLOGIES Navy Blue watermark */}
        <WatermarkLayer />

        {/* Navigation Header */}
        <Navbar currentPage={currentPage} onNavigate={navigateTo} />

        {/* Active Dedicated Page View with directional horizontal slide & fade */}
        <main className="flex-1">
          <div
            key={currentPage}
            className={
              slideDirection === 'forward' ? 'page-slide-forward' : 'page-slide-backward'
            }
          >
            {currentPage === 'home' && (
              <HomePage
                categories={categories}
                settings={settings}
                onNavigate={navigateTo}
                onSelectCategory={(catId) => {
                  setSelectedCategoryId(catId);
                  setProductSearchTerm('');
                }}
                onSearchProducts={(term, catId) => {
                  setProductSearchTerm(term);
                  setSelectedCategoryId(catId);
                  navigateTo('equipment');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            )}

            {currentPage === 'maintenance' && <MaintenancePage settings={settings} />}

            {(currentPage === 'repair' ||
              currentPage === 'supply' ||
              currentPage === 'calibration' ||
              currentPage === 'consultancy' ||
              currentPage === 'services') && (
              <ServicesPage
                mode={currentPage}
                services={services}
                settings={settings}
                onNavigatePage={navigateTo}
                onNavigateEquipment={() => {
                  setSelectedCategoryId('all');
                  setProductSearchTerm('');
                  navigateTo('equipment');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            )}

            {currentPage === 'equipment' && (
              <EquipmentCataloguePage
                categories={categories}
                equipment={equipment}
                selectedCategoryId={selectedCategoryId}
                initialSearchTerm={productSearchTerm}
                settings={settings}
                onSelectCategory={setSelectedCategoryId}
                onViewProduct={setDetailProduct}
              />
            )}

            {currentPage === 'projects' && (
              <ProjectsPage settings={settings} onNavigate={navigateTo} />
            )}

            {currentPage === 'team' && (
              <OurTeamPage settings={settings} onNavigate={navigateTo} />
            )}

            {currentPage === 'about' && (
              <AboutPage settings={settings} onNavigate={navigateTo} />
            )}

            {currentPage === 'quotation' && <QuotationPage settings={settings} />}

            {currentPage === 'contact' && (
              <ContactPage settings={settings} onNavigate={navigateTo} />
            )}

            {currentPage === 'privacy' && <PrivacyPolicyPage settings={settings} />}

            {currentPage === 'terms' && <TermsConditionsPage settings={settings} />}

            {currentPage === 'admin' && (
              <AdminDashboard
                user={user}
                authReady={authReady}
                isAdmin={isAdmin}
                categories={categories}
                equipment={equipment}
                services={services}
                settings={settings}
                onRefreshPublicData={loadPublicCatalogue}
              />
            )}
          </div>
        </main>

        {/* Footer */}
        <Footer
          categories={categories}
          settings={settings}
          onNavigate={navigateTo}
          onSelectCategory={(catId) => {
            setSelectedCategoryId(catId);
            setProductSearchTerm('');
          }}
        />

        {/* Floating WhatsApp, Phone, Email, Instagram & Facebook Rail */}
        <FloatingContacts settings={settings} />

        {/* Equipment Specification Modal */}
        <ProductDetailModal item={detailProduct} onClose={() => setDetailProduct(null)} />
      </div>
    </ErrorBoundary>
  );
}

export default App;
