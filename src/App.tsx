/*"use client";
import { useState } from "react";
import bearGif from "./assets/cute.gif";

export default function Page() {
  const [noCount, setNoCount] = useState(0);
  const [yesPressed, setYesPressed] = useState(false);
  const yesButtonSize = noCount * 20 + 16;

  const handleNoClick = () => {
    setNoCount(noCount + 1);
  };
 const phrases = [
      "No",
      "Are you sure?",
      "What if I asked really nicely?",
      "Pretty please",
      "With a chocolate cake on top",
      "What about a brownie fudge",
      "PLEASE POOKIE",
      "But :*(",
      "I am going to die",
      "Yep im dead",
      "please babe",
      ":((((",
      "PRETTY PLEASE",
      "NOT ALLOWED :(",
    ];
  const getNoButtonText = () => {
   
    
    return phrases[Math.min(noCount, phrases.length - 1)];
  };
let isNoButtonVisible = noCount < phrases.length - 1;
  return (
    <div className="-mt-16 flex h-screen flex-col items-center justify-center bg-pink-200">
      {yesPressed ? (
        <>
          <img src="https://media.tenor.com/gUiu1zyxfzYAAAAi/bear-kiss-bear-kisses.gif" />
          <div className="my-4 text-4xl font-bold">WOOOOOO!!! Thank you pookie!! ;))</div>
        </>
      ) : (
        <>
          <img
            className="h-[200px]"
            src={bearGif}
          />
          <h1 className="my-4 text-4xl">Will you be my Valentine?</h1>
          <div className="flex items-center">
            <button
              className={`mr-4 rounded bg-green-500 px-4 py-2 font-bold text-white hover:bg-green-700`}
              style={{ fontSize: yesButtonSize }}
              onClick={() => setYesPressed(true)}
            >
              Yes
            </button>
            {isNoButtonVisible && (
            <button
              onClick={handleNoClick}
              className=" rounded bg-red-500 px-4 py-2 font-bold text-white hover:bg-red-700"
            >
              {noCount === 0 ? "No" : getNoButtonText()}
            </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}
*/
"use client";
import { useState, useEffect } from "react";
import bearGif from "./assets/cute.gif";
import img1 from "./assets/1.jpeg";
import img2 from "./assets/2.jpeg";
import img3 from "./assets/3.jpeg";
export default function Page() {
  const [noCount, setNoCount] = useState(0);
  const [yesPressed, setYesPressed] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  const yesButtonSize = noCount * 14 + 16;

  const handleNoClick = () => {
    setNoCount(noCount + 1);
  };

  const phrases = [
    "No",
    "Are you sure?",
    "What if I asked really nicely?",
    "Pretty please",
    "With a chocolate cake on top",
    "What about a brownie fudge",
    "PLEASE POOKIE",
    "But :*(",
    "I am going to die",
    "Yep im dead",
    "please babe",
    ":((((",
    "PRETTY PLEASE",
    "NOT ALLOWED :(",
  ];

  const slides = [
    {
      image: img1,
      text: "As a Doctor ! 💕",
    },
    {
      image: img2,
      text: "As a Content Creator ✨",
      
    }
  ];

  useEffect(() => {
    if (!yesPressed) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [yesPressed]);

  const getNoButtonText = () => {
    return phrases[Math.min(noCount, phrases.length - 1)];
  };

  let isNoButtonVisible = noCount < phrases.length - 1;

  return (
    <div className="-mt-16 flex h-screen flex-col items-center justify-center bg-pink-200 px-4 text-center">

      {yesPressed ? (
        <>
          <img
            className="h-[160px] mb-3"
            src="https://media.tenor.com/gUiu1zyxfzYAAAAi/bear-kiss-bear-kisses.gif"
            alt="celebration"
          />

          <div className="my-4 text-2xl font-bold">
            WOOOOOO!!! Thank you pookie!! ;))

          </div>
          <strong>
            May You Shine !!!
          </strong>
          <br>
          </br>
          {/* Carousel */}
          <div className="relative w-[300px] h-[300px] overflow-hidden rounded-xl shadow-xl">

            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{
                transform: `translateX(-${currentSlide * 100}%)`,
              }}
            >
              {slides.map((slide, index) => (
                <div
                  key={index}
                  className="relative w-[300px] h-[300px] flex-shrink-0"
                >
                  <img
                    src={slide.image}
                    className="w-full h-full object-cover"
                    alt="May you shine !!"
                  />

                  {/* Text Overlay */}
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center px-4">
                    <p className="text-white text-xl font-semibold">
                      {slide.text}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      ) : (
        <>
           <img
            className="h-[160px]"
            src={bearGif}
          />

          <h1 className="my-4 text-3xl">
            Will you be my Valentine?
          </h1>

          <div className="flex items-center">
            <button
              className="mr-4 rounded bg-green-500 px-4 py-2 font-bold text-white hover:bg-green-700"
              style={{ fontSize: yesButtonSize }}
              onClick={() => setYesPressed(true)}
            >
              Yes
            </button>

            {isNoButtonVisible && (
              <button
                onClick={handleNoClick}
                className="rounded bg-red-500 px-4 py-2 font-bold text-white hover:bg-red-700"
              >
                {noCount === 0 ? "No" : getNoButtonText()}
              </button>
            )}
          </div>
        </>
      )}
    </div>
  );
}
