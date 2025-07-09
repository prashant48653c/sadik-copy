import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ImageIcon, Briefcase, Users, MessageSquare, FileText, UserCheck } from "lucide-react"

export default function DashboardPage() {
  const stats = [
    {
      title: "Banner Images",
      value: "5",
      icon: ImageIcon,
      color: "text-blue-600",
    },
    {
      title: "Services",
      value: "12",
      icon: Briefcase,
      color: "text-green-600",
    },
    {
      title: "Partners",
      value: "8",
      icon: Users,
      color: "text-purple-600",
    },
    {
      title: "Team Members",
      value: "15",
      icon: UserCheck,
      color: "text-orange-600",
    },
    {
      title: "Testimonials",
      value: "24",
      icon: MessageSquare,
      color: "text-pink-600",
    },
    {
      title: "Blog Posts",
      value: "18",
      icon: FileText,
      color: "text-indigo-600",
    },
  ]

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Dashboard Overview</h1>
        <p className="text-muted-foreground">Manage your website content from this central dashboard.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <Card className="p-4 hover:bg-accent cursor-pointer transition-colors">
              <div className="flex items-center space-x-2">
                <ImageIcon className="h-5 w-5 text-blue-600" />
                <span className="font-medium">Add Banner</span>
              </div>
            </Card>
            <Card className="p-4 hover:bg-accent cursor-pointer transition-colors">
              <div className="flex items-center space-x-2">
                <Briefcase className="h-5 w-5 text-green-600" />
                <span className="font-medium">New Service</span>
              </div>
            </Card>
            <Card className="p-4 hover:bg-accent cursor-pointer transition-colors">
              <div className="flex items-center space-x-2">
                <UserCheck className="h-5 w-5 text-orange-600" />
                <span className="font-medium">Add Team Member</span>
              </div>
            </Card>
            <Card className="p-4 hover:bg-accent cursor-pointer transition-colors">
              <div className="flex items-center space-x-2">
                <FileText className="h-5 w-5 text-indigo-600" />
                <span className="font-medium">Write Blog</span>
              </div>
            </Card>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
