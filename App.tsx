
import React from 'react';
import '@radix-ui/themes/styles.css';
import { Theme } from '@radix-ui/themes';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// PAGES
import Home from './src/pages/Home.tsx';
import About from './src/pages/About.tsx';
import Events from './src/pages/Events.tsx';

// GET INVOLVED
import GetInvolvedChildren from './src/pages/GetInvolvedChildren.tsx';
import GetInvolvedYouth from './src/pages/GetInvolvedYouth.tsx';
import GetInvolvedAdults from './src/pages/GetInvolvedAdults.tsx';

// // MEDIA
import Media from './src/pages/Media.tsx';

import GivingPage from './src/pages/Giving.tsx';

import ContactPage from './src/pages/Contacts.tsx';

import GivingForm from './src/pages/donations/MultiStepDonationPage.tsx';

import TestimonyPage from './src/pages/Testimonies.tsx';

import NotFound from './src/pages/NotFound.tsx';

// COMPONENTS
import Header from './src/components/Header.tsx';

const App: React.FC = () => {
  return (
    <Theme appearance="inherit" radius="large" scaling="100%">
      <Router>
        <Header />
        <main className="min-h-screen font-inter">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/events" element={<Events />} />

            {/* GET INVOLVED */}
            <Route path="/children" element={<GetInvolvedChildren />} />
            <Route path="/youth" element={<GetInvolvedYouth />} />
            <Route path="/adults" element={<GetInvolvedAdults />} />

            {/* MEDIA */}
            <Route path="/media" element={<Media />} />
            
           <Route path="/giving" element={<GivingPage />} />

           <Route path="/give/start" element={<GivingForm />} />
           
           <Route path="/contact" element={<ContactPage />} />

           <Route path="/testimonies" element={<TestimonyPage />} />

            {/* FALLBACK */}
            <Route path="*" element={<NotFound />} />
          </Routes>

          <ToastContainer
            position="top-right"
            autoClose={3000}
            newestOnTop
            closeOnClick
            pauseOnHover
          />
        </main>
      </Router>
    </Theme>
  );
}

export default App;
