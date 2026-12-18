import BlackNav from "./component/BlackNav";
import Navbar from "./component/Navbar";
import Herobanner from "./component/Herobanner";
import ShopyCatagory from "./component/ShopbyCatagory";
import BestSeller from "./component/BestSeller";
import JustLanded from "./component/JustLanded";
import OurBrands from "./component/OurBrands";
import Stories from "./component/Stories";
import Footer from "./component/Footer";

export default function Home() {
  return (
   <>
   
   <Herobanner/>
   <ShopyCatagory/>
   <BestSeller/>
   <JustLanded/>
   <OurBrands/>
   <Stories/>
   
   
   </>
  );
}
