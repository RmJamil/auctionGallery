import React from 'react';

const Footer = () => {
    return (
        <footer className="footer footer-horizontal footer-center bg-white  p-10">
        <aside>
         
          <p className="font-bold">
          <a className="btn btn-ghost text-xl"><span className='na'>Auction</span> <span className='ng'>Gallery</span> </a>
            <br />
           
          </p>
          <div className='flex gap-16  text-xl'>
    <div>Bid.</div>
    <div>Win.</div>
    <div>Own.</div>
    
  </div>
          <div className='flex gap-24 '>
    <div>Home</div>
    <div>Auction</div>
    <div>Categories</div>
    <div>How to work</div>
  </div>
          <p> © {new Date().getFullYear()}  AuctionHub. All rights reserved.</p>
        </aside>
       
      </footer>
    );
};

export default Footer;