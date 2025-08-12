import React from 'react';

const Hero = () => {
    return (
        <div
  className="hero h-[320px] flex"
  style={{
    backgroundImage: "url(https://i.postimg.cc/Vv91jhw9/Banner-min.jpg)",
  }}>
  <div className=""></div>
  <div className="hero-content text-neutral-content ml-20">
    <div className="max-w-md ">
      <h1 className="mb-5 text-5xl font-bold">Bid on Unique Items from Around the World</h1>
      <p className="mb-5">
      Discover rare collectibles, luxury goods, and vintage treasures in our curated auctions
      </p>
      <button className="btn btn-primary bg-white text-black border-none rounded-4xl w-40">Explore Auctions</button>
    </div>
  </div>
</div>
    );
};

export default Hero;