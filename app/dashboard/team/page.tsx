"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { Plus, Edit, Trash2, Mail, Linkedin } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { TeamModal } from "@/components/dashboard/team-modal"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import {TeamMember,getTeam,deleteTeam,createTeam, updateTeam}from "@/service/team.service"
import { Spinner } from "@/components/ui/spinner"
import toast from "react-hot-toast"
export default function TeamPage() {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingMember, setEditingMember] = useState<TeamMember | null>(null)
  const [loading,setLoading]=useState<boolean>(true)
  async function fetchTeam(){
    try {
      setLoading(false);
      const responce =await getTeam();
      if(responce){
        setLoading(false);
        setTeamMembers(responce);
      }
    } catch (error) {
      toast("no data found")
    }
  }
  useEffect(()=>{
   fetchTeam();
  },[])

  const handleEdit = (member: TeamMember) => {
    setEditingMember(member)
    setIsModalOpen(true)
  }

  const handleDelete =async (id: number) => {
      try {
        const responce=await deleteTeam(id);
         if(responce){
          toast.success("team deleted successfully");
          await fetchTeam();
         }
      } catch (error) {
        toast.error("failed to delete team")
      }
  }

  const handleSave = async(memberData:FormData) => {
    setIsModalOpen(false)
    if (editingMember) {
       try {
        setLoading(true)
        const responce = await updateTeam(Number(editingMember.id), memberData);
        if(responce){
          await fetchTeam();
          setLoading(false)
            toast.success("team updated successfully");
        }else{
      toast.error("you must upload image ")
      setLoading(false)
     }
      } catch (error) {
                  setLoading(false)

        toast.error("failed to update team")
      }
    } else {
      try {
        setLoading(true)
        const responce = await createTeam(memberData);
        if(responce){
          await fetchTeam();
          setLoading(false)
            toast.success("team created successfully");
        }else{
      toast.error("you must upload image ")
      setLoading(false)
     }
      } catch (error) {
                  setLoading(false)

        toast.error("failed to create team")
      }
    }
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

      <div className="grid gap-6 md:grid-cols-2  lg:grid-cols-3">

        {loading?
        <div><Spinner/></div> :
        teamMembers.map((member) => (
          <Card key={member.id} className="overflow-hidden">
            <CardContent className="p-0">
              <div className="relative">
                <div className="absolute top-2 right-2 flex space-x-1">
                  <Button size="sm" variant="secondary" onClick={() => handleEdit(member)}>
                    <Edit className="h-3 w-3" />
                  </Button>
                      <AlertDialog>
                    <AlertDialogTrigger asChild>
                  <Button size="sm" variant="destructive">
                    <Trash2 className="h-3 w-3" />
                  </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                   <AlertDialogHeader>
                  <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                 <AlertDialogDescription>
                    You want to delete this partner!
                   </AlertDialogDescription>
                     </AlertDialogHeader>
                     <AlertDialogFooter>
                     <AlertDialogCancel>Cancel</AlertDialogCancel>
                   <AlertDialogAction onClick={() => handleDelete(Number(member.id))}>Delete</AlertDialogAction>
                   </AlertDialogFooter>
                 </AlertDialogContent>
                  </AlertDialog>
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
