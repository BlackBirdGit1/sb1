import { useState, useEffect } from 'react';
import { Routes, Route, useNavigate, Navigate, useLocation } from 'react-router-dom';
import { supabase } from './lib/supabase';
import { pageview } from './utils/analytics';
import Blog from './components/Blog';
import BlogPost from './components/BlogPost';
import BlogAdmin from './components/BlogAdmin';
import BlogAuth from './components/BlogAuth';
import CaseStudies from './components/CaseStudies';
import CaseStudyAdmin from './components/CaseStudyAdmin';
import Commercial from './components/Commercial';
import Estimate from './components/Estimate';
import HomePage from './components/HomePage';

function App() {
  const [envMissing, setEnvMissing] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (!supabase) {
      setEnvMissing(true);
      console.error('Supabase client not initialized - environment variables missing');
    }

    checkAuth();
  }, []);

  useEffect(() => {
    pageview(location.pathname + location.search);
  }, [location]);

  const checkAuth = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    setIsAuthenticated(!!session);
  };

  return (
    <Routes>
      <Route path="/" element={<HomePage envMissing={envMissing} />} />

      <Route
        path="/blog"
        element={
          <Blog
            onPostClick={(slug) => navigate(`/blog/${slug}`)}
            onAdminClick={() => {
              if (isAuthenticated) {
                navigate('/blog/admin');
              } else {
                navigate('/blog/auth');
              }
            }}
            onHomeClick={() => navigate('/')}
            onCaseStudiesClick={() => navigate('/case-studies')}
            onCommercialClick={() => navigate('/commercial')}
            onEstimateClick={() => navigate('/estimate')}
          />
        }
      />

      <Route
        path="/blog/:slug"
        element={
          <BlogPost
            onBack={() => navigate('/blog')}
            onHomeClick={() => navigate('/')}
            onCaseStudiesClick={() => navigate('/case-studies')}
            onCommercialClick={() => navigate('/commercial')}
            onEstimateClick={() => navigate('/estimate')}
          />
        }
      />

      <Route
        path="/blog/auth"
        element={
          <BlogAuth
            onSuccess={() => {
              setIsAuthenticated(true);
              navigate('/blog/admin');
            }}
            onBack={() => navigate('/blog')}
          />
        }
      />

      <Route
        path="/blog/admin"
        element={
          isAuthenticated ? (
            <BlogAdmin
              onBack={() => navigate('/blog')}
              onHomeClick={() => navigate('/')}
              onLogout={async () => {
                await supabase.auth.signOut();
                setIsAuthenticated(false);
                navigate('/blog');
              }}
            />
          ) : (
            <Navigate to="/blog/auth" replace />
          )
        }
      />

      <Route
        path="/case-studies"
        element={
          <CaseStudies
            onHomeClick={() => navigate('/')}
            onCommercialClick={() => navigate('/commercial')}
            onBlogClick={() => navigate('/blog')}
            onEstimateClick={() => navigate('/estimate')}
            onAdminClick={() => {
              if (isAuthenticated) {
                navigate('/case-studies/admin');
              } else {
                navigate('/blog/auth');
              }
            }}
          />
        }
      />

      <Route
        path="/case-studies/admin"
        element={
          isAuthenticated ? (
            <CaseStudyAdmin
              onBack={() => navigate('/case-studies')}
              onHomeClick={() => navigate('/')}
              onLogout={async () => {
                await supabase.auth.signOut();
                setIsAuthenticated(false);
                navigate('/');
              }}
            />
          ) : (
            <Navigate to="/blog/auth" replace />
          )
        }
      />

      <Route
        path="/commercial"
        element={<Commercial />}
      />

      <Route
        path="/estimate"
        element={
          <Estimate
            onHomeClick={() => navigate('/')}
            onCaseStudiesClick={() => navigate('/case-studies')}
            onCommercialClick={() => navigate('/commercial')}
            onBlogClick={() => navigate('/blog')}
          />
        }
      />
    </Routes>
  );
}

export default App;
