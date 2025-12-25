import LeftSide from "@/components/LeftSide";
import RightSide from "@/components/RightSide";
import Image from "next/image";

export default function Home() {
  return (
    <div className="w-screen h-screen sm:flex ">

      <div className="w-full sm:w-[70%]  h-screen bg-black">
        <LeftSide />
      </div>
      <div className=" hidden sm:block  sm:w-[30%] h-full bg-green-500">
        <RightSide />
      </div>


    </div>
  );
}
