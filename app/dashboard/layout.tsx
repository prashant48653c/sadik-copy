"use client"

import type React from "react"
import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  LayoutDashboard,
  ImageIcon,
  Briefcase,
  Users,
  MessageSquare,
  FileText,
  UserCheck,
  Menu,
  TrendingUp,
  LogOut,
  Play,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { useAuth } from "@/components/dashboard/auth-context"
import ProtectedRoute from "@/components/dashboard/protected-route"
import api from "@/lib/axios"
const navigation = [
  { name: "Overview", href: "/dashboard", icon: LayoutDashboard },
  { name: "Banner", href: "/dashboard/banner", icon: ImageIcon },
  { name: "Stats", href: "/dashboard/stats", icon: TrendingUp },
  { name: "Services", href: "/dashboard/services", icon: Briefcase },
  { name: "Advertisements", href: "/dashboard/advertisement", icon: Play },
  { name: "Partners", href: "/dashboard/partners", icon: Users },
  { name: "Team", href: "/dashboard/team", icon: UserCheck },
  { name: "Testimonials", href: "/dashboard/testimonials", icon: MessageSquare },
  { name: "Blogs", href: "/dashboard/blogs", icon: FileText },
  { name: "Careers", href: "/dashboard/careers", icon: Users },
]

function Sidebar({ className }: { className?: string }) {
  const pathname = usePathname()
  const { user, logout } = useAuth()

  return (
    <div className={cn("pb-12 w-64", className)}>
      <div className="space-y-4 py-4">
        <div className="px-3 py-2">
          <h2 className="mb-2 px-4 text-lg font-semibold">Dashboard</h2>
          {user && (
            <div className="mb-4 px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-lg">
              <p className="text-sm font-medium">{user.name}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">{user.email}</p>
              <p className="text-xs text-green-600 dark:text-green-400">{user.role}</p>
            </div>
          )}
          <div className="space-y-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className={cn(
                  "flex items-center rounded-lg px-3 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground",
                  pathname === item.href ? "bg-accent text-accent-foreground" : "text-muted-foreground",
                )}
              >
                <item.icon className="mx-2 h-4 w-4" />
                {item.name}
              </Link>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t">
            <Button
              variant="ghost"
              onClick={logout}
              className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50 dark:text-red-400 dark:hover:text-red-300 dark:hover:bg-red-900/10"
            >
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
   const {logout}=useAuth()
  useEffect(()=>{
    
  async function isValid(){
   try {
    const responce = await api.get("/landing/isValid");
    if(!responce.data.success){
     logout();
    }
   } catch (error) {
     logout();
   }
  }
   isValid()
  },[])

  return (
    <ProtectedRoute>
      <div className="flex h-screen bg-background">
        {/* Desktop Sidebar */}
        <div className="hidden lg:flex lg:flex-shrink-0">
          <div className="flex flex-col w-64 border-r bg-card">
            <Sidebar />
          </div>
        </div>

        {/* Mobile Sidebar */}
        <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="lg:hidden fixed top-4 left-4 z-50">
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 w-64">
            <Sidebar />
          </SheetContent>
        </Sheet>

        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          <main className="flex-1 overflow-y-auto p-6">{children}</main>
        </div>
      </div>
    </ProtectedRoute>
  )
}