import React from "react";
import { ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Beaker } from "lucide-react";
import navigation from "../assets/navigation.svg";
const Item = ({ item }) => {

  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/route/${item.id}`, {
      state: { item },
    });
  };
  return (
    <button
      onClick={handleClick}
      className="flex items-center justify-between  rounded-xl p-3 pr-10 bg-white h-18 hover:cursor-pointer"
    >
      <div className="flex gap-2 items-center">
        <div className="bg-[#E7F2FD] w-12 h-12 flex items-center justify-center">
          <Beaker className="text-[#137FEC] w-6 h-6"/>
        </div>
        <p className="font-medium">{item?.title}</p>
      </div>
      <span className="">
        <img src={navigation} alt="navigation" />
      </span>
    </button>
  );
};

export default Item;
