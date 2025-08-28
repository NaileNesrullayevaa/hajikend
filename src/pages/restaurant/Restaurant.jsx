import React from 'react'
import './restaurant.scss'
import restaurant from '../../assets/svgs/restaurant/restaurant.svg'
import lobi from '../../assets/svgs/restaurant/lobi.svg'
import { SwiperSlide, Swiper} from 'swiper/react'
import { Navigation } from 'swiper/modules' 
import 'swiper/css/navigation'
import 'swiper/css';
const Restaurant = () => {
    return (
        <>
            <div className='restaurant_page'>
                <div className='restoran_content'>
                    <h1>Restaurants</h1>
                    <hr />
                </div>
            </div>
            <div className="lobi">
                <div className="text">
                    <h1>Exquisite selection of restaurants</h1>
                    <p>Dishes crafted from the finest ingredients showcase the best of both local and international culinary traditions.</p>
                </div>
                <div className="img-box">
                    <img src={lobi} alt="" />
                </div>
            </div>
            <div className="photo">
                <img src="https://demo.globalsystems.az/storage/uploads/sections/10/section2/5QmBa5fJhdRpeyZKO3KCjzSywGiD92xiCPmB9YUF.jpg" alt="" />
            </div>
            <div className="restaurants">
                <h1>Restaurants</h1>
                <div className="img-box">
                    <Swiper
                        modules={[Navigation]}
                        navigation
                        >
                        <SwiperSlide><img src="https://demo.globalsystems.az/storage/uploads/kidsRestaurant/gallery/fC4UU4LaJE1hXpuqGYYA1753810486.jpg" alt="" /></SwiperSlide>
                        <SwiperSlide><img src="https://demo.globalsystems.az/storage/uploads/kidsRestaurant/gallery/ml4gMYdMKXHNxvj3xb7G4fNgivgZReDgzscU532g.jpg" alt="" /></SwiperSlide>
                        <SwiperSlide><img src="https://demo.globalsystems.az/storage/uploads/kidsRestaurant/gallery/SN54Z5ZrimM5tQHXcXcBpplegmDygtzMljBLZqq9.jpg" alt="" /></SwiperSlide>
                        <SwiperSlide><img src="https://demo.globalsystems.az/storage/uploads/kidsRestaurant/gallery/TtdjA5ejMeBJqO7bTH0O81chuAvzybpGefrMCDDT.jpg" alt="" /></SwiperSlide>
                        <SwiperSlide><img src="https://demo.globalsystems.az/storage/uploads/kidsRestaurant/gallery/LXcXWzWtOALDk5au0rkelkrkFXcTm3K9wo2LW7iw.jpg" alt="" /></SwiperSlide>
                        {/* <SwiperSlide><h1>helo</h1></SwiperSlide> */}
                        <button><img src="" alt="" /></button>

                    </Swiper>
                </div>
                <div className="text-box">

                </div>
            </div>
        </>

    )
}

export default Restaurant