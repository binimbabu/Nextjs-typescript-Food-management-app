"use client";

import React, { useEffect, useState } from "react";
import beefBurgerImg from "../../public/images/beef-burger.jpg";
import burgerImg from "../../public/images/burger.jpg";
import curryImg from "../../public/images/curry.jpg";
import dumplingsImg from "../../public/images/dumplings.jpg";
import macNCheeseImg from "../../public/images/macncheese.jpg";
import pizzaImg from "../../public/images/pizza.jpg";
import schnitzelImg from "../../public/images/schnitzel.jpg";
import tomatoSaladImg from "../../public/images/tomato-salad.jpg";
import vegetableThaliImg from "../../public/images/vegetable-thali.jpg";
import classes from "./image-slideshow.module.css";
import Image from "next/image";

const ImageSlideShow: React.FC<any> = ({}) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const images = [
    { image: beefBurgerImg, alt: "A delicious beef burger" },
    { image: burgerImg, alt: "A delicious burger" },
    { image: curryImg, alt: "A delicious curry" },
    { image: dumplingsImg, alt: "A delicious dumplings" },
    { image: macNCheeseImg, alt: "A delicious mac and Cheese" },
    { image: schnitzelImg, alt: "A delicious schnitzel" },
    { image: pizzaImg, alt: "A delicious pizza" },
    { image: tomatoSaladImg, alt: "A delicious tomato salad" },
    { image: vegetableThaliImg, alt: "A delicious vegetable thali" },
  ];

  useEffect(() => {
    const intreval = setInterval(() => {
      setCurrentImageIndex((prevIndex) =>
        prevIndex < images.length ? prevIndex + 1 : 0,
      );
    }, 5000);
    return () => {
      clearInterval(intreval);
    };
  }, []);

  return (
    <div className={classes.slideshow}>
      {images.map((image, index) => (
        <Image
          src={image.image}
          key={index}
          alt={image.alt}
          className={index === currentImageIndex ? classes.active : ""}
        />
      ))}
    </div>
  );
};

export default ImageSlideShow;