

const CartItems = ({res}) => {
    console.log("cartItems");

    
    return (
        <div className="flex flex-row border-b-2 border-gray-400 my-3 p-3 justify-between w-[60%] mx-auto">
            <div className="flex flex-col gap-3 w-3/4 ">
              <h2 className="font-semibold text-md">
                {res.name} - ₹{res.price}
              </h2>
              <h2></h2>
              <p className="text-sm text-gray-600 ">{res.description}</p>
            </div>
            <div className="w-1/4 relative">
              <img src={res.image} />
            </div>
          </div>
    )
}

export default CartItems ;