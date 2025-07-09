"use client"

import { useState } from "react"
import Image from "next/image"
import { Plus, Edit, Trash2, Mail, Linkedin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TeamModal } from "@/components/dashboard/team-modal"

interface TeamMember {
  id: string
  name: string
  address: string
  role: string
  title: string
  linkedin: string
  email: string
  profileImg: string
}

export default function TeamPage() {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([
    {
      id: "1",
      name: "John Doe",
      address: "New York, NY",
      role: "Frontend Developer",
      title: "Senior Developer",
      linkedin: "https://linkedin.com/in/johndoe",
      email: "john@example.com",
      profileImg: "/placeholder.svg?height=150&width=150",
    },
    {
      id: "2",
      name: "Jane Smith",
      address: "San Francisco, CA",
      role: "Backend Developer",
      title: "Lead Developer",
      linkedin: "https://linkedin.com/in/janesmith",
      email: "jane@example.com",
      profileImg: "/placeholder.svg?height=150&width=150",
    },
  ])

  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingMember, setEditingMember] = useState<TeamMember | null>(null)

  const handleEdit = (member: TeamMember) => {
    setEditingMember(member)
    setIsModalOpen(true)
  }

  const handleDelete = (id: string) => {
    setTeamMembers(teamMembers.filter((member) => member.id !== id))
  }

  const handleSave = (memberData: Omit<TeamMember, "id">) => {
    if (editingMember) {
      setTeamMembers(
        teamMembers.map((member) =>
          member.id === editingMember.id ? { ...memberData, id: editingMember.id } : member,
        ),
      )
    } else {
      setTeamMembers([...teamMembers, { ...memberData, id: Date.now().toString() }])
    }
    setIsModalOpen(false)
    setEditingMember(null)
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Team Management</h1>
          <p className="text-muted-foreground">Manage your team members</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Add Team Member
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {teamMembers.map((member) => (
          <Card key={member.id} className="overflow-hidden">
            <CardContent className="p-0">
              <div className="relative">
                <div className="absolute top-2 right-2 flex space-x-1">
                  <Button size="sm" variant="secondary" onClick={() => handleEdit(member)}>
                    <Edit className="h-3 w-3" />
                  </Button>
                  <Button size="sm" variant="destructive" onClick={() => handleDelete(member.id)}>
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </CardContent>
            <CardHeader className="text-center">
              <div className="mx-auto mb-4">
                <Image
                  src={member.profileImg || "/placeholder.svg"}
                  alt={member.name}
                  width={100}
                  height={100}
                  className="rounded-full mx-auto"
                />
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold text-lg">{member.name}</h3>
                <Badge variant="secondary">{member.title}</Badge>
                <p className="text-sm text-muted-foreground">{member.role}</p>
                <p className="text-xs text-muted-foreground">{member.address}</p>
                <div className="flex justify-center space-x-2 pt-2">
                  <Button size="sm" variant="outline" asChild>
                    <a href={`mailto:${member.email}`}>
                      <Mail className="h-3 w-3" />
                    </a>
                  </Button>
                  <Button size="sm" variant="outline" asChild>
                    <a href={member.linkedin} target="_blank" rel="noopener noreferrer">
                      <Linkedin className="h-3 w-3" />
                    </a>
                  </Button>
                </div>
              </div>
            </CardHeader>
          </Card>
        ))}
      </div>

      <TeamModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false)
          setEditingMember(null)
        }}
        onSave={handleSave}
        member={editingMember}
      />
    </div>
  )
}
