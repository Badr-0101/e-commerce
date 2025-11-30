import LottiHandler from "@components/feedback/lottiHandler/lottiHandler"
import { Link  } from 'react-router-dom'
function Error() {

    
    return (
        <div className={"flex flex-col items-center min-h-screen justify-center text-center"}>
            <LottiHandler type={"notFound"}/>
            <Link
                to="/"
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition mt-4"
            >
                Go Back Home
            </Link>
            
        </div>
    )
}

export default Error
