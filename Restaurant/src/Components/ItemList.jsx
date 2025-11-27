import { useDispatch } from "react-redux";
import { addItem } from "../../Redux/cartSlice";

const ItemList = ({ items }) => {
  const dispatch = useDispatch();
  const handleAdd = (res) => {
    dispatch(addItem(res));
  };
  return (
    <div>
      {items.map((res) => {
        return (
          <div className="flex flex-row border-b-2 border-gray-400 my-3 p-3 justify-between">
            <div className="flex flex-col gap-3 w-3/4 ">
              <h2 className="font-semibold text-md">
                {res.name} - ₹{res.price}
              </h2>
              <h2></h2>
              <p className="text-sm text-gray-600 ">{res.description}</p>
            </div>
            <div className="w-1/4 relative">
              <img src={res.image} />
              <button
                className="absolute -bottom-2  left-9 bg-white px-4 py-1  text-sm font-semibold text-green-800 rounded-lg shadow-sm shadow-green-200 cursor-pointer"
                onClick={() => handleAdd(res)}
              >
                Add+
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default ItemList;
