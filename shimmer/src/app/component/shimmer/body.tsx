"use client";
import React, { useEffect, useState } from "react";
import MemeCard from "./MemeCard";
import Shimmer from "./shimmer";

function Body() {
  const [memes, setMemes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true); // ✅ track loading state

  useEffect(() => {
    fetchMemes();
    window.addEventListener("scroll", handleInfinateScroll);

    return () => window.removeEventListener("scroll", handleInfinateScroll);
  }, []);

  const handleInfinateScroll = (): any => {
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 100) {
      fetchMemes();
    }
  };

  const fetchMemes = async (): Promise<void> => {
    try {
      setLoading(true);
      const response = await fetch(`https://meme-api.com/gimme/20`, {
        method: "GET",
      });
      const data = await response.json();
      setLoading(false);
      setMemes((memes) => [...memes, ...data.memes]);
      console.log("memes", memes);
    } catch (error) {
      console.error("error from client:", error);
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-wrap justify-center">
      {memes.map((item: any, i: number) => (
        <div key={i} className="m-2">
          <MemeCard memesData={item} />
        </div>
      ))}
      {loading && <Shimmer count={20} />}
    </div>
  );
}

export default Body;
