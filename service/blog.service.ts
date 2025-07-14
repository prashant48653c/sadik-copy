import api from "@/lib/axios";

export interface Blog {
  id: string
  thumbnailImg: string
  title: string
  createdAt: string
  content: string
  
}

export async function getBlog(){
    try {
        const responce = await api.get("/landing/blogs")
        if(responce.data){
            return responce.data
        }
    } catch (error) {
        throw error;
    }
}


  export async function addBlog(data:FormData){
    try {
        const responce=await api.post("/landing/blog",data)
        if(responce.data){
            return responce.data;
        }
    } catch (error) {
        throw error;
    }
}
  export async function editBlog(data:FormData,id:number){
    try {
        const responce=await api.patch(`/landing/blog/${id}`,data)
        if(responce.data){
            return responce.data;
        }
    } catch (error) {
        throw error;
    }
}
  export async function deleteBlog(id:number){
    try {
        const responce=await api.delete(`/landing/blog/${id}`)
        if(responce.data){
            return responce.data;
        }
    } catch (error) {
        throw error;
    }
}
  export async function getBlogById(id:number){
    try {
        const responce=await api.get(`/landing/blogs/${id}`)
        if(responce.data){
            return responce.data;
        }
    } catch (error) {
        throw error;
    }
}

