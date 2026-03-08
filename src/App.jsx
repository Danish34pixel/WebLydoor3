import { useRef } from 'react';
import LaserFlow from './Component/LaserFlow';
import GooeyNav from './Component/Nav';

function App() {
  const revealImgRef = useRef(null);

  return (
    <div
      style={{
        height: '100vh',
        width: '100vw',
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: '#060010'
      }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const el = revealImgRef.current;
        if (el) {
          el.style.setProperty('--mx', `${x}px`);
          el.style.setProperty('--my', `${y}px`);
        }
      }}
      onMouseLeave={() => {
        const el = revealImgRef.current;
        if (el) {
          el.style.setProperty('--mx', '-9999px');
          el.style.setProperty('--my', '-9999px');
        }
      }}
    >
      <div className="nav-wrapper">
        <GooeyNav
          items={[
            { label: "Home", href: "#" },
            { label: "Services", href: "#" },
            { label: "About us", href: "#" },
            { label: "Blog", href: "#" },
            { label: "Contact us", href: "#" },
          ]}
          particleCount={41}
          particleDistances={[90, 10]}
          particleR={400}
          initialActiveIndex={0}
          animationTime={600}
          timeVariance={1200}
          colors={[1, 2, 3, 1, 2, 3, 1, 4]}
        />
      </div>

      <LaserFlow
        horizontalBeamOffset={0.1}
        verticalBeamOffset={0.0}
        verticalSizing={15.0} // Increased from 2.0 to stretch down further
        color="#C4F20D"
      />



      <img
        ref={revealImgRef}
        src="/logo.jpeg"
        alt="Weblydoor Logo Reveal"
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '90%',
          height: '90%',
          objectFit: 'contain',
          zIndex: 5,
          pointerEvents: 'none',
          '--mx': '-9999px',
          '--my': '-9999px',
          WebkitMaskImage: 'radial-gradient(circle 20vmax at var(--mx) var(--my), rgba(0,0,0,1) 0%, rgba(0,0,0,0.8) 40%, rgba(0,0,0,0) 100%)',
          maskImage: 'radial-gradient(circle 20vmax at var(--mx) var(--my), rgba(0,0,0,1) 0%, rgba(0,0,0,0.8) 40%, rgba(0,0,0,0) 100%)',
          WebkitMaskRepeat: 'no-repeat',
          maskRepeat: 'no-repeat'
        }}
      />
    </div>
  );
}

export default App;