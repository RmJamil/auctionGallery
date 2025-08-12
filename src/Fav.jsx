import { FaHeart } from "react-icons/fa";
import './Tab.css';
const Fav = ({cart,visited,price,removeItem}) => {

   

        return (
        
            <div className='bidded'>
            <div className='side sidefav'> <div><FaHeart /></div> <span >Favourite Items</span></div>
            <div className={visited? 'noside':'sidei'}><h1>No Favourites yet</h1>
         
            <p>Click the heart icon on any item to add it to your favorites</p>
            </div>
                  
            <div className='side'>
                {
                    
                    cart.map(item=><div className='fav' key={item.id}>
                    
                       <img src={ item.image}/>
                    <div className='linep'>
                        <div className='line'>{item.title}</div>
                        <div className='line'>Price:   ${item.currentBidPrice}</div>
                        <div className='line'>Bids:  {item.bidsCount}</div>
                    </div>   
                    <div>
                        <button className='fbtn' onClick={()=>removeItem(item.id)}>x</button>
                        </div> 
                        </div>
                   
                    )
                }
            </div>

            <div className='total'>
                <div>
                Total bids Amount
                </div>
                <div className='pr'>$ {price} </div>
            </div>

       

        </div>
    );
};

export default Fav;