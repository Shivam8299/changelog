"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { useRouter } from "next/navigation";

type CardProps = {
  image: string;
  tag: string;
  date: string;
  title: string;
  description: string;
  icon:string;
};

export default function Card({
  image,
  tag,
  date,
  title,
  description,
  icon,
}: CardProps) { 
  const router = useRouter()
  return (
        <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      viewport={{ once: true }}
      className="bg-[#F6FBFF]  shadow-lg rounded-xl md:rounded-2xl p-4 md:max-w-2xl w-full md:mx-auto my-6 relative overflow-hidden mb-4 "
      onClick={()=>router.push(`/details/${title}`)}
    >
      {/* Card Image */}
      <div className="w-full h-58 rounded-xl overflow-hidden mb-4 bg-[#D8DFE5] pt-5 lg:pt-10 pl-5 lg:pl-10 ">
        <Image
          src={image}
          alt={title}
          width={800}
          height={300}
          className="w-[100%] h-full object-cover rounded-tl-xl"
        />
      </div>

      {/* Tag + Date */}
      <div className="flex items-center gap-4 mb-2">
        <Image 
        src={icon} 
        height={40} 
        width={40} 
        alt="icon" 
        className="w-10 h-10 object-cover rounded-lg"
        />
        <div className="flex flex-col pl-4 border-dashed border-l-2 border-gray-300  ">
        <span className="font-medium text-[16px] text-gray-700 ">{tag}</span>
        <span className="text-gray-700 text-[14px]">{date}</span>
        </div>
      </div>

      {/* Title */}
      <h3 className="text-lg font-semibold text-gray-900 text-[16px]">{title}</h3>

      {/* Description */}
      <p className="text-[0E1C29] text-[14px] mt-4">{description}</p>
    </motion.div>
  );
}

