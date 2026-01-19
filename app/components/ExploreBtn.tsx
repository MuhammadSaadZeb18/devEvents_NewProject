"use client";
import Image from "next/image";
const ExploreBtn = () => {
  return (
    <button type="button" id="explore-btn" className="mt-7 mx-auto">
      <a href="#events">Explore events</a>
      <Image
        src="icons/arrow-down.svg"
        alt="arrowdown"
        width={24}
        height={24}
        className="ml-4"
      />
    </button>
  );
};

export default ExploreBtn;
