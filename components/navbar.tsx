"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Calendar, Bell, Settings, LogOut, User, Building2 } from "lucide-react"

interface NavbarProps {
  role: "organizer" | "participant" | "admin"
  organizationName?: string
  organizationId?: string
}

export function Navbar({ role, organizationName = "Eventflow Platform", organizationId }: NavbarProps) {
  const router = useRouter()

  const handleLogout = () => {
    router.push("/")
  }

  const getRoleLinks = () => {
    switch (role) {
      case "organizer":
        return [
          { href: `/organizer?org=${organizationId}`, label: "Dashboard" },
          { href: `/organizer/events?org=${organizationId}`, label: "My Events" },
          { href: `/organizer/analytics?org=${organizationId}`, label: "Analytics" },
        ]
      case "participant":
        return [
          { href: `/participant`, label: "Dashboard" },
          { href: `/participant/events`, label: "Browse Events" },
          { href: `/participant/certificates`, label: "My Certificates" },
        ]
      case "admin":
        return [
          { href: `/admin?org=${organizationId}`, label: "Dashboard" },
          { href: `/admin/users?org=${organizationId}`, label: "Users" },
          { href: `/admin/system?org=${organizationId}`, label: "System" },
        ]
      default:
        return []
    }
  }

  const roleLinks = getRoleLinks()

  return (
    <nav className="bg-white border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-8">
            <Link href="/" className="flex items-center space-x-2">
              <Calendar className="h-8 w-8 text-blue-600" />
              <span className="text-xl font-bold text-gray-900">Eventflow</span>
            </Link>

            <div className="hidden md:flex items-center space-x-6">
              {role !== "participant" && (
                <div className="flex items-center text-sm text-gray-600">
                  <Building2 className="h-4 w-4 mr-1" />
                  {organizationName}
                </div>
              )}
              {roleLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-gray-600 hover:text-gray-900 px-3 py-2 text-sm font-medium transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm">
              <Bell className="h-4 w-4" />
            </Button>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="/placeholder.svg" alt="User" />
                    <AvatarFallback>{role === "organizer" ? "O" : role === "participant" ? "P" : "A"}</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">Demo User</p>
                    <p className="text-xs leading-none text-muted-foreground">{role}@example.com</p>
                    <p className="text-xs leading-none text-muted-foreground capitalize">{role}</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <User className="mr-2 h-4 w-4" />
                  <span>Profile</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Settings</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>
    </nav>
  )
}
