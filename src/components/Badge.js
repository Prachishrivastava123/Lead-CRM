
const Badge = ({badgecls , children}) => {
  return (
    <span className={`badge ${badgecls}`}>
     {children}
    </span>
  )
}

export default Badge
