/* eslint-disable no-unused-vars */
import React, { useContext } from "react";
import { Context } from "../../main";
import { Link } from "react-router-dom";
import {FaFacebookF, FaYoutube, FaLinkedin} from 'react-icons/fa';
import {RiInstagramFill} from 'react-icons/ri';


const Footer = () => {
    const { isAuthorized } = useContext(Context);
    return(
        <footer className={isAuthorized ? "footerShow" : "footerHide"}>
      <div>&copy; All Rights Reserved By JobSeeking</div>
      <div>
        <Link to={"https://www.facebook.com/profile.php?id=100030535123397"} target="_blank" rel="noopener noreferrer" aria-label="Facebook">
          <FaFacebookF />
        </Link>
        <Link to={"https://www.youtube.com/@CodeWithZeeshu"} target="_blank" rel="noopener noreferrer" aria-label="YouTube">
          <FaYoutube />
        </Link>
        <Link to={"https://www.youtube.com/@CodeWithZeeshu"} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
          <FaLinkedin />
        </Link>
        <Link to={"https://www.instagram.com/z_4_zeeshuuu/"} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
          <RiInstagramFill />
        </Link>
      </div>
    </footer>
    )
    
}

export default Footer
