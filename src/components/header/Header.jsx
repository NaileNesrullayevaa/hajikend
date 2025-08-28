import React, { useState } from 'react'
import './header.scss'
import menur from '../../assets/imgs/menu.png'
import icon from '../../assets/imgs/icon.png'
import sun from '../../assets/imgs/sun.png'
import arrow from '../../assets/imgs/arrow.png'
import world from '../../assets/imgs/world.png'
import close from '../../assets/svgs/close.svg'
import instagram from '../../assets/svgs/instagram.svg'
import facebook from '../../assets/svgs/facebook.svg'
import linkedIn from '../../assets/svgs/link.svg'
import youtube from '../../assets/svgs/youtube.svg'
const Header = () => {
  const [menu, setMenu] = useState(false)

  const [isScroll, setIsScroll] = useState(false)
  const handleScroll = () => {
    window.scrollY > 50 ? setIsScroll(true) : setIsScroll(false)
  }
  window.addEventListener('scroll', handleScroll)


  return (
    <>
      <header className={`header ${menu ? 'closeHeader' : ""}`}>
        <div className={`boxes ${isScroll ? 'active' : ""}`}>
          <div className="left">
            <button onClick={() => setMenu(true)}><img src={menur} alt="" /></button>
            <p>Menu</p>
          </div>
          <div className="middle">
            <img src={icon} alt="" />
          </div>
          <div className="right">
            <span>28 C</span>
            <img className='sun' src={sun} alt="" />
            <hr />
            <div className="box">
              <img src={world} alt="" />
              <select name="" id="">
                <option value="">En</option>
                <option value="">Az</option>
                <option value="">Ru</option>
              </select>
            </div>

            {/* <button>Book Now <img src={arrow} alt="" /></button> */}
          </div>
        </div>

      </header>
      <div className={`mobile ${menu ? 'openMobile' : ""}`}>
        <div className='mobile_content'>
          <div className="boxes">
            <div className="left">
              <button onClick={() => setMenu(false)}><img src={close} alt="" /></button>
              <p>Menu</p>
            </div>
            <div className="middle">
              <img src="https://demo.globalsystems.az/storage/uploads/Logo/images/P1hisjGoENCC1v4ysQBE1752494908.png" alt="" />
            </div>
            <div className="right">
              <h1>dfg</h1>
            </div>
          </div>
          <div className="main">
            <ul>
              <li>Menyu</li>
              <li>Umumi baxis</li>
              <li>Otaqlar Ve Villalar</li>
              <li>Restoranlar</li>
              <li>Spa</li>
              <li>Eylence</li>
              <li>Konfrans zali</li>
              <li>Qaleriya</li>
              <li>Bizimle elaqe</li>
            </ul>
          </div>
          <div className="footer">
            <ul>
              <li><img src={instagram} alt="" /></li>
              <li><img src={facebook} alt="" /></li>
              <li><img src={linkedIn} alt="" /></li>
              <li><img src={youtube} alt="" /></li>

            </ul>
            <p>HAJIKEND, GANJA, AZ00000</p>
          </div>
        </div>
      </div>
    </>


  )
}

export default Header