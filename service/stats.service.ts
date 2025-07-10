import api from "@/lib/axios";

export interface StatsData {
  id: number
  years: number
  placements: number
  services: number
  countriesServed: number
  team: number
  database: number
  createdAt: string
  updatedAt: string
}

export async function getStats(){
    try {
        const response = await api.get("/landing/stat");
        console.log("Fetched stats:", response.data);
        return response.data;
    } catch (error) {
        console.error("Error fetching stats:", error);
        return null;
    }
}

export async function updateStats(data:Omit<StatsData, "id" | "createdAt" | "updatedAt">){
    try {
        const response=await api.patch("/landing/stat",data);
        console.log("updated data" , response.data);
        return response.data
    } catch (error) {
        console.error("Error updating stats" , error);
        
    }

}