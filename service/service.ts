import api from "@/lib/axios";
export interface Service {
  id: string
  serviceType: string
  image: string
}

export async function getService(){
    try {    
    const response = await api.get("/landing/service");
    return response.data
    } catch (error) {
        console.error(error);
    }
}

export async function createService(formdata:FormData){
    try {
        const response=await api.patch("/landing/service",formdata);
        return response.data
    } catch (error) {
        console.error(error)
    }
}

export async function deleteService (id:Number){
    try {
        const response=await api.delete(`/landing/service/${id}`);
        return response.data;
    } catch (error) {
        console.error(error)
    }
}