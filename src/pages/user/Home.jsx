import React, { useState, useEffect } from "react";
import Searchbar from "../../components/Searchbar.jsx";
import Item from "../../components/Item.jsx";
import { Link } from "react-router-dom";
import BuildingIcon from "../../components/Icons/BuildingIcon.jsx";
import ContactIcon from "../../components/Icons/ContactIcon.jsx";

const   Home = () => {
  const [entries, setEntries] = useState([]);

  useEffect(() => {
    fetch("/data.json")
      .then((res) => {
        if (!res.ok) throw new Error("Missing data.json");
        return res.json();
      })
      .then(setEntries)
      .catch(() => setEntries([]));
  }, []);

  return (
    <div className="min-h-screen w-full bg-[#F6F7F8] px-2">
      <h1 className="text-[1.5rem] font-bold text-dark pl-4 pt-[54.14px]">
        Welcome, Student!
      </h1>
      <Searchbar />

      <div className="flex gap-4 py-3 px-2">
        <Link
          to="/buildings"
          className="flex flex-col items-center justify-center h-40 bg-[#E7F2FE] w-full rounded-2xl p-6 my-3 gap-5"
        >
          <div className="bg-[#137FEC] size-12 rounded-full flex items-center justify-center">
            <BuildingIcon />
          </div>
          <p className="font-bold text-center text-[0.9rem]">Find Building</p>
        </Link>
        <Link
          to="/buildings"
          className="flex flex-col items-center justify-center h-40 bg-[#FEF5E9] w-full rounded-2xl p-6 my-3 gap-5"
        >
          <div className="bg-[#F8B449] size-12 rounded-full flex items-center justify-center">
            <ContactIcon/>
          </div>
          <p className="font-bold text-center text-[0.9rem]">Find Lecturer</p>
        </Link>
      </div>

      <h3 className="text-dark font-bold text-lg p-4">Recent</h3>
      <div className="flex flex-col gap-4  pl-4 pr-4">
        {entries.map((entry) => (
          <Item key={entry.id} item={entry} />
        ))}
      </div>
    </div>
  );
};

export default Home;
