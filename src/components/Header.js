import dropdownicon from '../assets/dropdown.svg';
import loginicon from '../assets/login.svg';
import logo from '../assets/logo.png';
import Button from './Button';


const Header = () => {
  return (
    <nav className="navbar navbar-expand-lg bg-white shadow-sm py-3">
      <div className="container">
        <a className="navbar-brand" href="#">
          <img src={logo} alt="LeadCRM Logo" width="150" />
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarScroll"
          aria-controls="navbarScroll"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarScroll">
          <ul className="navbar-nav ms-auto my-2 my-lg-0 navbar-nav-scroll">

            {/* Product Dropdown */}
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle d-flex align-items-center gap-1 text-decoration-none"
                href="#"
                id="productDropdown"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Product
                <img src={dropdownicon} alt="Dropdown Icon" width="15" height="15" />
              </a>
              <ul className="dropdown-menu" aria-labelledby="productDropdown">
                <li><a className="dropdown-item" href="#">Overview</a></li>
                <li><a className="dropdown-item" href="#">Integrations</a></li>
                <li><a className="dropdown-item" href="#">Features</a></li>
              </ul>
            </li>

            {/* Pricing Dropdown */}
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle d-flex align-items-center gap-1 text-decoration-none"
                href="#"
                id="pricingDropdown"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Pricing
                <img src={dropdownicon} alt="Dropdown Icon" width="15" height="15" />
              </a>
              <ul className="dropdown-menu" aria-labelledby="pricingDropdown">
                <li><a className="dropdown-item" href="#">Plans</a></li>
                <li><a className="dropdown-item" href="#">Compare</a></li>
              </ul>
            </li>

            {/* Resources Dropdown */}
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle d-flex align-items-center gap-1 text-decoration-none"
                href="#"
                id="resourcesDropdown"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Resources
                <img src={dropdownicon} alt="Dropdown Icon" width="15" height="15" />
              </a>
              <ul className="dropdown-menu" aria-labelledby="resourcesDropdown">
                <li><a className="dropdown-item" href="#">Blog</a></li>
                <li><a className="dropdown-item" href="#">Help Center</a></li>
              </ul>
            </li>

            {/* Company Dropdown */}
            <li className="nav-item dropdown">
              <a
                className="nav-link dropdown-toggle d-flex align-items-center gap-1 text-decoration-none"
                href="#"
                id="companyDropdown"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Company
                <img src={dropdownicon} alt="Dropdown Icon" width="15" height="15" />
              </a>
              <ul className="dropdown-menu" aria-labelledby="companyDropdown">
                <li><a className="dropdown-item" href="#">About Us</a></li>
                <li><a className="dropdown-item" href="#">Careers</a></li>
                <li><a className="dropdown-item" href="#">Contact</a></li>
              </ul>
            </li>

          </ul>

          <div className="d-flex ms-lg-3 mt-3 mt-lg-0">
               <Button btncls="btn-primary me-2">
             Get Your Free Account
            </Button>
         <Button btncls="btn btn-outline-primary ms-1 login">
             <img src={loginicon} alt="Login Icon" width="20" height="20" />
            Login
            </Button>
          
          </div>
        </div>
      </div>
    </nav>
    
  );
};

export default Header;
