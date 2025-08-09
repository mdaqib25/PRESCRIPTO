// we can access the common logic from this file

import { createContext } from "react";
import { doctors } from "../assets/assets";

export const AppContext = createContext();

// create context provider function

const AppContextProvider = (props) => {
  const currencySymbol = "$";
  // add one variable with the name value it will be one object so whatever add in this value object we can access that in any component.
  const value = {
    doctors,
    currencySymbol,
  };
  return (
    <AppContext.Provider value={value}>{props.children}</AppContext.Provider>
  );
};
export default AppContextProvider;
