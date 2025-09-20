
import logo from "../assets/gpt-logo.png"


export default function Navbar() {
    return (
        <nav className="sticky top-0 flex items-center ml-30 w-full bg-neutral-900">
            <img 
                className="w-13 h-13"
                src={logo} 
                alt="logo" 
            />
            <span className="text-white text-2xl">GPT-389</span>

        </nav>
    )
}