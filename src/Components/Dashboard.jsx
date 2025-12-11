import React, { useEffect } from 'react'
import Products from './Products'
import Search from './Search'

const Dashboard = () => {

  useEffect(() => {
  }
    , [])

  return (
    <div className='max-w-[1550px] mx-auto p-4'>
      <div className="flex flex-col md:flex-row justify-between bg-opacity-75">
        <h1 className='text-4xl mt-14 mx-10 px-4 p-2 bg-purple-200 rounded-xl bg-opacity-75'>My Dashboard</h1>
        <Search />
      </div>
      <Products />
    </div>
  )
}

export default Dashboard
