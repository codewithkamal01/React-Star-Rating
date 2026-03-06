import { useState } from "react";
import { FaStar } from "react-icons/fa";
function StarRating({ starCount = 5 }) {
  const [star, setStar] = useState();
  const [hover, setHover] = useState(0);

  return (
    <div className="flex flex-col items-center w-full p-5 h-screen">
      <h1 className="text-5xl font-bold  p-22 ">Give Rating!</h1>
      <div className="flex flex-row gap-0.5 text-3xl">
        {Array(starCount)
          .fill(0)
          .map((value, index) => {
            return (
              <FaStar
                key={index}
                onClick={() => setStar(index + 1)}
                onMouseEnter={() => setHover(index + 1)}
                onMouseLeave={() => setHover(0)}
                className={
                  (hover == 0 && index < star) || index < hover
                    ? "fill-yellow-300"
                    : ""
                }
              />
            );
          })}
      </div>
    </div>
  );
}

export default StarRating;
