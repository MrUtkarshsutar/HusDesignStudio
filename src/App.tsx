import { lazy, Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { SiteNav } from './components/site/SiteNav';
import { Home } from './pages/Home';

const Works = lazy(() => import('./pages/Works').then((m) => ({ default: m.Works })));
const ProjectDetail = lazy(() =>
  import('./pages/ProjectDetail').then((m) => ({ default: m.ProjectDetail })),
);
const About = lazy(() => import('./pages/About').then((m) => ({ default: m.About })));
const Contact = lazy(() => import('./pages/Contact').then((m) => ({ default: m.Contact })));

function RouteFallback() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-void">
      <span className="ui-label text-sand">Loading&hellip;</span>
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <SiteNav />
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/works" element={<Works />} />
          <Route path="/project/:slug" element={<ProjectDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}

export default App;
