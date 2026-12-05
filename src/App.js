import './App.css';
import SectionNav from './components/SectionNav';
import Content from './content/Content';
import profile from './data/profile';
import useScrollFade from './hooks/useScrollFade';
import Namecard from './namecard/Namecard';

const SECTION_IDS = profile.sections.map((section) => section.id);

function App() {
  const { opacities, activeSection } = useScrollFade(SECTION_IDS);

  return (
    <div className="App">
      <SectionNav sections={profile.sections} activeSection={activeSection} />
      <div className="grid grid-cols-1 lg:grid-cols-3">
        <main className="lg:col-span-2 flex flex-col items-center lg:items-start">
          <Content opacities={opacities} />
        </main>
        <aside
          id="contact"
          className="flex items-center justify-center py-20 border-t border-neutral-900 lg:border-t-0 lg:py-0 lg:fixed lg:top-0 lg:right-0 lg:w-1/3 lg:h-screen"
        >
          <Namecard />
        </aside>
      </div>
    </div>
  );
}

export default App;
