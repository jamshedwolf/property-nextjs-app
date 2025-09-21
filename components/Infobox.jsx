"use client";

import React from "react";
import Link from "next/link";

function Infobox({ title, description, href, buttonText, bgColor, buttonColor, buttonHover }) {
  return (
    <div className={`${bgColor} p-6 rounded-lg shadow-md`}>
      <h2 className="text-2xl font-bold">{title}</h2>
      <p className="mt-2 mb-4 text-gray-800">{description}</p>
      <Link
        href={href}
        className={`inline-block ${buttonColor} text-white rounded-lg px-4 py-2 ${buttonHover}`}
      >
        {buttonText}
      </Link>
    </div>
  );
}

export default Infobox;
