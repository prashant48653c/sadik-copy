"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Plus, Edit, Trash2, Mail, Linkedin, GripVertical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TeamModal } from "@/components/dashboard/team-modal";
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
} from "@/components/ui/alert-dialog";
import {
  TeamMember,
  getTeam,
  deleteTeam,
  createTeam,
  updateTeam,
  reorderTeam,
} from "@/service/team.service";
import { Spinner } from "@/components/ui/spinner";
import toast from "react-hot-toast";

export default function TeamPage() {
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingMember, setEditingMember] = useState<TeamMember | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  async function fetchTeam() {
    try {
      setLoading(true);
      const response = await getTeam();
      console.log(response);
      if (response) {
        setLoading(false);
        setTeamMembers(response);
      }
    } catch (error) {
      setLoading(false);
      toast("no data found");
    }
  }

  useEffect(() => {
    fetchTeam();
  }, []);

  const handleEdit = (member: TeamMember) => {
    setEditingMember(member);
    setIsModalOpen(true);
  };

  const handleDelete = async (id: number) => {
    try {
      const response = await deleteTeam(id);
      if (response) {
        toast.success("team deleted successfully");
        await fetchTeam();
      }
    } catch (error) {
      toast.error("failed to delete team");
    }
  };

  const handleSave = async (memberData: FormData) => {
    setIsModalOpen(false);
    if (editingMember) {
      try {
        setLoading(true);
        const response = await updateTeam(Number(editingMember.id), memberData);
        if (response) {
          await fetchTeam();
          setLoading(false);
          toast.success("team updated successfully");
        } else {
          toast.error("you must upload image ");
          setLoading(false);
        }
      } catch (error) {
        setLoading(false);
        toast.error("failed to update team");
      }
    } else {
      try {
        setLoading(true);
        const response = await createTeam(memberData);
        if (response) {
          await fetchTeam();
          setLoading(false);
          toast.success("team created successfully");
        } else {
          toast.error("you must upload image ");
          setLoading(false);
        }
      } catch (error) {
        setLoading(false);
        toast.error("failed to create team");
      }
    }
    setEditingMember(null);
  };

  // Drag and Drop Functions
  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    setIsDragging(true);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/html", "");
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
    setIsDragging(false);
  };

  const handleDrop = async (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault();

    if (draggedIndex === null || draggedIndex === dropIndex) {
      setDraggedIndex(null);
      setIsDragging(false);
      return;
    }

    // Create new array with reordered items
    const newTeamMembers = [...teamMembers];
    const draggedItem = newTeamMembers[draggedIndex];

    // Remove the dragged item
    newTeamMembers.splice(draggedIndex, 1);
    // Insert it at the new position
    newTeamMembers.splice(dropIndex, 0, draggedItem);

    // Update local state immediately for better UX
    setTeamMembers(newTeamMembers);
    setDraggedIndex(null);
    setIsDragging(false);

    // Send the new order to backend
    try {
      const orderData = newTeamMembers.map((member, index) => ({
        id: member.id,
        order: index,
      }));
      console.log(orderData);

      const response = await reorderTeam(orderData as any);
      if (response) {
        toast.success("Team order updated successfully");
      } else {
        // Revert changes if API call fails
        await fetchTeam();
        toast.error("Failed to update team order");
      }
    } catch (error) {
      // Revert changes if API call fails
      await fetchTeam();
      toast.error("Failed to update team order");
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Team Management</h1>
          <p className="text-muted-foreground">
            Manage your team members - drag to reorder
          </p>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Add Team Member
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {loading ? (
          <div>
            <Spinner />
          </div>
        ) : (
          teamMembers.map((member, index) => (
            <Card
              key={member.id}
              className={`overflow-hidden cursor-move transition-all duration-200 ${
                isDragging && draggedIndex === index
                  ? "opacity-50 scale-95 rotate-2"
                  : "hover:shadow-lg"
              }`}
              draggable
              onDragStart={(e) => handleDragStart(e, index)}
              onDragOver={handleDragOver}
              onDrop={(e) => handleDrop(e, index)}
              onDragEnd={handleDragEnd}
            >
              <div className="relative p-2">
                {/* Drag handle */}
                <div className="absolute top-2 left-2 z-10">
                  <div className="flex items-center justify-center w-6 h-6 rounded bg-gray-100 hover:bg-gray-200 transition-colors">
                    <GripVertical className="h-4 w-4 text-gray-500" />
                  </div>
                </div>

                <div className="absolute top-2 right-2 flex space-x-1 z-10">
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => handleEdit(member)}
                  >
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
                        <AlertDialogTitle>
                          Are you absolutely sure?
                        </AlertDialogTitle>
                        <AlertDialogDescription>
                          You want to delete this team member!
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={() => handleDelete(Number(member.id))}
                        >
                          Delete
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </div>

              <CardContent className="flex flex-col items-center justify-center space-y-3 pt-4 pb-6 px-4">
                <Image
                  src={member?.profileImg || "/placeholder.svg"}
                  alt={member.name}
                  width={120}
                  height={120}
                  className="rounded-full object-cover bg-gray-200 w-32 h-32"
                />
                <h3 className="font-semibold text-lg text-center">
                  {member.name}
                </h3>
                <Badge variant="secondary" title={member.title}>
                  {member.title.length > 100
                    ? member.title.slice(0, 50) + "…"
                    : member.title}
                </Badge>
                <p className="text-sm text-muted-foreground">{member.role}</p>
                <p className="text-xs text-muted-foreground">
                  {member.address}
                </p>
                <div className="flex justify-center space-x-2 pt-2">
                  <Button size="sm" variant="outline" asChild>
                    <a href={`mailto:${member.email}`}>
                      <Mail className="h-4 w-4" />
                    </a>
                  </Button>
                  <Button size="sm" variant="outline" asChild>
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Linkedin className="h-4 w-4" />
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      <TeamModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingMember(null);
        }}
        onSave={handleSave}
        member={editingMember}
      />
    </div>
  );
}
