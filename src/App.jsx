import { Suspense } from 'react';
import './App.css'
import Items from './Items.jsx';

import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const fetchAuction= async () =>{
  const res = await fetch ('blog.json');
  return res.json();
}

function App() {

  const showToast = (auction) => {
    console.log(auction.title)
    toast(`${auction.title} is added`, {
      autoClose: 3000 // 20,000 ms = 20 seconds
    });
  };



  
  const auctionPromise=fetchAuction();
  return (
    <>
     <div>
     <ToastContainer />
     <Suspense fallback={ <h3> data is loading</h3>}>
     <Items auctionPromise={auctionPromise} showToast={showToast}></Items>
    
     </Suspense>
   
     </div>
    </>
  )
}

export default App
