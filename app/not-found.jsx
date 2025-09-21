import React from "react";
import { FaExclamationTriangle } from "react-icons/fa";

function NotFound() {
  return (
    <section className="bg-blue-50 min-h-screen flex-grow flex items-center">
      <div className="container m-auto max-w-2xl py-24">
        <div className="bg-white px-6 py-24 mb-4 shadow-md rounded-md border m-4 md:m-0">
          {/* Icon */}
          <div className="flex justify-center">
            <FaExclamationTriangle className="text-yellow-400 text-8xl" />
          </div>

          {/* Text */}
          <div className="text-center">
            <h1 className="text-3xl font-bold mt-4 mb-2">Page Not Found</h1>
            <p className="text-gray-500 text-xl mb-10">
              The page you are looking for does not exist.
            </p>

            {/* Button */}
            <a
              href="/"
              className="bg-blue-700 hover:bg-blue-800 text-white font-bold py-4 px-6 rounded"
            >
              Go Home
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default NotFound;
