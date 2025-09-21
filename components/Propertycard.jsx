"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  FaBed,
  FaBath,
  FaRulerCombined,
  FaMoneyBill,
  FaMapMarkerAlt,
} from "react-icons/fa";

function PropertyCard({ property }) {

  const { rates } = property;
  function formatPrice(rates) {
    if (rates.monthly) {
      return `$${rates.monthly.toLocaleString()}/mo`;
    }
    if (rates.weekly) {
      return `$${rates.weekly.toLocaleString()}/wk`;
    }
    if (rates.nightly) {
      return `$${rates.nightly.toLocaleString()}/night`;
    }
    return "N/A";
  }



  return (
    <div className="rounded-xl shadow-md relative">
      {/* Property Image */}
      <Image
        src={`/properties/${property.images[0]}`}
        alt={property.name}
        className="w-full h-auto rounded-t-xl"
        width={600}
        height={400}
        sizes="100vw"
      />

      <div className="p-4">
        {/* Type & Title */}
        <div className="text-left md:text-center lg:text-left mb-6">
          <div className="text-gray-600">{property.type}</div>
          <h3 className="text-xl font-bold">{property.name}</h3>
        </div>

        {/* Price Tag */}
        <h3 className="absolute top-[10px] right-[10px] bg-white px-4 py-2 rounded-lg text-blue-500 font-bold text-right md:text-center lg:text-right">
          {property.rates.monthly
            ? `$${property.rates.monthly.toLocaleString()}/mo`
            : property.rates.weekly
              ? `$${property.rates.weekly.toLocaleString()}/wk`
              : property.rates.nightly
                ? `$${property.rates.nightly.toLocaleString()}/night`
                : "N/A"}
        </h3>

        {/* Beds / Baths / Size */}
        <div className="flex justify-center gap-4 text-gray-500 mb-4">
          <p className="flex items-center gap-1">
            <FaBed /> {property.beds}
            <span className="md:hidden lg:inline"> Beds</span>
          </p>
          <p className="flex items-center gap-1">
            <FaBath /> {property.baths}
            <span className="md:hidden lg:inline"> Baths</span>
          </p>
          <p className="flex items-center gap-1">
            <FaRulerCombined /> {property.square_feet.toLocaleString()}
            <span className="md:hidden lg:inline"> sqft</span>
          </p>
        </div>

        {/* Payment Options */}
        <div className="flex justify-center gap-4 text-green-900 text-sm mb-4">
          {property.rates.weekly && (
            <p className="flex items-center gap-1">
              <FaMoneyBill /> Weekly
            </p>
          )}
          {property.rates.monthly && (
            <p className="flex items-center gap-1">
              <FaMoneyBill /> Monthly
            </p>
          )}
          {property.rates.nightly && (
            <p className="flex items-center gap-1">
              <FaMoneyBill /> Nightly
            </p>
          )}
        </div>

        <div className="border border-gray-100 mb-5"></div>

        {/* Location & Details Button */}
        <div className="flex flex-col lg:flex-row justify-between mb-4">
          <div className="flex items-center gap-2 mb-4 lg:mb-0">
            <FaMapMarkerAlt className="text-lg text-orange-700" />
            <span className="text-orange-700">
              {property.location.city}, {property.location.state}
            </span>
          </div>
          <Link
            href={`/properties/${property._id}`}
            className="h-[36px] bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-center text-sm"
          >
            Details
          </Link>
        </div>
      </div>
    </div>
  );
}

export default PropertyCard;
