"use client";
import { motion } from "framer-motion";
import cloud from "../../../public/cloud.png";
import Image from "next/image";
import { Plus_Jakarta_Sans } from "next/font/google";
import { FiBookOpen } from "react-icons/fi";
import Card from "./Card";
import { useState } from "react";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta-sans",
});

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

function Changelog() {
  const [filter, setFilter] = useState("All Posts");

  // Filtered cards
  const filteredCards =
    filter === "All Posts"
      ? cardsData
      : cardsData.filter((card) => card.tag === filter);

  return (
    <div
      style={{
        borderRadius: "inherit",
        background: `
          #F0F8FFE6 url("https://framerusercontent.com/images/6mcf62RlDfRfU61Yg5vb2pefpi4.png")
          repeat left top / 18px
        `,
        border: 0,
      }}
      className="relative  h-auto  min-h-screen"
    >
      <div className="relative z-10 flex justify-center px-2 sm:px-6 lg:px-12 bg-[#F0F8FFE6]">
        {/* Background Image */}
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
          className="hidden md:block absolute top-10 left-1/2 -translate-x-1/2 w-full max-w-6xl"
        >
          <Image
            src={cloud}
            alt="Cloud"
            className="opacity-70 filter brightness-0 invert"
            height={600}
            width={1250}
          />
        </motion.div>

        <div className="pt-20 md:pt-30 w-full flex flex-col items-center max-w-6xl mx-auto relative">
          {/* Label */}
          <div className="w-fit px-3 py-1 rounded-3xl m-auto bg-[#F0F8FFE6] shadow-md border border-gray-300">
            <div className="flex items-center gap-2">
              <FiBookOpen size={14} />
              <p className="text-[14px]">Our Sayings</p>
            </div>
          </div>

          {/* Heading */}
          <h1
            className={`${plusJakarta.className} text-[36px] md:text-[44px] lg:text-[56px] text-[#0E1C29] text-center leading-tight  py-4`}
          >
            Fresh Takes & Updates
          </h1>

          {/* Subheading */}
          <p className="text-[16px] text-[#0E1C29] text-center mb-6 sm:mb-8 px-4">
            Stay informed with the latest feature rollouts, and insightful AI
            advancements.
          </p>

          {/* Filter Buttons */}
          <div className="bg-white mt-4 p-2 flex flex-wrap justify-center gap-3 sm:gap-4 mx-4 sm:mx-8 mb-8 rounded-md shadow-lg w-full max-w-[533px] ">
            {["All Posts", "Announcement", "Changelog"].map((btn) => (
              <button
                key={btn}
                onClick={() => setFilter(btn)}
                className={`px-4 sm:px-6 md:px-10 py-2 rounded-md text-sm  cursor-pointer ${
                  filter === btn ?  "bg-[#D8DFE5]" : ""
                }`}
              >
                {btn}
              </button>
            ))}
          </div>

          {/* Divider */}
          <div className="h-[2px] max-w-2xl mb-6 px-2 w-full bg-[#F0F8FFE6] border-b-[2px] border-dashed border-[rgba(94,120,143,0.5)]"></div>

          {/* Cards */}
          <div className="flex flex-col mx-2 sm:mx-10">
            {filteredCards.map((card, idx) => (
              <Card key={idx} {...card} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Changelog;


