import React, { useContext, useEffect, useState } from "react";
import ResContainer, { withFastDelivery } from "./ResContainer";
import Shimmer from "./Shimmer";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";
import useContextvalue from "../utils/useContextvalue";
const Body = () => {
  const [hotels, setHotels] = useState([]);
  const [listofRestuarent, setListofRestaurent] = useState([]);
  const [search, setSearch] = useState("");
  const onlineStatus = useOnlineStatus();
  const FastDelivery = withFastDelivery(ResContainer);
  const { Name, setNewName } = useContext(useContextvalue);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const Data = await fetch(
      "https://www.swiggy.com/dapi/restaurants/list/v5?lat=11.6631865&lng=78.1446849&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING"
    );
    const response = await Data.json();
    setListofRestaurent(
      response.data.cards[1].card.card.gridElements.infoWithStyle.restaurants
    );
    setHotels(
      response.data.cards[1].card.card.gridElements.infoWithStyle.restaurants
    );
    console.log(
      response.data.cards[1].card.card.gridElements.infoWithStyle.restaurants
    );
  };
  if (!onlineStatus) return <h1 className="text-2xl font-semibold text-blue-800">You Are Offline</h1>;
  if (listofRestuarent.length === 0) {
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
    <div className=" mt-2 h-auto">
      <div className="ml-[25px] flex flex-row gap-5">
        <input
          className="w-[252px] h-[42px] bg-gray-100 outline-gray-200 p-4"
          type="text"
          placeholder="Enter The Food"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
          }}
        />
        <button
          className="ml-5 bg-green-400 text-white px-3 py-2 text-sm rounded-lg cursor-pointer "
          onClick={() => {
            if (search.length === 0) {
              setListofRestaurent(hotels);
            } else {
              const filtered = listofRestuarent.filter((res) =>
                res?.info?.name?.toLowerCase().includes(search.toLowerCase())
              );
              setListofRestaurent(filtered);
            }
          }}
        >
          Search
        </button>
        <div className="flex flex-row gap-2 ">
          <h2 className="translate-y-2 text-green-950 font-semibold">
            Name :{" "}
          </h2>
          <input
            className="w-[252px] h-[42px] bg-gray-100 outline-gray-200 p-4"
            type="text"
            value={Name}
            onChange={(e) => setNewName(e.target.value)}
          />
        </div>
      </div>
      <div className="container mt-5 mx-auto h-auto ">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-20 ">
          {listofRestuarent?.map((restaurent) => (
            <Link key={restaurent.info.id} to="/restaurant/123">
              {" "}
              {restaurent.info.sla.deliveryTime < 25 ? (
                <ResContainer resObj={restaurent} />
              ) : (
                <FastDelivery resObj={restaurent} />
              )}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Body;
