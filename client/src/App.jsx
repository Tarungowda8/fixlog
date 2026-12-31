import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Register from './pages/Register.jsx';
import Login from './pages/Login.jsx';
import CheckError from './pages/CheckError.jsx';
import Entries from './pages/Entries.jsx';
import EntryDetail from './pages/EntryDetail.jsx';
import EntryNew from './pages/EntryNew.jsx';
import EntryEdit from './pages/EntryEdit.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/" element={<CheckError />} />
            <Route path="/entries" element={<Entries />} />
            <Route path="/entries/new" element={<EntryNew />} />
            <Route path="/entries/:id" element={<EntryDetail />} />
            <Route path="/entries/:id/edit" element={<EntryEdit />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </>
  );
}
