import api from "@/lib/axios";
export interface Carrier{
    id:number
    name:string
    email:string
    resume:string
    phoneNumber:string
    createdAt:Date
}

export async function getContact(){
    try {
        const responce =await api.get("/landing/careers");
        if(responce.data){
         return responce.data;
        }
    } catch (error) {
        throw error
    }
}
export async function addContact(data:FormData){
    try {
        const responce =await api.post("/landing/career",data);
        if(responce.data){
         return responce.data;
        }
    } catch (error) {
        throw error
    }
}
