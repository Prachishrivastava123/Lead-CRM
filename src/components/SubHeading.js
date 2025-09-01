
const MainHeading = ({clsname , content , style}) => {
  return <h2 className={clsname} style = {style ? style : undefined}>{content}</h2>
}

export default MainHeading
