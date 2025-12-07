import React from 'react';
function RightSection({ imageURL, productName, productDescription, tryDemo }) {
    return (
        <div className='container   mt-5 ps-5'>
            <div className='row   ' >
                <div className='col-md-6 p-5 mt-5  ' style={{ marginTop: "30px" }}>
                    <h1>{productName}</h1>
                    <p style={{ width: "360px" }}>{productDescription}</p>
                    <div className='mb-4 '>
                        {tryDemo && (
                            <a href={tryDemo} style={{ textDecoration: "none", marginRight: "20px" }}> {tryDemo === "Learn more" ? "Learn more" : "Kite Connect"} <i class="fa-solid fa-arrow-right"></i> </a>)}
                    </div>
                </div>


            <div className='col-md-6 d-flex ' style={{marginTop:"-80px"}}>
                <img src={imageURL} style={{width:"550px"}} className='image-fluid  ' ></img>
            </div>
            </div>
        </div>
    );
}

export default RightSection;