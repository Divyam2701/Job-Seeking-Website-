/* eslint-disable no-unused-vars */

import React from 'react';
import {Link} from "react-router-dom";


const NotFound = () => {
  return (
    
    <section className='page notfound'>
          <div className="content">
            <img src="/notfound.png" alt="404 - page not found illustration" />
            <Link to={'/'}>RETURN TO HOME PAGE</Link>
          </div>
    </section>
      

  )
}

export default NotFound;
