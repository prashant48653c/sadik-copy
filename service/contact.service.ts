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

export interface Employer {
    id: number
    companyName: string
    contactPerson: string
    email: string
    phoneNumber: string
    industry?: string
    jobTitle: string
    location: string
    requirements?: string
    urgency: string
    createdAt: Date
}

export async function getEmployers() {
    try {
        const response = await api.get("/landing/employers");
        if (response.data) {
            return response.data;
        }
    } catch (error) {
        throw error
    }
}

export async function addEmployer(data: {
    companyName: string;
    contactPerson: string;
    email: string;
    phoneNumber: string;
    industry?: string;
    jobTitle: string;
    location: string;
    requirements?: string;
    urgency: string;
}) {
    try {
        const response = await api.post("/landing/employer", data);
        if (response.data) {
            return response.data;
        }
    } catch (error) {
        throw error
    }
}