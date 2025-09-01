import tprgtarw from "../assets/tprgtarw.svg";
import fivestar from "../assets/fivestar.svg";

const Card = ({ paragraph, userImage, userName }) => {
  return (
    <div className="card d-flex mb-0">
      <div className="hgt">
        <p className="fw-semibold">{paragraph}</p>
        <div className="d-flex">
          <img src={tprgtarw} alt="play_star Logo" width="30" height="30" />
          <img
            src={fivestar}
            alt="fivestar Logo"
            height="30"
            className="ms-2"
          />
        </div>
      </div>
      <hr />
      <div className="user">
        <img src={userImage} alt={userName} className="user-image mb-0" />
        <div>
          <p className="mb-0">{userName}</p>
          <p className="mb-0">On Capterra</p>
        </div>
      </div>
    </div>
  );
};

export default Card;
