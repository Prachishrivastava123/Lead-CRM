import { useState } from "react";
import SubHeading from "./SubHeading";
import Badge from "./Badge";
import first_img_tab from "../assets/1st_img_tab.png";
import second_img_tab from "../assets/2nd_img_tab.png";
import tab_head_img_1 from "../assets/tab_head_img_1.svg";
import tab_head_img_2 from "../assets/tab_head_img_2.svg";
import tab_head_img_3 from "../assets/tab_head_img_3.svg";
import tab_head_img_4 from "../assets/tab_head_img_4.svg";
import chavrgtarw from "../assets/chavrgtarw.svg";
import robot from "../assets/robot.png";
import tab_2nd_card_img from "../assets/tab_2nd_card_img.png";

const Tabs = () => {
  const [activeTab, setActiveTab] = useState(0);
  const tabsData = [
    {
      tabTitle: "CRM Data Enrichment",
      tabImg: tab_head_img_1,
      cards: [
        {
          type: "doubleImage",
          heading: "Here is how LeadCRM tackles that situation.",
          paragraph: "Try LeadCRM Data Enrichment",
          images: [first_img_tab, second_img_tab],
        },
        {
          type: "singleImage",
          heading:
            "If it does not work for you! Try our Advanced Waterfall Enrichment",
          paragraph: "This is the second card in Tab 1.",
          images: [tab_2nd_card_img],
        },
      ],
    },
    {
      tabTitle: "CRM Data Sync",
      tabImg: tab_head_img_2,
      cards: [
        {
          type: "doubleImage",
          heading: "Here is how LeadCRM tackles that situation.",
          paragraph: "Try LeadCRM Data Enrichment.",
          images: [first_img_tab, second_img_tab],
        },
        {
          type: "singleImage",
          heading: "Card 2 - Tab 2",
          images: ["/images/img2c.jpg"],
        },
      ],
    },
    {
      tabTitle: "Bulk Export & Enrichment",
      tabImg: tab_head_img_3,
      cards: [
        {
          type: "doubleImage",
          heading: "Here is how LeadCRM tackles that situation.",
          paragraph: "Try LeadCRM Data Enrichment",
          images: [first_img_tab, second_img_tab],
        },
        {
          type: "singleImage",
          heading: "Summary",
          paragraph: "Brief summary with a visual.",
          images: ["/images/img3c.jpg"],
        },
      ],
    },
    {
      tabTitle: "AI Productivity",
      tabImg: tab_head_img_4,
      cards: [
        {
          type: "doubleImage",
          heading: "Here is how LeadCRM tackles that situation.",
          paragraph: "Try LeadCRM Data Enrichment",
          images: [first_img_tab, second_img_tab],
        },
        {
          type: "singleImage",
          heading: (
            <>
              If it does not work for you! Try our{" "}
              <span className="text-success fw-bold">
                Advanced Waterfall Enrichment
                <img src={chavrgtarw} alt="chavrgtarw" className="ms-2" />
              </span>
            </>
          ),
          images: ["/images/img4c.jpg"],
        },
      ],
    },
  ];

  return (
    <>
      <div className="d-flex position-relative ">
        <SubHeading
          content="Complete LinkedIn Sales Solutions"
          style={{ textAlign: "center", width: "100%" }}
        />
        <img
          src={robot}
          alt="robot"
          className="position-absolute left-0 top-0"
        />
      </div>
      <p style={{marginBottom:"80px"}}>
        Everything you need for professional LinkedIn prospecting
      </p>
      <div className="tab-buttons">
        {tabsData.map((tab, index) => (
          <button
            key={index}
            className={`w-100 ${index === activeTab ? "active" : ""}`}
            onClick={() => setActiveTab(index)}
          >
            <img src={tab.tabImg} alt={`Tab ${index + 1} Icon`} />
            {tab.tabTitle}
          </button>
        ))}
      </div>
      <h4>
        It’s hard to find the accurate contact data for every prospect by
        <Badge badgecls="bg-danger ms-2">Incomplete Data</Badge>
      </h4>
      {/* Tab Content */}
      <div className="tab-content">
        <div className="row">
          {tabsData[activeTab].cards.map((card, idx) => (
            <div key={idx} className="col-md-6 d-flex">
              <div className="tab-card w-100">
                <h3>{card.heading}</h3>
                {card.paragraph && (
                  <p className="text-success fw-bold mb-0">
                    {card.paragraph}{" "}
                    <img src={chavrgtarw} alt="chavrgtarw" className="ms-2" />
                  </p>
                )}

                <div className="tab-card-images">
                  {/* Check if it's a single image or double image */}
                  {card.type === "doubleImage" ? (
                    <div className="row">
                      {card.images.map((img, i) => (
                        <div key={i} className="col-md-6 d-flex">
                          <img src={img} alt={`card-${idx}-img-${i}`} />
                        </div>
                      ))}
                    </div>
                  ) : (
                    // For single image, no row or col-md-6
                    <img src={card.images[0]} alt={`card-${idx}-single-img`} />
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default Tabs;
