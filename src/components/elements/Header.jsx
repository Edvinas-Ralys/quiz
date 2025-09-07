import React from "react"
import { Button } from "../ui/button"
import { Sun } from "lucide-react"
import WidthContainer from "./WidthContainers"
import Link from "next/link"

const  routes = [
    {href:'/', label:'Products'},
    {href:'/', label:'Categories'},
    {href:'/', label:'On Sale'}
]

function Header() {
  return (
    <header className="sm:flex sm:justify-between py-3 px-4 border-b w-full">
      <WidthContainer>
        <div className="relative flex px-4 sm:px-6 lg:px-8 flex-h-16 items-center justify-between w-full">
          <Link href="/" className="ml-4 lg:ml-0 font-bold text-2xl">
            Quiz Time
          </Link>
          <nav className="flex mx-6 items-center space-x-4 lg:space-x-4 hidden md:block ">
            {routes.map((route, i) => (
                <Button asChild key={i} variant="ghost"><Link  href={route.href}>{route.label}</Link></Button>
            ))}
          </nav>
        </div>
      </WidthContainer>
    </header>
  )
}

export default Header
