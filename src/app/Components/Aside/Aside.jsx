'use client'
import { Globe, Handshake, ShieldCheck, Zap } from "lucide-react";
import BenefitsButton from "./BenefitsButton";
import Contact from "./Contact";
export default function Aside() {
    return (
        <aside className="w-1/3 pl-6 pr-20 pt-6 pb-20 bg-green-200 flex-col space-y-16">
        <nav className="flex justify-between items-center">
          <div className="flex gap-4 text-white">
           <Handshake/>
           <span>Etran</span>
          </div>
          <button className="py-3 px-2 text-black bg-green-50 font-normal text-xs rounded-sm cursor-pointer" >Get Started</button>
        </nav>
        <div className="flex-col space-y-3">
          <h1 className="text-4xl text-white">Money Transfers Made <span className="text-green-50">Simple</span></h1>
          <p className="text-gray-second text-xs">No personal credit checks or founder guarantee.</p>
        </div>
        <div>
          <p className="text-green-50 text-xs">Our offering</p>
          <div className="flex gap-2 mt-2">
            <BenefitsButton icon={Zap} text={"Instant Productivity"}/> 
            <BenefitsButton icon={Globe} text={"Expense Management"}/> 
            <BenefitsButton icon={ShieldCheck} text={"Advanced Technology"}/> 
          </div>
        </div>
        <nav >
          <ul className="flex gap-2 text-xs">
            <Contact text="Contact"/>
            <Contact text="Social"/>
            <Contact text="Address"/>
            <Contact text="Legal Terms"/>
          </ul>
        </nav>
      </aside>
    );
}