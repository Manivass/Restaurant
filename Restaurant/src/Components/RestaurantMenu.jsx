import { CiSearch } from "react-icons/ci";
import Shimmer from "./Shimmer";
import useRestaurantMenu from "../utils/useRestaurantMenu";
import RestaurantCategory from "./RestaurantCategory";
import { useState } from "react";
const RestaurantMenu = () => {
  const resInfo = useRestaurantMenu();
  const [showMenu, setShowMenu] = useState(null);
  if (resInfo.length === 0) {
    return (
      <div className="mt-10 w-11/12  relative">
        <div className="absolute left-35 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-14 ">
          {Array(8)
            .fill("")
            .map((_, index) => (
              <Shimmer key={index} />
            ))}
        </div>
      </div>
    );
  }
  return (
    <div className="w-6/11  mx-auto ">
      <div className="flex items-center bg-gray-100 rounded-full w-[368px] h-[45px] mx-auto p-2 border border-gray-400 mb-3 ">
        <CiSearch className="text-2xl text-gray-700 " />

        <input
          type="text"
          placeholder="Search..."
          className="bg-transparent outline-none px-2 w-full"
        />
      </div>

      {resInfo.map((res, index) => (
        <RestaurantCategory
          data={res}
          showValue={index === showMenu ? true : false}
          setShowMenu = {() => setShowMenu(index)}
        />
      ))}
    </div>
  );
};
export default RestaurantMenu;
