import { useRouter } from "next/navigation";
import { ModeToggle } from "./theme-toggle";

export default function Navbar() {
  const router = useRouter();
  const handleClick = () =>{
    router.push('/'); 
  }
  return (
    <nav className="border-b-2">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <a className="font-semibold text-lg text-primary cursor-pointer" onClick={handleClick}>CopyPasta</a>
        <div>
            <ModeToggle/>
        </div>
      </div>
    </nav>
  );
}
