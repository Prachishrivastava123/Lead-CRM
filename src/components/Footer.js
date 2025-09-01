import logo from "../assets/logo.png";
import chromeLogo from "../assets/chrome.svg"
import fblogo from "../assets/facebook.svg";
import twitterlogo from "../assets/twitter.svg";
import linkedinlogo from "../assets/linekdin.svg";
import instagramlogo from "../assets/insta.svg";
import email from "../assets/email.svg";
import call from "../assets/call.svg";
import help from "../assets/help.svg";
import Badge from "./Badge";
import Button from "./Button";

const Footer = () => {
  return (
    <footer className="bg-light pb-0">
      <div className="container">
        <div className="row">
          <div className="col-lg-3">
            <a href="#">
              <img
                src={logo}
                alt="LeadCRM Logo"
                className="mr-2"
                width="240"
                height="84"
              />
            </a>
            <p className="text-start">
              LeadCRM is LinkedIn integration tool for your CRM.
            </p>
            <div className="d-flex g-20">
              <a href="https://www.facebook.com" className="mr-3" aria-label="Facebook">
                <img src={fblogo} alt="Facebook" width="24" height="24" />
              </a>
              <a href="https://www.twitter.com" className="mr-3" aria-label="Twitter">
                <img src={twitterlogo} alt="Twitter" width="24" height="24" />
              </a>
              <a href="https://www.linkedin.com" className="mr-3" aria-label="LinkedIn">
                <img src={linkedinlogo} alt="LinkedIn" width="24" height="24" />
              </a>
              <a href="https://www.instagram.com" aria-label="Instagram">
                <img src={instagramlogo} alt="Instagram" width="24" height="24" />
              </a>
            </div>
          </div>

          <div className="col-6 col-md-3 col-lg-2">
            <h6>Integrations</h6>
            <ul className="list-unstyled">
              <li>
                <a href="#">HubSpot</a>
              </li>
              <li>
                <a href="#">Salesforce</a>
              </li>
              <li>
                <a href="#">PipeDrive</a>
              </li>
              <li>
                <a href="#">
                  Close.io <Badge badgecls="bg-success">Coming Soon</Badge>
                </a>
              </li>
              <li>
                <a href="#">
                  Insightly <Badge badgecls="bg-success">Coming Soon</Badge>
                </a>
              </li>
            </ul>
          </div>

          <div className="col-6 col-md-3 col-lg-2">
            <h6>Alternatives</h6>
            <ul className="list-unstyled">
              <li>
                <a href="#">Buffer vs LeadCRM</a>
              </li>
              <li>
                <a href="#">Infusionsoft Alternatives</a>
              </li>
            </ul>
          </div>

          <div className="col-6 col-md-3 col-lg-2">
            <h6>Legal</h6>
            <ul className="list-unstyled">
              <li>
                <a href="#">Privacy Policy</a>
              </li>
              <li>
                <a href="#">Terms of Use</a>
              </li>
            </ul>
          </div>

          <div className="col-6 col-md-3">
            <h6>Contact Us</h6>
            <div className="Contactlist">
              <p className="text-start">
                <img src={email} alt="email" className="me-2" width="20" />
                <a href="mailto:support@leadcrm.io">support@leadcrm.io</a>
              </p>
              <p className="text-start">
                <img src={call} alt="call" className="me-2" width="20" />
                +1 331-588-7488
              </p>
              <p className="text-start">
                <img src={help} alt="help" className="me-2" width="20" />
                <a href="#">Help Center</a>
              </p>
            </div>
           <Button btncls="btn-dark">
              <p className="mb-0 text-start d-flex flex-column mt-0">
                <span className="ablcls text-white"> Available in</span> Chrome
              </p>
              <img src={chromeLogo} alt="Chrome" width="20" className="ms-2" />
            </Button>
          </div>
        </div>

        <p>
          Disclaimer: LeadCRM is not endorsed or certified by LinkedIn. All
          LinkedIn(tm) logos and trademarks displayed on this tool are the
          property of LinkedIn. LeadCRM is distributed AS IS. Your use of
          LeadCRM is at your own risk.
        </p>
        <hr />
        <div className="row justify-content-center">
          <div className="col-md-3">
            <p className="m-0 mb-3 cpyrgt">© 2025 LeadCRM. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
