import api from "@/lib/axios";

export  async function fetchCarousel(){
        try {
            const response = await api.get("/landing/carousel");
            return response.data.image;
        } catch (error) {
            console.error(error);
            return error;
        }
    }
export  async function addCarousel(data:FormData){
        try {
            const response = await api.patch("/landing/carousel",data);
            return response.data;
        } catch (error) {
            console.error(error);
            return error;
        }
    }
export  async function deleteCarousel(id:number){
        try {
            const response = await api.delete(`/landing/carousel/${id}`);
            return response.data;
        } catch (error) {
            console.error(error);
            return error;
        }
    }