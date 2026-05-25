/* Reveal-on-scroll hook (shared by all sections) */
const { useEffect, useRef, useState } = React;

function useReveal() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
    );
    obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, visible];
}

function Reveal({ children, delay = 0, className = '' }) {
  const [ref, visible] = useReveal();
  const delayClass = delay ? ` reveal-delay-${delay}` : '';
  return (
    <div ref={ref} className={`reveal${visible ? ' is-visible' : ''}${delayClass} ${className}`.trim()}>
      {children}
    </div>
  );
}

window.useReveal = useReveal;
window.Reveal = Reveal;
