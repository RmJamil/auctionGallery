
import { FaHeart } from "react-icons/fa";
import './Tab.css';
import React, { useState } from 'react';


const Item = ({auction,handleAdd,handlePrice,showToast}) => {

    const [visited,setVisited]=useState(false);
    const {title,image,currentBidPrice,timeLeft}=auction;

    const handleVisited=(event)=>{
        event.preventDefault();
        event.target.classList.add('love');
        event.target.classList.remove('nobid');
        handlePrice(auction);
        setVisited(true);
        handleAdd(auction);
        showToast(auction);
       
    }
    
    return (
   
       

                <tr>
                   <td className='thumb'><div className='timg'><img src={image}/></div><div className='title'>{title}</div> </td>
                  <td>$ {currentBidPrice}</td>
                   <td>{timeLeft}</td>
                   <td><button disabled={visited}  className='butt' ><FaHeart onClick={(event)=>handleVisited(event)} className={`nobid ${visited? '': 'big'}`}  /></button></td>
         
                </tr>
            
    );
};

export default Item;