import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Loading.css';

export default function Loading() {
  const navigate = useNavigate();

  useEffect(() => {
    const t = setTimeout(() => navigate('/home', { replace: true }), 3000);
    return () => clearTimeout(t);
  }, [navigate]);

  return (
    <div className="loader-page">
      <div className="loader-wrap">
        <span className="loader-tiny">Contemporary</span>
        <h1 className="loader-brand">SpadedapS</h1>
        <p className="loader-tagline">Premium Fashion House</p>
        <div className="loader-bar-track"><div className="loader-bar-fill"></div></div>
        <p className="loader-status">Loading</p>
      </div>
    </div>
  );
} 

