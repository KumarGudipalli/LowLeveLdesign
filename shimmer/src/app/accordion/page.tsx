"use client";
import React, { ReactHTMLElement, useState } from "react";
import ProtectedLayout from "../protected/layout";
import { accordionData } from "../utils/accordionData";
import AccordionItem from "./accordionItem";
type AccordionType = {
  header: string;
  text: string;
};
function Accordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  return (
    <ProtectedLayout>
      <div className="w-[600px] m-auto mt-5">
        {accordionData.map((item: AccordionType, index: number) => (
          <AccordionItem
            key={index}
            text={item.text}
            header={item.header}
            isOpen={openIndex === index ? true : false}
            setIsOpen={() => {
              openIndex === index ? setOpenIndex(null) : setOpenIndex(index);
            }}
          />
        ))}
      </div>
    </ProtectedLayout>
  );
}

export default Accordion;
