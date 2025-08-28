import React from 'react'
import MainLayout from '../components/layout/MainLayout'
import { Route, Routes } from 'react-router-dom'
import Restaurant from '../pages/restaurant/Restaurant'
import Home from '../components/home/Home'

const MyRouter = () => {
    return (
        <Routes>
            <Route path="/" element={<MainLayout />}>
                <Route path='' element={<Home />} />
                <Route path='restaurant' element={<Restaurant />} />
            </Route>
        </Routes>
    )
}

export default MyRouter