import hubspotLogo from "../assets/icon1.svg";
import pipedriveLogo from "../assets/icon2.svg";
import salesforceLogo from "../assets/saleforce.svg";
import chromeLogo from "../assets/chrome.svg";
import support from "../assets/support.png";
import hlfcrm from "../assets/hlfcrm.svg";
import tprgtarw from "../assets/tprgtarw.svg";
import grid from "../assets/grid.png";
import rocketlogo from "../assets/rocketlogo.svg";
import linebtm from "../assets/line.png";
import four_logo from "../assets/four_logo.svg";
import Button from "./Button";
import FeatureList from "./FeatureList";
import msg from "../assets/msg.svg";
import MainHeading from "./MainHeading";
import SubHeading from "./SubHeading";
import DynamicCard from "./DynamicCard";
import HowItWork from "./HowItWork";
import rgtarw from "../assets/rgtarw.svg";
import joinus from "../assets/join-us.png";
import Slider from "./SliderComponent";
import Tabs from "./Tabs";

const Hero = () => {
  return (
    <>
      <section className="hero-section text-center position-relative">
        <img
          src={grid}
          alt="grid"
          className="position-absolute w-100 h-100 object-fit-cover top-50 bghero"
        />
        <div className="container">
          <p className="badgelg">
            <img src={rocketlogo} alt="Rocket Logo" width="20" height="20" />
            Thousands of Professionals using LeadCRM
          </p>
          <MainHeading
            clsname="tophead mb-4"
            content={
              <>
                LinkedIn CRM Integration <br />
                Capture, Sync and Enrich in{" "}
                <span className="text-primary position-relative">
                  Both Ways
                  <img
                    src={linebtm}
                    alt="linebtm"
                    className="position-absolute w-100 start-0 btmline"
                  />
                </span>
              </>
            }
          />

          <div className="row justify-content-center">
            <div className="col-md-10">
              <p className="mb-4 toppara">
                Automatically sync LinkedIn prospects to your CRM and overlay
                existing CRM contacts on LinkedIn profiles. Complete
                bi-directional integration with HubSpot, Salesforce, and
                Pipedrive.
              </p>
            </div>
          </div>
          <div className="row justify-content-center mb40">
            <div className="col-md-7 col-lg-5">
              <div className="p-3 bg-light rounded linearbg d-flex  align-items-center rounded-4 justify-content-center">
                <span className="fw-semibold">Works with</span>
                <div className="d-flex gap-3">
                  <div className="thimg orangebg">
                    <img
                      src={hubspotLogo}
                      alt="HubSpot"
                      width="30"
                      height="30"
                    />
                  </div>
                  <div className="thimg greenbg">
                    <img
                      src={pipedriveLogo}
                      alt="Pipedrive"
                      width="30"
                      height="30"
                    />
                  </div>
                  <div className="thimg whitebg">
                    <img
                      src={salesforceLogo}
                      alt="Salesforce"
                      width="30"
                      height="30"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="d-flex justify-content-center align-items-center mb40 gap-5">
            <div className="me-1">
              <img src={hlfcrm} alt="hlfcrm" width="40" height="40" />
              ⭐⭐⭐⭐⭐ 5/5
            </div>
            <div className="ms-2">
              <img src={tprgtarw} alt="tprgtarw" width="40" height="40" />
              ⭐⭐⭐⭐⭐ 5/5
            </div>
          </div>

          <div className="d-flex justify-content-center align-items-center gap-3 mb100">
            <Button btncls="btn-dark">
              <p className="mb-0 text-start d-flex flex-column">
                <span className="ablcls"> Available in</span> Chrome Web Store
              </p>
              <img src={chromeLogo} alt="Chrome" width="20" className="ms-2" />
            </Button>
            <Button btncls="btn-success">Get a Free Trial Now!</Button>
          </div>

          <FeatureList />
        </div>
      </section>
      <section className="challenge-section">
        <div className="container">
          <SubHeading
            clsname="subhead mb-5"
            content="Every LinkedIn Prospector faces these daily challenges"
          />
          <DynamicCard />
        </div>
      </section>
      <HowItWork />
      <Slider />

      <section className="tabs-section text-center">
        <div className="container-fluid container-xxl">
          <Tabs />
          <div className="support">
            <div className="row justify-content-center">
              <div className="col-md-10 text-center">
                <div className="d-inline-flex position-relative">
                  <SubHeading
                    content="Our Supported LeadCRM"
                    className="mb-4"
                  />
                  <img
                    src={msg}
                    alt="msg"
                    className="position-absolute msg"
                  />
                </div>
                <p className="mb-4">
                  LeadCRM provides Native Integrations with popular CRM tools to
                  make the most out of your LinkedIn prospecting. We don’t want
                  you to miss any revenue opportunity on the internet!
                </p>
              </div>
            </div>
            <div className="row mb-4 gx-0">
              <div className="col-md-11">
                <img
                  src={support}
                  alt="support"
                  className="w-100 h-100 object-fit-contain"
                />
              </div>
              <div className="col-md-1">
                <img src={four_logo} alt="four_logo" className="w-100 " />
              </div>
            </div>
            <div className="row justify-content-center">
              <div className="col-md-10 text-center">
                <Button btncls="btn-success">
                  Lets Integrate your CRM Now!
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="join-us">
        <div className="container">
          <SubHeading content="Join Thousands of Professionals Using LeadCRM" />
          <img src={joinus} alt="joinus" className="w-100 h-100" />
          <div className="text-center">
            <Button btncls="btn-success">
              Get Started Today
              <img src={rgtarw} alt="Arrow" className="ms-2 mb-0" />
            </Button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
