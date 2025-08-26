import { BrowserRouter, Route, Router, Routes } from 'react-router-dom';
import {LearningProvider} from './context/LearningContext';
import Navigation from './components/Navigation/Navigation';
import LandingPage from './components/Islands/LandingPage';
import RoadmapPage from './components/Roadmap/Roadmap';
import VillagePage from './components/Village/VillagePage';
import TopicPage from './components/Topic/TopicPage';
import './styles/global.css';
import { lazy } from 'react';

//lazy laod components
//const TopicPage = lazy(()=> import('./components/Topic/TopicPage'));

function App() {
  return (
    <LearningProvider>
      <BrowserRouter>
        <div className="App">
          <Navigation />
          <main>
          <Routes>
            <Route path="/" element={<LandingPage />}/>
            <Route path="/roadmap/:island" element={<RoadmapPage />}/>
            <Route path="/village/:island/:village" element={<VillagePage />}/>
            <Route path="/topic/:island/:village/:topic" element={<TopicPage />} />
          </Routes>
          </main>
        </div>
      </BrowserRouter>
    </LearningProvider>
  );
}

export default App;
