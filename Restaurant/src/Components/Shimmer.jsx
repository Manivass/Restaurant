import React from "react";

const Shimmer = () => {
  return (
    <div className="w-full">
      <div className="flex flex-col gap-1 w-[305px] h-[325px] bg-gray-50 border border-gray-100 px-2 py-1 shadow-lg rounded-2xl cursor-pointer hover:border-gray-300 hover:shadow-gray-300">
        <div>
          <div className="w-[285px] h-[200px] rounded-lg shadow-md shadow-gray-400  bg-gray-200" />
        </div>
      <div className="font-sans-serif mt-[7px]">
        <h2 className="text-xl font-bold bg-gray-200 w-[120px] h-[25px]"></h2>
        <div className="flex flex-row gap-1 items-center mt-2">
          <div className="relative w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden">
            <div className="w-[18px] h-[18px] bg-white rounded-full flex items-center justify-center">
            </div>
          </div>
          <div className="font-semibold ">
            <h3 className="bg-gray-200 w-[80px] h-[25px]">
              {} 
            </h3>
          </div>
        </div>
        <h4 className="text-sm font-semibold text-gray-400 bg-gray-200 w-[65px] h-[25px] mt-[8px]">
          {}
        </h4>
        <h4 className="text-sm font-semibold text-gray-400 bg-gray-500">{}</h4>
      </div>
    </div>
    </div>
  );
};

export default Shimmer;
