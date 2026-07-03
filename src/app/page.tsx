import Services from "@/src/components/sections/services/Services"
import Location from "@/src/components/sections/location/Location";
import WhatsAppButton from "../components/whatsapbtn/BtnWasap";

export default function HomePage() {
  return(
    <main>
      <Services/>
      <Location/>
      <WhatsAppButton/>
    </main>
  );
}