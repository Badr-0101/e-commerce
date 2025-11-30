
import { useNavigate } from "react-router-dom"

type ComponentPagesProps = {
  title:string,
  svgIcon: React.ReactNode,
  to: string,
  totalQuantits: number,

}
function HeaderCounter({svgIcon,to,totalQuantits, title}:ComponentPagesProps) {

  const navigate = useNavigate()

  return ( 
    
    <div className={'relative cursor-pointer flex'} onClick={()=>navigate(`/${to}`)}>
      <div className="w-7">
        {svgIcon }
      </div>
      
      <div className={"absolute -top-3.5 left-2 w-5 h-5 flex justify-center items-center rounded-full bg-blue-400"}>{ totalQuantits}</div>
      <h3>{title}</h3>
    </div>
  );
};

export default HeaderCounter;