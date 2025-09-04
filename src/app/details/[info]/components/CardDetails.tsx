"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { HiChevronLeft } from "react-icons/hi";
type CardProps = {
  image: string;
  tag: string;
  date: string;
  title: string;
  description: string;
  icon: string;
};

export default function CardDetails({
  image,
  tag,
  date,
  title,
  description,
  icon,
}: CardProps) {
  const router = useRouter();
  return (
    <div className="w-full md:max-w-5xl m-auto pb-10 z-70 px-4 ">
      <div className=" flex flex-col md:flex-row space-y-1  items-start  pt-10  m-auto pb-20 ">
        <button
          onClick={() => router.push("/details")}
          className="text-[14px] relative z-50 cursor-pointer left-4"
        >
          <HiChevronLeft size={16} className="inline -mt-[2px] text-gray-700" />
          Changelog
        </button>
        <div className="w-full h-90 max-w-3xl m-auto rounded-2xl overflow-hidden mb-4 bg-[#D8DFE5]  pt-10 pl-16  lg:pl-26 ">
          <Image
            src={image}
            alt={title}
            width={600}
            height={400}
            className="w-[100%] h-full object-cover rounded-xl rounded-r-none "
          />
        </div>
      </div>

      <div className="w-full flex flex-col items-center md:max-w-3xl m-auto">
        <Image
          src={icon}
          height={40}
          width={40}
          alt="icon"
          className="w-10 h-10 object-cover rounded-lg m-auto"
        />
        <div className="flex gap-6 mt-4  border-dashed border-gray-300  justify-center ">
          <span className="font-medium text-[14px] text-gray-700 ">{tag}</span>
          <span className="text-gray-700 text-[14px]"> {date}</span>
        </div>
        <h3 className="text-lg mt-2 font-semibold text-gray-900 text-[32px] ">
          {title}
        </h3>
        <p className="text-[0E1C29] text-[16px] mt-4 text-center pb-10 border-b-2 border-gray-400 border-dashed ">
          {description}
        </p>
      </div>
      <div className=" max-w-4xl mt-10 m-auto lg:pl-14 text-[#0E1C29] ">
        <div>
          <p className="text-[#0E1C29] text-[20px] lg:text-[24px] font-medium ">
            What&apos;s New?
          </p>
          <ul className="mt-6 list-disc list-inside ">
              <li className="text-[14px]">
                <span className="font-semibold">Enhanced Integrations:</span>{" "}
                Simplify your workflows with seamless integration capabilities.
              </li>
              <li className="text-[14px]">
              <span className="font-semibold">Live Data Sync:</span> Ensure
              real-time updates across all connected tools.
            </li>
          
          </ul>
        </div>
        <div className="mt-8">
          <p className="text-[#0E1C29] text-[20px] lg:text-[24px] font-medium ">
            Other updates
          </p>
          <ul className="mt-6 list-disc list-inside  ">
              <li className="text-[14px]">
               Introduced a notification system to alert you when usage limits are approaching.
            </li>
              <li className="text-[14px]">
                Improved dashboard UI for better usability and performance.
            </li>
          </ul>
        </div>
        <div className="mt-8">
          <p className="text-[#0E1C29] text-[20px] lg:text-[24px] font-medium ">
            Fixes
          </p>
          <ul className="mt-6 list-disc list-inside  ">
            
              <li className="text-[14px]">
              Fixed layout inconsistencies in mobile view.
            </li>
              <li className="text-[14px]">
              Resolved button hover state color mismatch.
            </li>
            
              <li className="text-[14px]">
                 Improved animation smoothness for interactive elements.
            </li>
            
              <li className="text-[14px]">
              Addressed minor bugs in the data syncing module.
            </li>
            
            
              <li className="text-[14px]">
               Enhanced accessibility for screen readers.
            </li>
         
          </ul>
        </div>
      </div>
    </div>
  );
}
