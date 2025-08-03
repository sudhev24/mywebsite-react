import {
    FaHome,
    FaInfoCircle,
    FaServicestack,
    FaEnvelope
} from "react-icons/fa"
function Navbar(){
    const navLink = [{
        name: "Home",
        icon: <FaHome/>,
        href: "#"
    },
    {
        name: "About",
        icon: <FaInfoCircle/>,
        href: "#"
    },
    {
        name: "Services",
        icon: <FaServicestack/>,
        href: "#"
    },
    {
        name: "Contact",
        icon: <FaEnvelope/>,
        href: "#"
    },
]
    return(
        <nav className="bg-gray-900 text-white p-4">
            <div className="container flex items-center justify-between mx-auto">
                <h1 className="text-2xl font-bold">🚀My Website</h1>
        <ul className="flex space-x-6">
            {navLink.map((link,index) => (
    <li key={index}>
                <a href={link.href} className="flex items-center gap-1 hover:text-blue-400">
                    {link.icon}
                    {link.name}</a>
            </li>
  ))}
        </ul>
            </div>
        
        </nav>
    )
}

export default Navbar