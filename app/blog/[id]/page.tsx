"use client"
import BlogContent from '@/components/blog-content';
import {Blog,getBlogById}from "@/service/blog.service"
import { useEffect,useState } from 'react';
import toast from 'react-hot-toast';
import { Spinner } from '@/components/ui/spinner';
import { useParams } from 'next/navigation';


export default function BlogPage() {
 const [blog , setBlog]=useState<Blog>()
 const [loading,setLoading]=useState(true)
 const params=useParams()
  useEffect(()=>{
  async function fetchBLog(){
      try {
        const responce = await getBlogById(Number(params.id));
        if(responce){
            setBlog(responce);
            setLoading(false)
        }
        
    } catch (error) {
        setLoading(false)
        toast.error("something went wrong ")
    }

  }
  fetchBLog()
  },[])


  return (
   loading?<div className='w-full flex flex-col justify-center items-center min-h-screen'><Spinner></Spinner></div>:
      <BlogContent
        title={blog?.title}
        content={blog?.content}
        thumbnailImg={blog?.thumbnailImg}
        createdAt={blog?.createdAt}
      />
  
  );
}
