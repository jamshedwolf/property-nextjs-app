"use client";
import ClipLoader from "react-spinners/ClipLoader";
 const override = {
    display: "block",
    margin: "0 auto",
    borderColor: "#3B82F6", // blue-500
  };

export default function Loader() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <ClipLoader color="#3B82F6" size={150}   cssOverride={override} />
      {/* blue-500 => #3B82F6 */}
    </div>
  );
}