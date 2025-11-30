
import "../index.css"
import Header from "@components/common/Header"
import NavBar from "@components/common/NavBar"
import Footer from "@components/common/Footer"
import { Toaster } from "sonner";
import { Outlet } from "react-router-dom"
const MainLayout = () => {
  return (
    <div className={'w-[80%] m-auto mt-7 relative h-[calc(100vh-28px)]'}>
      <Header />
        <Toaster color="black" position="bottom-right" />  
      <NavBar />
      <Outlet/>
      <Footer/>
    </div>
  )
  
}

export default MainLayout
