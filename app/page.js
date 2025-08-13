//"use client" : je precisie quant jutilise des elements du front comme les Hooks

import BarreHome from "@/components/BarreHome";
import Hero from "@/components/Hero";

export default function Home() {
  console.log('bonjour')

  return (
    
    <div className="pageacc">
      <BarreHome/>
      <Hero/>
      

    </div>
  );
}

//59.03