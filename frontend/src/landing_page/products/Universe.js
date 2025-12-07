import React from 'react';
function Universe() {
    return ( 
    
    <div className='container mt-5'>
        <div className='row text-center'>
            <h1>The Zerodha Universe</h1>
            <p>Extend your trading and investment experience even further with our partner platforms</p>

            <div className='col-4 p-3 mt-5 '>
                <img style={{width:"200px"}}  src='media/images/smallcaseLogo.png'></img>
                <p className='text-small text-muted mt-3 ' style={{width:"280px", marginLeft:"55px"}}>Our asset management venture
that is creating simple and transparent index
funds to help you save for your goals.</p>
            </div>
            <div className='col-4 p-3 mt-5'>
                <img style={{width:"200px"}} src='media\images\sensibullLogo.svg'></img>
                <p className='text-small text-muted mt-3' style={{width:"280px", marginLeft:"55px"}}>
                Options trading platform that lets you
create strategies, analyze positions, and examine
data points like open interest, FII/DII, and more.
                </p>
            </div>
            <div className='col-4 p-3 mt-5'>
            <img style={{width:"200px"}} src='media\images\streakLogo.png'></img>
            <p className='text-small text-muted mt-3' style={{width:"280px", marginLeft:"55px"}}>
            Investment research platform
that offers detailed insights on stocks,
sectors, supply chains, and more.
            </p>
            </div>
            <div className='col-4 p-3 mt-5'>
            <img style={{width:"200px"}} src='media\images\zerodhaFundhouse.png'></img>
            <p className='text-small text-muted mt-3'  style={{width:"280px", marginLeft:"55px"}}>
            Investment research platform
that offers detailed insights on stocks,
sectors, supply chains, and more.
            </p>
            </div>
            <div className='col-4 p-3 mt-5'>
            <img style={{width:"200px"}} src='media\images\goldenpiLogo.png'></img>
            <p className='text-small text-muted mt-3' style={{width:"280px", marginLeft:"55px"}}>
            Investment research platform
that offers detailed insights on stocks,
sectors, supply chains, and more.
            </p>
            </div>
            <div className='col-4 p-3 mt-5'>
            <img style={{width:"145px"}} src='media\images\dittoLogo.png'></img>
            <p className='text-small text-muted mt-3' style={{width:"280px", marginLeft:"55px"}}>
            Investment research platform
that offers detailed insights on stocks,
sectors, supply chains, and more.
            </p>
            </div>
            <button className='p-2 mt-4 mb-5 fs-5 btn btn-primary' style={{width:"16%", margin:"0 auto"}}>Sign up for free</button>

        </div>
    </div>

);
}

export default Universe;