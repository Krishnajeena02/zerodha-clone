import React from 'react';

function Hero () {
    return ( 
      <div className='container p-5 mb-5'>
        <div className='row text-center'>
            <img className='mb-5' src='../media/images/homeHero.png' alt='hero image'></img>

            <h1 className='mt-5'>Invest in everything</h1>
            <p className='mt-4 fs-2'>Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.</p>
            <button className='p-2 mt-4 mb-5 fs-5 btn btn-primary' style={{width:"20%", margin:"0 auto"}}>Sign up for free</button>
        </div>
      </div>
     );
};

export default Hero;