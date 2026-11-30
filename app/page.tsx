import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Benefits from './components/Benefits';
import HowItWorks from './components/HowItWorks';
import Merits from './components/Merits';
import DeleteAccount from './deleteAccount/page';
import Footer from './Footer';
import { Delete } from 'lucide-react';

const page = () => {
  return (
    <div>

{/* <Header /> */}
<Hero />
<About />
<Benefits />
<HowItWorks />
<Merits />
{/* <DeleteAccount /> */}
{/* <Footer /> */}



    </div>
  )
}

export default page