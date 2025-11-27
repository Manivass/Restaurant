import React from "react";
import { useDispatch, useSelector } from "react-redux";
import ItemList from "./ItemList";
import CartItems from "./CartItems";
import { clearCart } from "../../Redux/cartSlice";

const Cart = () => {
  const dispatch = useDispatch();
  const handleClear = () => {
    dispatch(clearCart());
  }
  const cartItems = useSelector((store) => store.cart.items);
  return (
    <div className="w-[70%] mx-auto  h-auto p-4 ">
      <h2 className="text-2xl font-bold text-center ">Cart</h2>
      <button className="text-xs border p-2 my-2 bg-black text-white rounded-lg mx-119 w-[105px] cursor-pointer" onClick={handleClear}>Clear Button</button>
      {cartItems.map((items) => (
        <CartItems  res ={items}/>
      ))}
      
    </div>
  );
};

export default Cart;
