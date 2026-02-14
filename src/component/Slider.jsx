

import React from 'react'
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { Link } from 'react-router-dom';

const MySlider = (props) => {
  console.log(props.arr);

  const settings = {
    dots: false,
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    speed: 3000,
    autoplaySpeed: 0,
    cssEase: "linear",
  };

  return (
    <div className='w-[90%] mx-auto'>
      {/* <h1>this is a slider component</h1> */}

      <Slider {...settings}>
        {/* {props.arr.map((ele, i) => (
          <div key={i} className='flex  justify-center items-center'>
            <img  src={ele.thumbnail} className="mx-auto" alt="" />
            <h3 className="text-center ">{ele.title}</h3>
          </div>
        ))}   */}

        {/* abb hme aimage pe click ke laptop or mobile pe to view kw page pe aye aor detail dhike  */}

         {props.arr.map((ele, i) => (
          <Link to={'/view'} state={ele} key={i} className='flex  justify-center items-center'>
            <img  src={ele.thumbnail} className="mx-auto" alt="" />
            <h3 className="text-center ">{ele.title}</h3>
          </Link>
        ))}
      </Slider>
    </div>
  );
};

export default MySlider;
