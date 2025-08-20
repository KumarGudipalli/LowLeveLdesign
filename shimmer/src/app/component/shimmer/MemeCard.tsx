import React from "react";
type MemesProps = {
  memesData: {
    title: string;
    url: string;
    author: string;
  };
};
function MemeCard({ memesData }: MemesProps) {
  const { title, url, author } = memesData;

  return (
    <div className="p-5 m-6 border border-b rounded-lg" >
      <img src={url} className="h-64 w-64" alt="memo" />
      <p>{author}</p>
    </div>
  );
}

export default MemeCard;
