import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect }                                  from 'react';
import Navbar    from './components/Navbar';
import Footer    from './components/Footer';
import BackToTop from './components/BackToTop';
import Home      from './pages/Home';
import About     from './pages/About';
import Programs  from './pages/Programs';
import Donate    from './pages/Donate';
import Volunteer from './pages/Volunteer';
import Contact   from './pages/Contact';

/* Scroll to top on every route change */
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function AppLayout() {
  return (
    <>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/"          element={<Home />}      />
          <Route path="/about"     element={<About />}     />
          <Route path="/programs"  element={<Programs />}  />
          <Route path="/donate"    element={<Donate />}    />
          <Route path="/volunteer" element={<Volunteer />} />
          <Route path="/contact"   element={<Contact />}   />
          {/* 404 fallback */}
          <Route path="*" element={
            <div style={{
              minHeight:'80vh', display:'flex', flexDirection:'column',
              alignItems:'center', justifyContent:'center', gap:'16px',
              fontFamily:'var(--font-body)', paddingTop:'var(--nav-height)'
            }}>
              <span style={{fontSize:'4rem'}}>😕</span>
              <h2 style={{fontFamily:'var(--font-heading)',fontSize:'2rem',color:'var(--color-coral)'}}>
                Page Not Found
              </h2>
              <p style={{color:'var(--color-gray)'}}>The page you're looking for doesn't exist.</p>
              <a href="/" className="btn btn-primary">Go Home →</a>
            </div>
          } />
        </Routes>
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}
