import HeaderTop from "../../components/header/headerTop/HeaderTop";
import HeaderMidle from "../../components/header/headerMidle/HeaderMidle";
import HeaderBottom from "../../components/header/headerBottom/HeaderBottom";
import NewVersionBanner from "../../components/header/newVersionBanner/NewVersionBanner";
import { useState } from "react";

const Header = ({ color }) => {
  const [menuChange, setmenuChange] = useState(true);

  return (
    <header>
      <NewVersionBanner />
      <HeaderTop setmenuChange={setmenuChange} color={color} />
      <HeaderMidle color={color} />
      <HeaderBottom
        menuChange={menuChange}
        setmenuChange={setmenuChange}
        color={color}
      />
    </header>
  );
};

export default Header;
