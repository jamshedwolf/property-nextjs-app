import React from 'react'
import properties from '@/properties.json'
import PropertyCard from './Propertycard'
import Link from 'next/link'



function HomeProperties() {

    const recentProperties=properties.slice(0,3)
  return (
    <div className="">
        <p className="text-2xl md:text-4xl flex p-4 text-blue-500 font-bold items-center justify-center  ">Recent Properties</p>
     <div className="grid grid-cols-1 md:grid-cols-3 lg:p-5  gap-6">

        
      {recentProperties.length === 0 ? (
        <p>No properties Found</p>
      ) : (
        recentProperties.map((prop) => (
          <PropertyCard key={prop._id} property={prop} />
        ))
      )}
    </div>

    <section
    className='flex items-center justify-center items-center  '
    >
<Link className='' href='properties' >
<button className='flex items-center justify-center px-8 p-4 hover:bg-blue-600 bg-blue-500 text-white rounded-lg '>View all Properties</button>
</Link>

    </section>
    </div>
    
  )
}

export default HomeProperties