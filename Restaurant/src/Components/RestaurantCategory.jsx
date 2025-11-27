import ItemList from "./ItemList";

const RestaurantCategory = ({ data ,showValue ,setShowMenu}) => {

  const handleClick = () => {
    setShowMenu()
  };
  return (
    <div className="w-[70%]   mx-auto">
      <div
        className=" flex flex-col gap-1 bg-gray-100 rounded-lg shadow-lg shadow-gray-200 my-5 p-3"
        onClick={handleClick}
      >
        <div className="flex flex-row justify-between  p-1  cursor-pointer  rounded-t-lg">
          <h2 className="text-gray-900 font-bold text-lg">
            {data.title} - ({data.meals.length})
          </h2>
          <p>{showValue ? "⬆️" : "⬇️"}</p>
        </div>
        {showValue && <ItemList items={data.meals} />}
      </div>
    </div>
  );
};
export default RestaurantCategory;
//
