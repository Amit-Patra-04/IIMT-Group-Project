import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { useSmoothScroll } from './hooks/useSmoothScroll';
import PageLoader from './components/PageLoader';
import ScrollToTop from './components/ScrollToTop';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';

const About = lazy(() => import('./pages/About'));
const VisionMission = lazy(() => import('./pages/VisionMission'));
const Academics = lazy(() => import('./pages/Academics'));
const ProgramDetail = lazy(() => import('./pages/ProgramDetail'));
const Admissions = lazy(() => import('./pages/Admissions'));
const Placement = lazy(() => import('./pages/Placement'));
const CampusLife = lazy(() => import('./pages/CampusLife'));
const Achievements = lazy(() => import('./pages/Achievements'));
const Notices = lazy(() => import('./pages/Notices'));
const Faculty = lazy(() => import('./pages/Faculty'));
const Contact = lazy(() => import('./pages/Contact'));
const ProjectSimulationPage = lazy(() => import('./pages/ProjectSimulationPage'));

function RouteFallback() {
  return (
    <div className="min-h-[50vh] flex items-center justify-center bg-[#F7F6F2]">
      <div className="text-xs uppercase tracking-[0.2em] text-[#183D66] font-semibold">
        Loading Section...
      </div>
    </div>
  );
}

function AppLayout() {
  useSmoothScroll();

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F6F2] text-[#252A32]">
      <PageLoader />
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/vision-mission" element={<VisionMission />} />
            <Route path="/academics" element={<Academics />} />
            <Route path="/academics/:slug" element={<ProgramDetail />} />
            <Route path="/admissions" element={<Admissions />} />
            <Route path="/placement" element={<Placement />} />
            <Route path="/campus-life" element={<CampusLife />} />
            <Route path="/achievements" element={<Achievements />} />
            <Route path="/notices" element={<Notices />} />
            <Route path="/faculty" element={<Faculty />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/project-simulation" element={<ProjectSimulationPage />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}
