import React, { useState } from 'react'
import './home.scss'
import background from '../../assets/imgs/background.jpg'
import house from '../../assets/svgs/house.svg'
import room1 from '../../assets/svgs/room1.svg'
import res1 from '../../assets/svgs/res1.svg'
import res2 from '../../assets/svgs/res2.svg'
import res3 from '../../assets/svgs/res3.svg'
import gym from '../../assets/svgs/gym.svg'
import enter1 from '../../assets/svgs/enter1.svg'
import enter2 from '../../assets/svgs/enter2.svg'
import enter3 from '../../assets/svgs/enter3.svg'
import enter4 from '../../assets/svgs/enter4.svg'
import event from '../../assets/svgs/event.svg'
import { Col, Row } from 'antd'
import { Link } from 'react-router-dom'

import ganja1 from '../../assets/svgs/ganja1.svg'
import ganja2 from '../../assets/svgs/ganja2.svg'
import ganja3 from '../../assets/svgs/ganja3.svg'
import ganja4 from '../../assets/svgs/ganja4.svg'


const Home = () => {
  const [open, setOpen] = useState(false)
  return (
    <>
      <div className="home">
        <div className="text">
          <h1>Hacıkənd Hotel & Villas  </h1>
          <p>A place where natural beauty and tranquility reign.</p>
        </div>

      </div>
      <div className='enjoy'>
        <div className="text">
          <h1 className={`${open == true ? "active" : ""}`}>Overview</h1>
          <p>Located in the beautiful Hacıkənd settlement of Ganja city, surrounded by mountains and dense forests, Hacıkənd Hotel offers its guests a comfortable and luxurious retreat immersed in nature. <br />
            {!open && <button className='btn' onClick={() => setOpen(true)}>
              ...See more
            </button>}
          </p>
        </div>
        <br />
        <div className={`text ${open == true ? "openn" : ""}`}>
        
            <p>Enjoy a variety of flavors and unique tastes at our restaurants, known for their rich culinary options.</p>
            <br />
            <p>The pride of the hotel — our spa center — is a true haven of relaxation and rejuvenation.</p><br />
            <p>Thanks to special treatments that restore harmony between body and soul, you will experience deep inner peace and balance here.<br />
              {open && <button className='btn2' onClick={() => setOpen(false)}>
                See less
              </button>}
            </p>
          
        </div>
        <hr />
      </div> 
      <div className="photo">
        <img src={house} alt="" />
      </div>
      <div className="rooms">
        <div className="text">
          <h2>Rooms & Villas</h2>
          <p>Rest and relax in our most comfortable rooms</p>
        </div>
        <hr />
        <div className="boxes">
          <Row>
            <Col xs={24} sm={24} md={12} lg={8} xl={8}>
              <div className="box">
                <div className="img-box">
                  <img src={room1} alt="" />
                  <div className="overlay">
                    <h3>Suits</h3>
                  </div>
                </div>
                <h3>Premium Suite</h3>
                <p>You can see for yourself how the Perumnas cluster housing offers beautiful and.</p>
              </div>
            </Col>
            <Col xs={24} sm={24} md={12} lg={8} xl={8}>
              <div className="box">
                <div className="img-box">
                  <img src={room1} alt="" />
                  <div className="overlay">
                    <h3>Suits</h3>
                  </div>
                </div>
                <h3>Premium Suite</h3>
                <p>You can see for yourself how the Perumnas cluster housing offers beautiful and.</p>
              </div>
            </Col>
            <Col xs={24} sm={24} md={12} lg={8} xl={8}>
              <div className="box">
                <div className="img-box">
                  <img src={room1} alt="" />
                  <div className="overlay">
                    <h3>Suits</h3>
                  </div>
                </div>
                <h3>Premium Suite</h3>
                <p>You can see for yourself how the Perumnas cluster housing offers beautiful and.</p>
              </div>
            </Col>
          </Row>

        </div>
        <button><Link to="">Learn more</Link></button>
      </div>
      <div className="restaurant">
        <div className="left">
          <h3>Restaurant & Terrace</h3>
          <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.</p>
          <button>More details</button>
          <div className="img-box">
            <img src={res1} alt="" />
          </div>
        </div>
        <div className="right">
          <div className="img-box">
            <img src={res2} alt="" />
          </div>
          <div className="img-box">
            <img src={res3} alt="" />
          </div>
        </div>
      </div>
      <div className="gym">
        <h2>Lorem, ipsum</h2>
        <p>Located amidst nature within Hacıkənd Resort & Spa, Bənövşə Spa offers guests a complete sense of peace, comfort, and rejuvenation.</p>


        <button>Book now</button>
      </div>
      <div className="entertainment">
        <div className="text">
          <h1>Entertainment</h1>
          <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500</p>
        </div>
        <div className="boxes">
          <div className="top">
            <div className="box">
              <h3>Lorem ipsum </h3>
              <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has</p>
            </div>
            <div className="img-box">
              <img src={enter1} alt="" />
            </div>
            <div className="box">
              <h3>Lorem ipsum </h3>
              <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has</p>
            </div>
            <div className="img-box">
              <img src={enter2} alt="" />
            </div>
          </div>
          <div className="bottom">
            <div className="left">
              <div className="one">
                <div className="img-box">
                  <img src={enter3} alt="" />
                </div>
                <div className="box">
                  <h3>Lorem ipsum </h3>
                  <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has</p>
                </div>

              </div>
              <div className="two">
                <div className="box">
                  <h3>Lorem ipsum </h3>
                  <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has</p>
                </div>
              </div>
            </div>
            <div className="right">
              <div className="img-box">
                <img src={enter4} alt="" />
              </div>
            </div>
          </div>


        </div>

      </div>
      <div className="events">
        <div className="left">
          <h2>Events</h2>
          <p>Our halls with all the necessary facilities for conferences and meetings are at your disposal.</p>
          <button>More details</button>
        </div>
        <div className="right">
          <img src={event} alt="" />
        </div>
      </div>
      <div className="ganja">
        <div className="top">
          <h2>What to do in Ganja</h2>
          <span>You can walk in the beautiful nature of Safali, visit historical monuments, and discover its delicious cuisine.</span>
        </div>
        <div className="boxes">
          <div className="box">
            <div className="img-box">
              <img src={ganja1} alt="" />
            </div>
            <h3>NATURE WALK</h3>
            <p>You can see for yourself how the Perumnas cluster housing offers beautiful and.</p>
          </div>
          <div className="box">
            <div className="img-box">
              <img src={ganja2} alt="" />
            </div>
            <h3>Historical monuments</h3>
            <p>You can see for yourself how the Perumnas cluster housing offers beautiful and.</p>
          </div> <div className="box">
            <div className="img-box">
              <img src={ganja3} alt="" />
            </div>
            <h3>GRAPE FESTIVAL</h3>
            <p>You can see for yourself how the Perumnas cluster housing offers beautiful and.</p>
          </div> <div className="box">
            <div className="img-box">
              <img src={ganja4} alt="" />
            </div>
            <h3>Ganja theater</h3>
            <p>You can see for yourself how the Perumnas cluster housing offers beautiful and.</p>
          </div>
        </div>
      </div>
      <div className="map">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d24266.444657953398!2d46.312758710011316!3d40.51273632112086!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x403f410c68ee6b3f%3A0xcb90c4acb6331d75!2zSGFjxLFryZluZA!5e0!3m2!1saz!2saz!4v1756202627047!5m2!1saz!2saz"
          height={450}
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          style={{ width: '100%' }}
        />

      </div>
    
    </>
  )
}

export default Home