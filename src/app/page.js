import Image from "next/image";
import Herosection from "./Herosection/page";
import Aboutus from "./Aboutus/page";
import Products from "./product/page";
import Library from "./Librarys/page";
import Wishes from "@/components/ui/wishes";

export default function Home() {
  return (
   <div>
    <Herosection />
    <Aboutus />
    <Products />
    <Library />
    <Wishes />
   </div>
  );
}
