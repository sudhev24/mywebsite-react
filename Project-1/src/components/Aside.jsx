import {
    FaBook,
    FaReact,
    FaRocket
} from "react-icons/fa"
function Aside() {
    const links = [
        {
            name:"Vite Documentation",
            icon:<FaBook/>,
            href:"#",
        },
        {
            name:"React Guide",
            icon:<FaReact/>,
            href:"#",
        },
        {
            name:"Frontend trend",
            icon:<FaRocket/>,
            href:"#",
        },
    ]
  return (
    <aside className="container p-6 bg-gray-200 md:w-96">
        <h1 className="text-xl font-bold">📌Related Links</h1>
        <ul className="space-y-2 mt-2">
            {links.map((link, index) => (
      <li key={index}><a href={link.href} className="flex items-center text-blue-500 gap-1 hover:underline">{link.icon}{link.name}</a></li>
  ))}
        </ul>
    </aside>
  );
}

export default Aside;
