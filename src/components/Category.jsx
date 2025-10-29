import { useState } from "react";
import { FaArrowLeft, FaArrowRight } from "react-icons/fa6";
export function Category() {
  const [slide, setSlide] = useState(0);

  function prevSlide() {
    setSlide(slide + 3);
  }
  function nextSlide() {
    setSlide(slide - 3);
  }
  const categoryImg = [
    {
      img: "Category/Appam.png",
    },
    {
      img: "Category/Biryani.png",
    },
    {
      img: "Category/Bonda.png",
    },
    {
      img: "Category/Cake.png",
    },
    {
      img: "Category/Chole.png",
    },
    {
      img: "Category/Coffee.png",
    },
    {
      img: "Category/Dhokla.png",
    },
    {
      img: "Category/Dosa.png",
    },
    {
      img: "Category/Idli.png",
    },
    {
      img: "Category/Juice.png",
    },
    {
      img: "Category/Kachori.png",
    },
    {
      img: "Category/Omelette.png",
    },
    {
      img: "Category/Pancake.png",
    },
    {
      img: "Category/Paratha.png",
    },
    {
      img: "Category/Poha.png",
    },
    {
      img: "Category/Poori.png",
    },
    {
      img: "Category/Salad.png",
    },
    {
      img: "Category/Tea.png",
    },
    {
      img: "Category/Upma.png",
    },
    {
      img: "Category/Vada.png",
    },
  ];

  return (
    <div className="max-w-[1200px] mx-auto">
      <div className="flex justify-between mt-5 items-center">
        <div className="font-bold text-[20px]">Whats On Your Mind?</div>
        <div className="flex gap-2">
          <div
            className="cursor-pointer flex items-center justify-center w-[30px] h-[30px] bg-[#e2e2e7] rounded-full"
            onClick={prevSlide}
          >
            <FaArrowLeft />
          </div>
          <div
            className="cursor-pointer flex items-center justify-center w-[30px] h-[30px] bg-[#e2e2e7] rounded-full"
            onClick={nextSlide}
          >
            <FaArrowRight />
          </div>
        </div>
      </div>
      <div className=" flex overflow-hidden">
        {categoryImg.map((categoryImg, index) => {
          return (
            <div
              key={index}
              className="w-[150px] shrink-0"
              style={{
                transform: `translateX(-${slide * 100}%)`,
              }}
            >
              <img src={categoryImg.img} alt="" />
            </div>
          );
        })}
      </div>
      <hr className="my-6 border-[1px]" />
    </div>
  );
}
