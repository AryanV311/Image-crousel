import { useState } from "react";
import data from "./data.json";

let DATA_LENGTH = data.length;
console.log("length", DATA_LENGTH);
const ImageCarousel = () => {
  const [activeIndexImage, setActiveIndexImage] = useState(0);

  const handlePrevImage = () => {
    console.log("prev Clicked");
    setActiveIndexImage(
      !activeIndexImage ? DATA_LENGTH - 1 : activeIndexImage - 1
    );
  };

  const handleNextImage = () => {
    console.log("clicked", activeIndexImage + 1);
    setActiveIndexImage((activeIndexImage + 1) % DATA_LENGTH);
  };
  return (
    <>
      <div className="container">
        <button onClick={handlePrevImage} className="prev">
          {" "}
          {" < "}
        </button>
        <img src={data[activeIndexImage].url} alt="" />
        <button onClick={handleNextImage}>{" > "}</button>
      </div>
    </>
  );
};

export default ImageCarousel;
