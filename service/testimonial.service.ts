import api from "@/lib/axios";

export interface Testimonial {
  id: string
  logo: string
  title: string
  subtitle: string
  content?: string
}
export async function getTestimonial(){
    try {
        const responce = await api.get("/landing/testimonials")
        if(responce.data){
            return responce.data
        }
    } catch (error) {
        throw error;
    }
}

  export async function addTestimonial(data:FormData){
    try {
        const responce=await api.post("/landing/testimonial",data)
        if(responce.data){
            return responce.data;
        }
    } catch (error) {
        throw error;
    }
}
  export async function editTestimonial(data:FormData,id:number){
    try {
        const responce=await api.patch(`/landing/testimonial/${id}`,data)
        if(responce.data){
            return responce.data;
        }
    } catch (error) {
        throw error;
    }
}
  export async function deleteTestimonial(id:number){
    try {
        const responce=await api.delete(`/landing/testimonial/${id}`)
        if(responce.data){
            return responce.data;
        }
    } catch (error) {
        throw error;
    }
}
