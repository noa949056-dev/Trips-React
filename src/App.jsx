import { Routes, Route } from 'react-router-dom';
import Layout from './Layout';
import Home from './Pages/Home';
import Sites from './Pages/Sites';
import SiteDetails from './Pages/SiteDetails';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="sites" element={<Sites />} />
        <Route path="sites/:id" element={<SiteDetails />} />
      </Route>
    </Routes>
  );
}