import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import { Toaster } from 'react-hot-toast';
import NavBar from './components/NavBar';
import Auth from './components/Auth';
import EventCreate from './components/EventCreate';
import AddMoi from './components/AddMoi';
import MoiList from './components/MoiList';
import EventQrCode from './components/EventQrCode';
import FullPage from './Landing/FullPage';

function App() {
  return (
    <>
      <BrowserRouter>
        <Toaster position="top-center" />
        {/* <NavBar /> */}
        <Routes>
          <Route path="/" element={<FullPage/>} />
          <Route path="/signup" element={<Auth />} />

          <Route path="/events" element={<EventCreate />} />
          <Route path="/event/:eventId" element={<EventQrCode />} />

          <Route path="/moi/add/:eventId" element={<AddMoi />} />
          <Route path="/moi/list/:eventId" element={<MoiList />} />
          <Route path="/event/qrcode/:eventId" element={<EventQrCode />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
