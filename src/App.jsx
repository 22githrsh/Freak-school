import { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';

const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const ProgrammesPage = lazy(() =>
  import('./pages/ProgrammesPage').then((m) => ({ default: m.ProgrammesPage })),
);
const ProgrammeDetailPage = lazy(() =>
  import('./pages/ProgrammeDetailPage').then((m) => ({ default: m.ProgrammeDetailPage })),
);
const ToolkitPage = lazy(() =>
  import('./pages/ToolkitPage').then((m) => ({ default: m.ToolkitPage })),
);
const ToolkitWorkspacePage = lazy(() =>
  import('./pages/ToolkitWorkspacePage').then((m) => ({ default: m.ToolkitWorkspacePage })),
);
const WorkshopsPage = lazy(() =>
  import('./pages/WorkshopsPage').then((m) => ({ default: m.WorkshopsPage })),
);
const WorkshopDetailPage = lazy(() =>
  import('./pages/WorkshopDetailPage').then((m) => ({ default: m.WorkshopDetailPage })),
);
const CommunityPage = lazy(() =>
  import('./pages/CommunityPage').then((m) => ({ default: m.CommunityPage })),
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })),
);
const EnquiryPage = lazy(() =>
  import('./pages/EnquiryPage').then((m) => ({ default: m.EnquiryPage })),
);
const LegalPage = lazy(() => import('./pages/LegalPage').then((m) => ({ default: m.LegalPage })));

function RouteFallback() {
  return (
    <div className="section section--ivory" style={{ minHeight: '60vh' }}>
      <div className="container">
        <span className="eyebrow">Loading</span>
      </div>
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Layout>
          <Suspense fallback={<RouteFallback />}>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/programmes" element={<ProgrammesPage />} />
              <Route path="/programmes/:slug" element={<ProgrammeDetailPage />} />
              <Route path="/toolkit" element={<ToolkitPage />} />
              <Route path="/toolkit/:toolId" element={<ToolkitWorkspacePage />} />
              <Route path="/workshops" element={<WorkshopsPage />} />
              <Route path="/workshops/:slug" element={<WorkshopDetailPage />} />
              <Route path="/community" element={<CommunityPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/enquiry" element={<EnquiryPage />} />
              <Route path="/privacy" element={<LegalPage type="privacy" />} />
              <Route path="/terms" element={<LegalPage type="terms" />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </Suspense>
        </Layout>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
