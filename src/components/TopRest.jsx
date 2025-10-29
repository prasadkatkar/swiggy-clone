import { FaArrowLeft, FaArrowRight } from "react-icons/fa6";
export function TopRest() {
  return (
    <div className="max-w-[1200px] mx-auto">
      <div className="flex justify-between mt-5 items-center">
        <div className="font-bold text-[20px]">
          Top Restaurent Chains In Jodhpur
        </div>
        <div className="flex gap-2">
          <div className="cursor-pointer flex items-center justify-center w-[30px] h-[30px] bg-[#e2e2e7] rounded-full">
            <FaArrowLeft />
          </div>
          <div className="cursor-pointer flex items-center justify-center w-[30px] h-[30px] bg-[#e2e2e7] rounded-full">
            <FaArrowRight />
          </div>
        </div>
      </div>
    </div>
  );
}
