import React from 'react';
import Item from './Item.jsx';
import './Tab.css';

const Table = ({auctions,handleAdd,handlePrice,showToast}) => {

    return (
     
            
            <div className='bid'>
          
            
          <table>
              <thead>
              <tr>
  <th>Items</th>  
  <th>Current Bid</th>
  <th>Time Left</th>
  <th>Bid Now</th>
         </tr>
              </thead>

              <tbody>

              {
              auctions.map(auction=><Item key={auction.id} auction={auction}
                handleAdd={handleAdd} handlePrice={handlePrice} showToast={showToast}
                  ></Item>)
          }
              </tbody>

          
          </table>
            
    

      
          
      </div>
    );
};

export default Table;