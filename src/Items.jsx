import React, { use,useState } from 'react';
import Item from './Item.jsx';
import Table from './Table.jsx';
import Fav from './Fav.jsx';
import './Tab.css';
import Navbar from './Navbar.jsx';
import Hero from './hero.jsx';
import Footer from './Footer.jsx';


const Items = ({auctionPromise,showToast}) => {
    const auctions= use(auctionPromise);

    const [visited,setVisited]=useState(false);
    const [cart,setCart]=useState([]);   
    const [price,setPrice]=useState(0); 
    console.log(cart);
    
        const removeItem=(id)=>{
            const remCart=cart.filter(bid=>bid.id!==id);
            console.log(remCart);
            setCart(remCart);
            if(cart.length==1){
              setVisited(false);
            }
        cart.map(pc=>{
          if(pc.id==id){
            const val=parseInt(pc.currentBidPrice);
            setPrice(p=>p-val);
          }
        })
         
            
        }

        
 const handleAdd=(auction)=>{
      console.log(auction);
      const newCart=[...cart,auction];
      setCart(newCart);
      setVisited(true);
          }

       
          const handlePrice=(auction)=>{
            const val=parseInt(auction.currentBidPrice);
               setPrice(p=>p+val);
               }
          

    return (
      <div>
<Navbar></Navbar>
<Hero></Hero>

<div className='cont'>
    
    <div className='left'>
  <Table auctions={auctions} handleAdd={handleAdd} handlePrice={handlePrice} showToast={showToast}></Table>
    </div>

    <div className='right'>
      <Fav cart={cart} visited={visited} price={price} removeItem={removeItem} ></Fav>
    </div>

  </div>

  <Footer></Footer>
      </div>
      
    );
};

export default Items;