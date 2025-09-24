import api from "@/lib/axios";

export interface Specialization {
  title: string;
  description: string;
  image?: string; // Added this since it's used in the JSON
}



export interface Service {
  id: number
  serviceType: string
  heading: string
  subheading: string
  image: string
  image2: string
  image3:string
  feature: string[]
  benefit: Array<{
    title: string
    subtitle: string
  }>
  specialization: Array<{
    title: string
    description: string
    image: string
  }>
  advertisements: Array<{
    title: string
    image: string
    id: number
  }>
}

export async function getService(): Promise<Service[]> {
  try {    
    const response = await api.get("/landing/service");
    return response.data || [];
  } catch (error) {
    console.error("Error fetching services:", error);
    return [];
  }
}

export async function createService(formdata: FormData): Promise<boolean> {
  try {
    const response = await api.patch("/landing/service", formdata, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return true;
  } catch (error) {
    console.error("Error creating service:", error);
    return false;
  }
}

export async function updateService(formdata: FormData,id:number): Promise<boolean> {
  try {
    const response = await api.patch(`/landing/service/${id}`, formdata, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return true;
  } catch (error) {
    console.error("Error creating service:", error);
    return false;
  }
}

export async function updateSpecialization(formdata: FormData,id:number): Promise<boolean> {
  try {
    const response = await api.patch(`/landing/specialization/${id}`, formdata, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return true;
  } catch (error) {
    console.error("Error updating specialization:", error);
    return false;
  }
}
export async function uploadSpecializationOnService(formdata: FormData,id:number): Promise<boolean> {
  try {
    const response = await api.post(`/landing/specialization/${id}`, formdata, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return true;
  } catch (error) {
    console.error("Error updating specialization:", error);
    return false;
  } 
}
export async function deleteSpecialization(id: number): Promise<boolean> {
  try {
    const response = await api.delete(`/landing/specialization/${id}`);
    return true;
  } catch (error) {
    console.error("Error deleting specialization:", error);
    return false;
  }
}
export async function deleteService(id: number): Promise<boolean> {
  try {
    const response = await api.delete(`/landing/service/${id}`);
    return true;
  } catch (error) {
    console.error("Error deleting service:", error);
    return false;
  }
}

export async function getServiceById(id: number): Promise<Service | null> {
  try {
    const response = await api.get(`/landing/service/${id}`);
    return response.data.data || null;
  } catch (error) {
    console.error("Error fetching service by id:", error);
    return null;
  }
}
