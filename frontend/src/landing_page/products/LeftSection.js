import React from 'react';
function LeftSection({imageURL,productName,productDescription,tryDemo, learnMore, googlePlay, appStore}) {
    return (                                 
        <div className='container ps-5  mt-5'>
<div className='row   ' >
    <div className='col-md-5 ps-5'>
<img src={imageURL} className='p-3'></img>

    </div>
    <div className='col-2'></div>
    <div className='col-md-5 p-5  ' style={{marginTop:"30px" }}>
<h1>{productName}</h1>
<p style={{width:"360px"}}>{productDescription}</p>
<div className='mb-3 '>
    {tryDemo &&(
<a href={tryDemo} style={{textDecoration:"none", marginRight:"20px"}}> {tryDemo==="Coin"?"Coin":"Try Demo"} <i class="fa-solid fa-arrow-right"></i> </a> )}
{learnMore &&(
<a href={learnMore} style={{textDecoration:"none",marginLeft:"50px"}}>Learn More <i class="fa-solid fa-arrow-right"></i></a> )}
</div>
<div className='mt-2'>
<a href={googlePlay}><img src='media/images/googlePlayBadge.svg'></img></a>

<a href={appStore} style={{marginLeft:"20px"}}><img src='media/images/appStoreBadge.svg'></img></a>
</div>
    </div>
</div>
        </div>
     );
}

export default LeftSection;