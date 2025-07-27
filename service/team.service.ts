import api from "@/lib/axios";

export interface TeamMember {
  id: string
  name: string
  address: string
  role: string
  title: string
  linkedin: string
  link:string
  email: string
  profileImg: string
}
export async function getTeam(){
    try {
        const responce = await api.get("/landing/team");
       if(responce.data){
        return responce.data;
       }
    } catch (error) {
        console.error(error);
        throw error
    }
}
export async function deleteTeam(id:number){
    try {
        const responce = await api.delete(`/landing/team/${id}`);
       if(responce.data){
        return responce.data;
       }
    } catch (error) {
        console.error(error);
        throw error
    }
}
export async function updateTeam(id:number,data:FormData){
    try {
        const responce = await api.patch(`/landing/team/${id}`,data);
       if(responce.data){
        return responce.data;
       }
    } catch (error) {
        console.error(error);
        throw error
    }
}
export async function createTeam(data:FormData){
    try {
        const responce = await api.post(`/landing/team`,data);
       if(responce.data){
        return responce.data;
       }
    } catch (error) {
        console.error(error);
        throw error
    }
}