"use client";
import { setLanguage } from "@/redux/RootReducers/langReducer";
import { AppDispatch } from "@/redux/store";
import Link from "next/link";
import React, { useState } from "react";
import { useDispatch } from "react-redux";

function Header() {
  const dispatch = useDispatch<AppDispatch>();

  const handleLangChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    dispatch(setLanguage(e.target.value));
  };
  return (
    <nav className="w-full  flex  justify-between items-center mt-0 -mx-1 py-4 px-4 bg-blue-200 text-amber-400 sticky top-0  ">
      <div>
        <h1>MEMES ADDA</h1>
      </div>
      <div className="flex items-center gap-3 px-2">
        <ul className="flex  justify-between flex-wrap gap-2 ">
          <Link href="/home">
            <li className="hover:text-amber-600 hover:cursor-pointer ">Home</li>
          </Link>
          <Link href="/about">
            <li className="hover:text-amber-600 hover:cursor-pointer ">
              About
            </li>
          </Link>
          <Link href="/accordion">
            <li className="hover:text-amber-600 hover:cursor-pointer ">
              Accordion
            </li>
          </Link>
          <Link href="/login">
            <li className="hover:text-amber-600 hover:cursor-pointer ">
              Login
            </li>
          </Link>
        </ul>
        <div>
          <select
            onChange={(e: React.ChangeEvent<HTMLSelectElement>) =>
              handleLangChange(e)
            }
            className="hover:text-amber-600 hover:cursor-pointer"
          >
            <option value="eng">English</option>
            <option value="tel">Telugu</option>
            <option value="rus">Russian</option>
            <option value="fre">French</option>
          </select>
        </div>
      </div>
    </nav>
  );
}

export default Header;
