"use client"

import CardDetails from "./components/CardDetails";
import { motion } from "framer-motion";
import Image from "next/image";
import { usePathname } from "next/navigation";

const cardsData = [
  {
    icon: "/cardImage3.avif",
    image: "/chart1.avif",
    tag: "Announcement",
    date: "Nov 21, 2023",
    title: "Introducing Altar 1.0.7",
    description:
      "Altar 1.0.7 brings seamless new integrations, live data updates, and essential fixes to enhance your overall experience.",
  },
  {
    icon: "/cardImage2.avif",
    image: "/chart2.avif",
    tag: "Announcement",
    date: "Nov 21, 2023",
    title: "Introducing Altar 1.0.6",
    description:
      "Altar 1.0.6 introduces powerful new analytics tools and improved accessibility upgrades to refine your workflows.",
  },
  {
    icon: "/cardImage1.avif",
    image: "/chart3.avif",
    tag: "Changelog",
    date: "Nov 21, 2023",
    title: "Introducing Altar 1.0.5",
    description:
      "Altar 1.0.5 introduces enhanced integrations and optimizations to improve performance and your overall experience.",
  },
  {
    icon: "/cardImage4.avif",
    image: "/chart4.avif",
    tag: "Changelog",
    date: "Nov 21, 2023",
    title: "Introducing Altar 1.0.4",
    description:
      "Altar 1.0.4 brings improved stability and new features to enhance your workflows.",
  },
];

export default function Info() {
    const pathname: string = usePathname();
      const segments = pathname.split("/");
  const lastSegment = segments[segments.length - 1];
  const decoded = decodeURIComponent(lastSegment);
    
  
//   console.log("Decoded Param:", decoded);

  const data = cardsData.filter((item) => item.title === decoded);

  // console.log("data",data)


  return (
     <div
      style={{
        borderRadius: "inherit",
        
        backgroundColor: "#F0F8FFE6", // base color
        backgroundImage:
          'url("https://framerusercontent.com/images/6mcf62RlDfRfU61Yg5vb2pefpi4.png")',
        backgroundRepeat: "repeat",
        backgroundPosition: "left top",
        backgroundSize: "50px",
        backgroundBlendMode: "overlay", // ✅ ensures color + image both show
        border: 0,
        
      }}
      className="relative min-h-screen h-auto"
    >
      {/* Cloud Image in center */}
      <motion.div
        animate={{
          y: [0, -20, 0],
          x: [0, 10, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="hidden md:block absolute top-[23%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-8xl z-0"
      >
        <Image
          src="/cloud2.avif"
          alt="Cloud"
          className="opacity-50 filter brightness-0 invert"
          height={600}
          width={1550}
        />
      </motion.div>
       <div className="flex flex-col mx-2 sm:mx-10 z-50 opacity-100 pt-20">
        {data.map((card, idx) => (
          <CardDetails key={idx} {...card} />
        ))}
      </div>
    </div>
  );
}
