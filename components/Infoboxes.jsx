"use client"

import Link from 'next/link'
import React from 'react'
import Infobox from './Infobox'

function Infoboxes() {
  return (
       <section>
      <div className="container-xl lg:container ma-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 rounded-lg">
         <Infobox
            title="For Renters"
            description="Find your dream rental property. Bookmark properties and contact owners."
            href="/properties"
            buttonText="Browse Properties"
            bgColor="bg-gray-100"
            buttonColor="bg-black"
            buttonHover="hover:bg-gray-700"
          />
         <Infobox
            title="For Property Owners"
            description="List your peoperties and reach potiential tenants. rent as air bnb or longterm"
            href="/properties/add"
            buttonText="Add Property"
            bgColor="bg-blue-100"
            buttonColor="bg-blue-500"
            buttonHover="hover:bg-blue-700"
          />


       
          

        
        </div>
      </div>
    </section>
  )
}

export default Infoboxes