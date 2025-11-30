import { Link } from "react-router-dom";
import type {Tcategory} from "@customTypes/categoriesTypes"

const Category = ({ title, prefix, img }: Tcategory) => {
  
  return (
    <div>
      <div  >
        <Link to ={`product/${prefix}`}>
              <img
                  className={"w-24 rounded-full mx-auto"}
          src={img}
          alt=""
        />
        </Link>
      </div>
      <h4 className={"text-center"} >{ title}</h4>
    </div>
  );
};

export default Category;