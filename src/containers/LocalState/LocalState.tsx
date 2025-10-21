import React, { createContext, useState, useContext, useEffect } from "react";
import { parse as parseQs } from "qs";
import { productData, services } from "../../CreateOrder/orderData";
const stateContext = createContext({});
const LocalState = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);
  const [cartSubItems, setCartSubItems] = useState([]);
  const [selectedService, setSelectedService] = useState(services[0].id);
  const [selectedSubService, setSubSelectedService] = useState(null);
  const [openProductForm, setOpenProductForm] = useState(false);
  const [selectedCategory, setSelectedCategroy] = useState(productData[0]);
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [openNav, setOpenNav] = React.useState<boolean>(false);

  const handleOpenNav = (value: boolean) => {
    setOpenNav(value);
  };

  const handleAnchor = (value) =>{
    setAnchorEl(value)
  }

  const handleSetOrder = (data: any) => {
    setCartItems(data);
    localStorage.setItem("cartItems", JSON.stringify(data));
  };
  const handleOpenProductForm = (data: boolean) => {
    setOpenProductForm(data);
  };

  const handleSetSelectedService = (data: any) => {
    setSelectedService(data);
  };
  const handleSetSelectedSubService = (data: any) => {
    setSubSelectedService(data);
  };
  const handleCategory = item => {
    setSelectedCategroy(item);
  };
  useEffect(() => {
    const qs = parseQs(location.search.substr(1));
    const service = qs?.service;
    const subService = qs?.subService;

    if (service) {
      const findSelectedService: any = services?.find(
        item => item?.id === service
      );
      setSelectedService(findSelectedService?.id);

      if (subService) {
        const findSelectedSubService: any = findSelectedService?.children?.find(
          item => item?.id === subService
        );
        setSubSelectedService(findSelectedSubService?.id);
      }
    }
  }, []);

  return (
    <stateContext.Provider
      value={{
        openNav,
        handleOpenNav,
        cartItems,
        handleSetOrder,
        cartSubItems,
        selectedService,
        selectedSubService,
        openProductForm,
        handleOpenProductForm,
        handleSetSelectedService,
        handleSetSelectedSubService,
        selectedCategory,
        handleCategory,
        handleAnchor,
        anchorEl
      }}
    >
      {children}
    </stateContext.Provider>
  );
};

export const useLocalState = () => {
  return useContext(stateContext);
};

export default LocalState;
