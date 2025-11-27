import React, { useContext } from "react";
import { CiStar } from "react-icons/ci";
import Shimmer from "./Shimmer";
import useContextvalue from "../utils/useContextvalue";
const ResContainer = ({ resObj }) => {
  const {Name} = useContext(useContextvalue);
  const {
    name,
    avgRating,
    totalRatingsString,
    cuisines,
    cloudinaryImageId,
    sla = {},
  } = resObj.info || {};
  const { slaString } = sla;

  return (
    <div className="w-full">
      <div className="flex flex-col gap-1 w-[305px] h-[335px] bg-gray-50 border border-gray-100 px-2 py-1 shadow-lg rounded-2xl cursor-pointer hover:border-gray-300 hover:shadow-gray-300">
        <div>
          <img
            className="w-[335px] h-[200px] rounded-lg shadow-md shadow-gray-400"
            src={
              "https://media-assets.swiggy.com/swiggy/image/upload/" +
              cloudinaryImageId
            }
            alt={name}
          />
        </div>
        <div className="font-sans-serif ">
          <h2 className="text-xl font-bold">{name}</h2>
          <div className="flex flex-row gap-1 items-center ">
            <div className="relative w-[24px] h-[24px] bg-green-500 rounded-full flex items-center justify-center overflow-hidden">
              <div className="w-[18px] h-[18px] bg-white rounded-full flex items-center justify-center">
                <CiStar className="text-green-500" size={20} />
              </div>
            </div>
            <div className="font-semibold">
              <h3>
                {avgRating || "N/A"} | {totalRatingsString} Votes
              </h3>
            </div>
          </div>
          <h4 className="text-sm font-semibold text-gray-400">
            {cuisines.join(" , ")}
          </h4>
          <h4 className="text-sm font-semibold text-gray-400">{slaString}</h4>
        </div>
      </div>
    </div>
  );
};
//Higher Order Component
// eslint-disable-next-line react-refresh/only-export-components, no-unused-vars
export const withFastDelivery = (ResContainer) => {
  return(props) => {
    return (
      <div className="relative">
        <h1 className="absolute bg-black p-2 text-white text-sm rounded-xl">Fast Delivery</h1>
        <ResContainer {...props}/>
      </div>
    )
  }
}
export default ResContainer;
