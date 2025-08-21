"use client"

import Link from "next/link"
import { useRouter, usePathname } from "next/navigation"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Calendar, Bell, Settings, LogOut, User, Building2, Check, X } from "lucide-react"

interface NavbarProps {
  role: "organizer" | "participant" | "admin"
  organizationName?: string
  organizationId?: string
}

export function Navbar({ role, organizationName = "Eventflow Platform", organizationId }: NavbarProps) {
  const router = useRouter()
  const pathname = usePathname()
  const [notifications, setNotifications] = useState([
    { id: 1, message: "New event registration received", time: "2 min ago", read: false },
    { id: 2, message: "Event 'React Workshop' is starting in 1 hour", time: "1 hour ago", read: false },
    { id: 3, message: "Certificate generated for 'JavaScript Basics'", time: "2 hours ago", read: true },
  ])

  const handleLogout = () => {
    router.push("/")
  }

  const markAsRead = (id: number) => {
    setNotifications(prev => prev.map(notif => 
      notif.id === id ? { ...notif, read: true } : notif
    ))
  }

  const clearNotification = (id: number) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id))
  }

  const unreadCount = notifications.filter(n => !n.read).length

  const isActiveLink = (href: string) => {
    if (href === `/${role}` && pathname === `/${role}`) return true
    if (href !== `/${role}` && pathname.startsWith(href)) return true
    return false
  }

  const getRoleLinks = () => {
    switch (role) {
      case "organizer":
        return [
          { href: `/organizer`, label: "Dashboard" },
          { href: `/organizer/events`, label: "My Events" },
          { href: `/organizer/analytics`, label: "Analytics" },
          { href: `/analytics`, label: "Reports" },
        ]
      case "participant":
        return [
          { href: `/participant`, label: "Dashboard" },
          { href: `/participant/certificates`, label: "My Certificates" },
          { href: `/help`, label: "Help" },
        ]
      case "admin":
        return [
          { href: `/admin`, label: "Dashboard" },
          { href: `/admin/users`, label: "Users" },
          { href: `/admin/organization-requests`, label: "Organization Requests" },
          { href: `/admin-analytics`, label: "Analytics" },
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
              <div className="p-2 bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors duration-300">
                <Calendar className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold text-blue-600 hover:text-blue-700 transition-colors duration-300">Eventflow</span>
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
                  className={`px-3 py-2 text-sm font-medium transition-colors rounded-md ${
                    isActiveLink(link.href)
                      ? "bg-blue-100 text-blue-700 border border-blue-200"
                      : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="ghost" size="sm" className="relative">
                  <Bell className="h-4 w-4" />
                  {unreadCount > 0 && (
                    <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 text-xs bg-red-500 hover:bg-red-600">
                      {unreadCount}
                    </Badge>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-80 p-0" align="end">
                <div className="p-4 border-b">
                  <h3 className="font-semibold">Notifications</h3>
                  <p className="text-sm text-gray-600">{unreadCount} unread notifications</p>
                </div>
                <div className="max-h-80 overflow-y-auto">
                  {notifications.length === 0 ? (
                    <div className="p-4 text-center text-gray-500">
                      No notifications
                    </div>
                  ) : (
                    notifications.map((notification) => (
                      <div
                        key={notification.id}
                        className={`p-4 border-b hover:bg-gray-50 ${
                          !notification.read ? "bg-blue-50" : ""
                        }`}
                      >
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <p className="text-sm text-gray-900">{notification.message}</p>
                            <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                          </div>
                          <div className="flex space-x-1 ml-2">
                            {!notification.read && (
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => markAsRead(notification.id)}
                                className="h-6 w-6 p-0"
                              >
                                <Check className="h-3 w-3" />
                              </Button>
                            )}
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => clearNotification(notification.id)}
                              className="h-6 w-6 p-0"
                            >
                              <X className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
                {notifications.length > 0 && (
                  <div className="p-2 border-t">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setNotifications([])}
                      className="w-full text-xs"
                    >
                      Clear all notifications
                    </Button>
                  </div>
                )}
              </PopoverContent>
            </Popover>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="/placeholder-user.jpg" alt="Demo User" />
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
                <DropdownMenuItem onClick={() => router.push("/profile")}>
                  <User className="mr-2 h-4 w-4" />
                  <span>Profile</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => router.push("/settings")}>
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
