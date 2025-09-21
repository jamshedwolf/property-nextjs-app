import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Infoboxes from "@/components/Infoboxes";
import HomeProperties from "@/components/HomeProperties";

export default function Home() {
  return (
    <div className="">

  <Hero/>
  <Infoboxes/>
  <HomeProperties/>

     
    </div>
  );
}

