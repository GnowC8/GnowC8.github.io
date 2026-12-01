import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { LabTourPage } from './pages/LabTourPage';
import { PublicationsPage } from './pages/PublicationsPage';
import { NotesPage } from './pages/NotesPage';
import { NoteDetailPage } from './pages/NoteDetailPage';
import { ResearchPage } from './pages/ResearchPage';

export function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/my-lab" element={<LabTourPage />} />
          <Route path="/lab-tour" element={<LabTourPage />} />
          <Route path="/publications" element={<PublicationsPage />} />
          <Route path="/notes" element={<NotesPage />} />
          <Route path="/notes/:slug" element={<NoteDetailPage />} />
          <Route path="/research" element={<ResearchPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
