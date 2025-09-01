import howitworkimg1 from "../assets/howitworkimg1.png";
import howitworkimg2 from "../assets/howitworkimg2.png";
import howitworkimg3 from "../assets/howitworkimg3.png";
import howitworkimg4 from "../assets/howitworkimg4.png";
import Button from "./Button";
import rgtarw from "../assets/rgtarw.svg";
const HowItWork = () => {
  const howItWorksData = [
    {
      heading: "1",
      subheading: "Install the Extension",
      paragraph:
        "Add LeadCRM to Chrome and connect your CRM in 2 minutes—secure and seamless.",
      image: howitworkimg1,
    },
    {
      heading: "2",
      subheading: "Browse LinkedIn",
      paragraph:
        "Use LinkedIn normally, our extension auto-captures data and reveals CRM contacts instantly.",
      image: howitworkimg2,
    },
    {
      heading: "3",
      subheading: "Get Enriched Data",
      paragraph:
        "Enrich profiles with verified emails, phones, and company data with 95%+ accuracy guaranteed.",
      image: howitworkimg3,
    },
    {
      heading: "4",
      subheading: "Sync to CRM Instantly",
      paragraph:
        "Prospect data syncs to your CRM instantly with history, tracking, and AI powered insights for better follow  ups.",
      image: howitworkimg4,
    },
  ];

  return (
    <section className="how-it-works-section">
      <div className="container">
        <h2 className="mb-2">How It Works</h2>
        <p className="mb-5">From setup to success in <span className="fw-bold">4 simple steps</span></p>
        <div className="row">
          {howItWorksData.map((item, index) => (
            <div className="col-md-6 col-lg-3 mb-4 d-flex" key={index}>
              <div className="card p-3 pb-0 text-center position-relative">
               <div className="mainhiwcard">
                 <h3 className="text-primary">{item.heading}</h3>
                <h4 className="text-muted mb-2">{item.subheading}</h4>
                <p>{item.paragraph}</p>
                </div>
                <img
                  src={item.image}
                  alt={item.heading}
                  className="position-absolute bottom-0 end-0 w-100 h-auto object-fit-cover mb-0"
                />
              </div>
            </div>
          ))}
        </div>
      <div className="text-center">
          <Button btncls="btn-success">
          Try LeadCRM Now
          <img src={rgtarw} alt="Arrow" className="ms-2" />
        </Button>
      </div>
      </div>
    </section>
  );
};

export default HowItWork;
