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