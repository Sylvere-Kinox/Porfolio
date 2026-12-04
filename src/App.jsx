import { useEffect, useState } from 'react';
import { Nav } from './components/Hero';
import Universe from './components/space/Universe';
import SkyCanvas from './components/space/SkyCanvas';
import HorizontalWords from './components/HorizontalWords';
import About, { Expertise } from './components/About';
import Projects from './components/Projects';
import Lab from './components/SearchLab';
import Timeline from './components/Timeline';
import Certifications from './components/Certifications';
import { Journal, Community, Testimonial, Contact, ReviewBar } from './components/Sections';
import { Cursor, ScrollProgress, AwayTitle } from './components/ui';
import { useSmoothScroll } from './hooks';
import { PrefsProvider, usePrefs } from './i18n';

function Site() {
  const { t } = usePrefs();
  const [ready, setReady] = useState(false);
  useSmoothScroll();
  // On laisse les polices arriver, puis on lance l'arrivée en vitesse lumière.
  useEffect(() => {
    let done = false;
    const go = () => { if (!done) { done = true; setReady(true); } };
    (document.fonts?.ready ?? Promise.resolve()).then(() => setTimeout(go, 150));
    const id = setTimeout(go, 1500);
    return () => clearTimeout(id);
  }, []);
  return (
    <>
      <SkyCanvas />
      <Cursor />
      <ScrollProgress />
      <AwayTitle text={t.meta.away} />
      <Nav />
      <Universe ready={ready} />
      <main>
        <HorizontalWords />
        <About />
        <Expertise />
        <Projects />
        <Lab />
        <Timeline />
        <Certifications />
        <Journal />
        <Community />
        <Testimonial />
      </main>
      <Contact />
      <ReviewBar />
    </>
  );
}

export default function App() {
  return (
    <PrefsProvider>
      <Site />
    </PrefsProvider>
  );
}
