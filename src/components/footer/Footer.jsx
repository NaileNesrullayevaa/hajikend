import React from 'react'
import './footer.scss'
import logo from '../../assets/svgs/logo.svg'
import youtube from '../../assets/svgs/youtube.svg'
import instagram from '../../assets/svgs/instagram.svg'
import facebook from '../../assets/svgs/facebook.svg'
import linked from '../../assets/svgs/link.svg'
const Footer = () => {
    return (
        <div>
            <div className="footer">
                <div className="boxes">
                    <div className="top">
                        <div className="left">
                            <img src={logo} alt="" />
                            <span>HAJIKEND, GANJA.
                                AZ00000</span>
                            <ul>
                                <li><a href=""><img src={instagram} alt="" /></a></li>
                                <li><a href=""><img src={facebook} alt="" /></a></li>
                                <li><a href=""><img src={linked} alt="" /></a></li>
                                <li><a href=""><img src={youtube} alt="" /></a></li>

                            </ul>
                        </div>
                        <div className="middle">
                            <ul>
                                <li><a href="">Overview</a></li>
                                <li><a href="">Rooms & cottages</a> </li>
                                <li><a href="">Dining</a></li>
                                <li><a href="">Spa & wellness</a></li>
                            </ul>
                        </div>
                        <div className="right">
                            <ul>
                                <li><a href="">Entertaiment</a></li>
                                <li><a href="">Conference 7 events</a></li>
                                <li><a href="">Contact us</a></li>
                            </ul>
                        </div>
                    </div>
                    <hr />
                    <div className="bottom">
                        <span>@2025 HAJIKEND. All rights reserved</span>

                    </div>
                </div>
            </div>
        </div>
    )
}

export default Footer