"use client";
import React, { useEffect, useState } from "react";
import ProtectedLayout from "../protected/layout";
import { languageData } from "../utils/langConfig";
import { useSelector } from "react-redux";
import { RootState } from "../../redux/store";

type LangItem = {
  title: string;
  description: string;
};

type LangData = {
  data: LangItem[];
};

export default function AboutPage() {
  const lang = useSelector((state: RootState) => state.language.lang);

  const [langData, setLangData] = useState<LangData | null>(null);

  useEffect(() => {
    const selected = languageData.find((item) => item.language === lang);
    if (selected) {
      setLangData(selected);
    }
  }, [lang]);

  return (
    <ProtectedLayout>
      {langData?.data?.map((item, index) => (
        <div
          key={index}
          className="text-start flex gap-2 p-5 flex-col w-full items-baseline"
        >
          <h1 className="font-bold text-2xl w-[200px] text-gray-900">
            {item.title}
          </h1>
          <p className="font-medium w-full text-gray-700">{item.description}</p>
        </div>
      ))}
    </ProtectedLayout>
  );
}
