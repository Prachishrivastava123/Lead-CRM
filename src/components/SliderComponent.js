import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import Card from "./Cards";
import test_img1 from "../assets/test_img1.png";
import test_img2 from "../assets/test_img2.png";
import test_img3 from "../assets/test_img3.png";
import SubHeading from "./SubHeading";

// Custom Arrow Components
const NextArrow = ({ className, onClick }) => (
  <div className={className} onClick={onClick} style={{ right: -15 }} />
);

const PrevArrow = ({ className, onClick }) => (
  <div className={className} onClick={onClick} style={{ left: -15 }} />
);

const SliderComponent = () => {
  const settings = {
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: true,
    nextArrow: <NextArrow />,
    prevArrow: <PrevArrow />,
    // centerMode: true,
    responsive: [
      {
        breakpoint: 575,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          arrows: true,
          centerMode: true,
        },
      },
    ],
  };

  const slideData = [
    {
      paragraph:
        "“Reliable Data Sync I’ve only had to refresh the extension a couple of times. The multi-contact enrichment is still a huge plus, and support is very responsive.“",
      userImage: test_img1,
      userName: "David Fincher",
    },
    {
      paragraph:
        "My experience with LeadCRM has been excellent. It has streamlined my workflow, improved lead tracking, and made follow-ups more efficient. The responsive customer support is a big plus. Highly recommend it for reliable lead management!”",
      userImage: test_img2,
      userName: "Lillian Williams",
    },
    {
      paragraph:
        "“Reliable Data Sync I’ve only had to refresh the extension a couple of times. The multi-contact enrichment is still a huge plus, and support is very responsive.“",
      userImage: test_img3,
      userName: "Michael",
    },
    {
      paragraph:
        "“Reliable Data Sync I’ve only had to refresh the extension a couple of times. The multi-contact enrichment is still a huge plus, and support is very responsive.“",
      userImage: test_img1,
      userName: "David Fincher",
    },
  ];

  return (
    <section className="slider-section">
      <div className="container position-relative">
        <SubHeading
          clsname="subhead mb-5 text-start"
          content="What people are saying about LeadCRM"
        />
        <Slider {...settings}>
          {slideData.map((data, index) => (
            <div key={index}>
              <Card
                paragraph={data.paragraph}
                userImage={data.userImage}
                userName={data.userName}
              />
            </div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default SliderComponent;
