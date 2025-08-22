'use client'
import { Button } from "@/components/ui/button";
import Footer from "@/components/ui/footer";
import Navbar from "@/components/ui/navbar";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const handleClick = () =>{
    router.push('/cook-pasta');
  }
  return (
    <>
      <Navbar />
      <main className="min-h-screen flex flex-col items-center justify-center px-6 md:px-40 py-40 bg-gradient-to-b from-background to-primary/10 text-center space-y-6">
        <h1 className="text-4xl md:text-6xl font-extrabold leading-tight max-w-4xl mx-auto">
          Tum mujhe question do<span className="font-semibold text-primary">,</span>main tumhe answer dunga!!!
        </h1>
        <p className="text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto">
                    Let us do the research for you<span className="font-semibold text-primary">,</span> while you sit and enjoy <span className="font-semibold text-primary">pasta</span>
        </p>
        {/* <p className="text-base md:text-lg text-foreground/70 max-w-xl mx-auto">
          Till then, enjoy your <span className="font-semibold text-primary">pasta !!!</span>
        </p> */}
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Button size={'lg'} onClick={handleClick}>Get Cooking Started</Button>
        </div>
        <Footer/> 
      </main>
    </>
  );
}
