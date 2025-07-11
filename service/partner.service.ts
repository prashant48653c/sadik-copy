"use client"

import api from "@/lib/axios";

 export interface Partner {
  id: string
  image: string
}
export async function fetchPartners(){
    try {
        const responce = await api.get("/landing/partner");
        return responce.data;
    } catch (error) {
        console.error(error);
        throw new Error("failed to fetch partners");
    }
}

export async function deletePartners(id:number){
    try {
       const responce = await api.delete(`/landing/partner/${id}`)
       if(responce.data.message==="Partner deleted"){
        return responce.data;
       }
    } catch (error) {
        console.error(error);
        throw new Error("failed to delete partner")
    }
}

export async function createPartner(data:FormData){
    try {
        const responce=await api.patch("/landing/partner",data);
        if(responce.data){
             return responce.data;
            }
        }
    catch (error) {
        console.error(error);
        throw new Error("failed to create partner")
    }}
