import linkedinbio from "../assets/linkedinbio.png";
import flowimg from "../assets/flowimg.png";
import redcross from "../assets/redcross.svg";
import scndimg1 from "../assets/scndimg1.svg";
import scndimg2 from "../assets/scndimg2.svg";
import scndimg3 from "../assets/scndimg3.svg";
import scndimg4 from "../assets/scndimg4.svg";
import scndhdlg from "../assets/scndhdlg.svg";
import Button from "./Button";
import save_hour from "../assets/save_hour.png";
import Badge from "./Badge";

const cardData = [
  {
    mainImage: linkedinbio,
    heading: "Without LeadCRM",
    className: "without",
    items: [
      {
        image: redcross,
        heading: "Manual Data Entry",
        paragraph:
          "Copying LinkedIn contacts to CRM manually plus losing conversation history",
        badge: "3+ Hours wasted daily",
      },
      {
        image: redcross,
        heading: "Incomplete Data",
        paragraph:
          "LinkedIn profiles missing Email and Phones from 700M+ Database",
        badge: "60% Data Incomplete",
      },
      {
        image: redcross,
        heading: "No CRM Visibility",
        paragraph:
          "Can’t see existing CRM contacts when browsing LinkedIn profiles",
        badge: "Zero context available",
      },
      {
        image: redcross,
        heading: "Limited Productivity",
        paragraph:
          "Writing messages manually plus no AI assistant for reply, Invite or comments.",
        badge: "No smart assistance",
      },
    ],
  },
  {
    mainImage: flowimg,
    heading: "With LeadCRM",
    headingIcon: scndhdlg,
    className: "with",
    headingBadge: "4+ Hours/day Saved",
    items: [
      {
        image: scndimg1,
        heading: "Complete Bi-Directional Sync",
        paragraph:
          "Automatically sync contacts, messages, and notes between LinkedIn and your CRM in real time.",
      },
      {
        image: scndimg2,
        heading: "700M+ Contacts + Enrichment",
        paragraph:
          "Get verified emails and phone numbers from a vast global database.",
      },
      {
        image: scndimg3,
        heading: "CRM Overlay on LinkedIn",
        paragraph:
          "See full CRM insights directly on LinkedIn profiles without switching tabs.",
      },
      {
        image: scndimg4,
        heading: "AI Response + Templates + Bulk Exports",
        paragraph:
          "Save time with AI-crafted replies, pre-built templates, and one-click data exports.",
      },
    ],
  },
];

const DynamicCard = () => {
  return (
    <>
      <div className="row">
        {cardData.map((card, i) => (
          <div className="col-md-6 d-flex" key={i}>
            <div className={`card ${card.className}`} >
              <img
                src={card.mainImage}
                alt="Main Visual"
                className="img-fluid mb-3"
              />

              <div className="d-flex align-items-center">
                <h3 className="mb-0">{card.heading}</h3>

                {card.headingIcon && (
                  <img
                    src={card.headingIcon}
                    alt="Heading Icon"
                    width="24"
                    className="me-2 mb-0"
                  />
                )}

                {card.headingBadge && (
                  <Badge badgecls="bg-success">{card.headingBadge}</Badge>
                )}
              </div>

              <div className="row">
                {card.items.map((item, index) => (
                  <div className="d-flex align-items-center" key={index}>
                    <img
                      src={item.image}
                      alt="Item Icon"
                      width="40"
                      className="me-3 "
                    />
                    <div>
                      <div className="d-flex align-items-center mb-2">
                        <h5 className="mb-0">{item.heading}</h5>
                        {item.badge && (
                          <Badge badgecls="bg-danger ms-2">{item.badge}</Badge>
                        )}
                      </div>
                      <p>{item.paragraph}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="text-md-center position-relative">
        <Button btncls="btn-success px-3 py-2 px-md-4 py-md-3">Start Using LeadCRM Now</Button>
        <img src={save_hour} alt="Save Hour" className="ms-md-3 savehourimg position-absolute" />
      </div>
    </>
  );
};

export default DynamicCard;
