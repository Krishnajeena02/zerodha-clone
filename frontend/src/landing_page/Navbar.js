import React from 'react';
import { Link } from 'react-router-dom';

function Navbar () {
    return ( 
        <nav style={{backgroundColor:"#fff"}} class="navbar navbar-expand-lg border-bottom" >
            <div className='container p-2'>
  <Link class="navbar-brand" to="/">
    <img style={{width:"25%"}} src='media/images/logo.svg'></img>
  </Link>
  <button class="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
    <span class="navbar-toggler-icon"></span>
  </button>

  <div class="collapse navbar-collapse" id="navbarSupportedContent">
                                                                        
    <form class="form-inline my-2 my-lg-0">
    <ul class="navbar-nav mr-auto">
      <li class="nav-item ">
        <Link class="nav-link active" to="/signup">Signup</Link>
      </li>
      <li class="nav-item ">
        <Link class="nav-link active" to="/about">About</Link>
      </li>
      <li class="nav-item ">
        <Link class="nav-link active" to="/product">Product</Link>
      </li>
      <li class="nav-item ">
        <Link class="nav-link active" to="/pricing">Pricing</Link>
      </li>
      <li class="nav-item ">
        <Link class="nav-link active" to="/support">Support</Link>
      </li>
    </ul>
    </form>
  </div>
  </div>
</nav>
     );
}

export default Navbar ;