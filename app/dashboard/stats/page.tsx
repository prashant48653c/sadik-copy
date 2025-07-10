"use client"

import { useState, useEffect } from "react"
import { Edit, TrendingUp, Users, Globe, Database, Briefcase, Calendar, RefreshCw } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { StatsModal } from "@/components/dashboard/stats-modal"
import {getStats,StatsData,updateStats} from "@/service/stats.service"
import toast from "react-hot-toast"
export default function StatsPage() {
  const [stats, setStats] = useState<StatsData | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isLoading, setIsLoading] = useState(true)



  useEffect(() => {
   const fetchStats=async()=>{
    const response = await getStats();
    if (response) {
      setStats(response);
      setIsLoading(false);
    } else {
      setStats(null);
    }
   }
   fetchStats();
  }, [])

   const handleSave = async (updatedStats: Omit<StatsData, "id" | "createdAt" | "updatedAt">) => {
    try {
    const updatedResponse=await updateStats(updatedStats);
      setStats(updatedResponse)
      setIsModalOpen(false)

      toast("Statistics updated successfully")
    } catch (error) {
      toast("Failed to update statistics")
    }
  }

  const statsConfig = [
    {
      key: "years" as keyof StatsData,
      title: "Years",
      value: stats?.years || 0,
      icon: Calendar,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      key: "placements" as keyof StatsData,
      title: "Placements",
      value: stats?.placements || 0,
      icon: TrendingUp,
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      key: "services" as keyof StatsData,
      title: "Services",
      value: stats?.services || 0,
      icon: Briefcase,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
    {
      key: "countriesServed" as keyof StatsData,
      title: "Countries Served",
      value: stats?.countriesServed || 0,
      icon: Globe,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
    {
      key: "team" as keyof StatsData,
      title: "Team Members",
      value: stats?.team || 0,
      icon: Users,
      color: "text-pink-600",
      bgColor: "bg-pink-50",
    },
    {
      key: "database" as keyof StatsData,
      title: "Database",
      value: stats?.database || 0,
      icon: Database,
      color: "text-indigo-600",
      bgColor: "bg-indigo-50",
    },
  ]

  if (isLoading) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Statistics Management</h1>
            <p className="text-muted-foreground">Loading statistics...</p>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Card key={i} className="animate-pulse">
              <CardHeader className="pb-3">
                <div className="flex items-center justify-between">
                  <div className="p-2 rounded-lg bg-gray-200 w-10 h-10"></div>
                </div>
                <div className="h-4 bg-gray-200 rounded w-3/4"></div>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="h-8 bg-gray-200 rounded w-1/2"></div>
                  <div className="h-3 bg-gray-200 rounded w-full"></div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    )
  }

  if (!stats) {
    return (
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold">Statistics Management</h1>
            <p className="text-muted-foreground">No statistics found</p>
          </div>
        
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Statistics Management</h1>
          <p className="text-muted-foreground">Manage your company statistics and achievements</p>
        </div>
        <div className="flex space-x-2">
       
          <Button onClick={() => setIsModalOpen(true)}>
            <Edit className="mr-2 h-4 w-4" />
            Edit Statistics
          </Button>
        </div>
      </div>

      

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {statsConfig.map((stat) => (
          <Card key={stat.key} className="overflow-hidden hover:shadow-lg transition-shadow group">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setIsModalOpen(true)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Edit className="h-3 w-3" />
                </Button>
              </div>
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="text-3xl font-bold">{stat.value.toLocaleString()}</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

  

     

      <StatsModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onSave={handleSave} stats={stats} />
    </div>
  )
}
