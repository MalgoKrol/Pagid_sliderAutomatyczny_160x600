import { Clicktag, Container } from 'kocie-komponenty';
import { useState, useEffect } from 'react';
import './App.css';
import background_1 from './assets/background_5.jpg';
import background_2 from './assets/background_6.jpg';
import background_3 from './assets/background_7.jpg';
import background_4 from './assets/background_4.jpg';

const App = () => {
  const [check, setChecked] = useState('plansza_1');

  useEffect(() => {
    const interval = setInterval(() => {
      if (check === 'plansza_1') {
        setChecked('plansza_2');
      }
      if (check === 'plansza_2') {
        setChecked('plansza_3');
      }
      if (check === 'plansza_3') {
        setChecked('plansza_4');
      }
      if (check === 'plansza_4') {
        setChecked('plansza_1');
      }

    }, 3000);
    return () => clearInterval(interval);
  }, [check]);

  return (
    <div className='flexContainer'>
      <div className='aspectChecker'>
        <img src={background_4} className=' fullSize' />
        <div className={`plansza fullSize ${check === 'plansza_1' && 'visible'} ${check === 'plansza_2' && 'stay'}`}>
          <img src={background_1} className='background_first fullSize' />
        </div>
        <div className={`plansza fullSize ${check === 'plansza_2' && 'visible'} ${check === 'plansza_3' && 'stay'} `}>
          <img src={background_2} className=' fullSize' />
        </div>
        <div className={`plansza fullSize ${check === 'plansza_3' && 'visible'} ${check === 'plansza_4' && 'stay'}`}>
          <img src={background_3} className=' fullSize' />
        </div>
        <div className={`plansza fullSize ${check === 'plansza_4' && 'visible'} `}>
          <img src={background_4} className=' fullSize' />
        </div>
        <Clicktag />
      </div>
    </div>
  );
};

export default App;
