"use client";

import React from "react";
type AccordionProps = {
  text: string;
  header: string;
  isOpen: boolean;
  setIsOpen: () => void | null;
};
function AccordionItem({ text, header, isOpen, setIsOpen }: AccordionProps) {
  return (
    <div className="flex flex-col align-center  gap-1 m-2 ">
      <button
        onClick={setIsOpen}
        className="bg-slate-200 text-xl cursor-pointer  py-2 px-2 flex justify-between w-full align-center items-center font-bold"
      >
        {header}
        <span
          className={` transform transition-transform duration-300 ${
            isOpen ? "rotate-180" : "rotate-90"
          }`}
        >
          {" "}
          +
        </span>
      </button>
      {isOpen && (
        <div className="transition-all duration-500 ease-in-out">{text}</div>
      )}
    </div>
  );
}

export default AccordionItem;
