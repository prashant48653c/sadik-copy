import api from "@/lib/axios";

export interface CarouselItem {
  id: number;
  image: string;
}

export async function fetchCarousel(): Promise<CarouselItem[]> {
  try {
    const response = await api.get("/landing/carousel");
    console.log("Fetched carousel:", response.data);
    return response.data || [];
  } catch (error) {
    console.error("Error fetching carousel:", error);
    return [];
  }
}

export async function addCarousel(data: FormData): Promise<boolean> {
  try {
    const response = await api.patch("/landing/carousel", data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    console.log("Added carousel item:", response.data);
    return true;
  } catch (error) {
    console.error("Error adding carousel:", error);
    return false;
  }
}

export async function deleteCarousel(id: number): Promise<boolean> {
  try {
    const response = await api.delete(`/landing/carousel/${id}`);
    console.log("Deleted carousel item:", response.data);
    return true;
  } catch (error) {
    console.error("Error deleting carousel:", error);
    return false;
  }
}

export async function updateCarousel(id: number, data: FormData): Promise<boolean> {
  try {
    const response = await api.patch(`/landing/carousel/${id}`, data, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    console.log("Updated carousel item:", response.data);
    return true;
  } catch (error) {
    console.error("Error updating carousel:", error);
    return false;
  }
}

export interface ReorderData {
  id: number;
  order: number;
}
 
export async function reorderBanner(orderData: ReorderData[]): Promise<boolean> {
  try {
    const response = await api.post('/landing/carousel/reorder',  
       orderData
    );

     console.log(response.data)
 
    return response.data;
  } catch (error) {
    console.error('Error reordering team:', error);
    return false;
  }
}