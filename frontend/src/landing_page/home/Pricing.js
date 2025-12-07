import React from 'react';

function Pricing () {
    return ( 
       <div className='container '>
        <div className='row'>
            <div className='col-6'>
                <h1 className='mb-3 fs-2'>Unbeatable pricing</h1>
                <p style={{width:"75%"}}>We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges.</p>
                <a className=' ' style={{textDecoration:"none"}} href=''>See pricing <i class="fa-solid fa-arrow-right"></i></a>
            </div>

            
            <div   className='col-6 d-flex justify-content-around '>
                <div className='mt-4'>
                <img src='\media\images\pricing0.svg' style={{width:"60%"}} ></img>
                <p className='text-muted' style={{position:"relative", width:"60px", Top:"0" ,bottom:"60px", left:"110px",fontSize:"10px" }}>Free account
                opening</p>
                </div>
                <div className='mt-4'>
                <img src='\media\images\pricing0.svg' style={{width:"60%"}} ></img>
                <p className='text-muted' style={{position:"relative", width:"100px", Top:"0" ,bottom:"60px", left:"110px",fontSize:"10px" }}>Free equity delivery
                and direct mutual funds</p>
                </div>

                <div className='mt-4'>
                <img src='media\images\other-trades.svg' style={{width:"60%",marginLeft:"50px"}} ></img>
                <p className='text-muted' style={{position:"relative", width:"60px", Top:"0" ,bottom:"70px", left:"185px",fontSize:"10px" }}>Intraday and
                F&O</p>
                </div>
            </div>
        </div>
       </div>
     );
}

export default Pricing ;