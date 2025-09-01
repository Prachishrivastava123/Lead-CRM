
const Button = ({ btncls ,children }) => {
  return (
    <a href="#" className={`btn ${btncls}`}>
     {children}
    </a>
  );
};

export default Button;
