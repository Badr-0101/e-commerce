import Lottie from "lottie-react"
import empty from "@assets/lottieAnimation/empty"
import error from "@assets/lottieAnimation/error"
import loading from "@assets/lottieAnimation/loading"
import notFound from "@assets/lottieAnimation/notFound"
import addToCartSuccess from "@assets/lottieAnimation/addToCartSuccess"
const lottieFilesMap = {
  empty,
  addToCartSuccess,
  error,
  loading,
  notFound,
}
type lottieProps = {
  type: keyof typeof lottieFilesMap
  message?: string |null,

}
function LottiHandler({ type, message,  }: lottieProps) {
  const lottie = lottieFilesMap[type];
  const messageStyle = 
    type === "error"
      ? { fontSize: "19px", color: "red" }
      : { fontSize: "19px", marginTop: "30px" };
  return (
    <div className={"flex flex-col  items-center "}>
      <Lottie className={"w-1/2"} animationData={lottie}  />
      {message && <h3 style={messageStyle}>{message}</h3>}
    </div>
  )
}

export default LottiHandler
