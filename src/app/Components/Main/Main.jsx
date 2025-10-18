'use client'
import Image from "next/image";
export default function Main(){
    return (
        <main className="flex-1 flex flex-col space-y-10 justify-center items-center py-12 px-5">
        <div className="w-full h-full rounded-lg overflow-hidden relative">
          <Image src="/main1.png" fill />
          <p className="relative z-10 my-10 p-4 text-white text-right">Money Sent</p>
          <p className="relative z-10 my-10 p-4 text-white text-left">Interest Earned</p>
          <p className="relative z-10 my-16 p-4 text-white text-center">Payment Received</p>
        </div>
        <p className="text-2xl">We escalate transfer efficiency and productivity</p>
        <div>
          <ul className="flex gap-12 text-md">
            <li className="text-green-150 font-bold">Blooming</li>
            <li className="text-green-150 font-bold">Build Right</li>
            <li className="text-green-150 font-bold">FlowBot</li>
            <li className="text-green-150 font-bold">Expor</li>
            <li className="text-green-150 font-bold">Redo</li>
          </ul>
        </div>
      </main>
    );
}