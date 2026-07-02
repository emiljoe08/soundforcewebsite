/**
 * PageTransition.jsx
 * 5-bar wipe transition that runs on every route change.
 * Works by listening to React Router's location.
 */
import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';

export default function PageTransition() {
  const location = useLocation();
  const [phase, setPhase] = useState(null); // 'entering' | 'leaving' | null
  const prevKey = useRef(location.key);
  const timer = useRef(null);

  useEffect(() => {
    if (location.key === prevKey.current) return;
    prevKey.current = location.key;

    // Step 1: cover the screen (bars come up)
    setPhase('entering');

    // Step 2: after bars fully cover, let React render the new page,
    //         then reveal (bars pull back)
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setPhase('leaving');
      timer.current = setTimeout(() => setPhase(null), 700);
    }, 700);

    return () => clearTimeout(timer.current);
  }, [location.key]);

  if (!phase) return null;

  return (
    <div className={`page-transition-overlay ${phase}`} aria-hidden="true">
      {[0, 1, 2, 3, 4].map(i => (
        <div key={i} className="pto-bar" />
      ))}
    </div>
  );
}
