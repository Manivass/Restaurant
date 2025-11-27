import { useEffect, useState } from "react";

const useRestaurantMenu = () => {
  const [menu, setMenu] = useState([]);
  useEffect(() => {
    fetchItems();
  }, []);
  const fetchItems = async() => {
    const data = await fetch("http://localhost:4000/categories");
    const response =await data.json() ;
    setMenu(response);
  }
  return menu;
};
export default useRestaurantMenu;
