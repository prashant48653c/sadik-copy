"use client"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { getBlog,Blog } from "@/service/blog.service"
import { useEffect,useState} from "react"
import Link from "next/link"
import toast from "react-hot-toast"
import { Spinner } from "@/components/ui/spinner"
export default function BlogPage() {
const [blogs,setBlogs]=useState<Blog[]>([]);
const [loading ,setLoading]=useState(true)
  useEffect(()=>{
  async function fetchBlogs(){
    try {
      const responce = await getBlog();
      if(responce){
        setBlogs(responce)
        setLoading(false)
      }
    } catch (error) {
       toast("no blogs availabe at the moment!")
       setLoading(false)
    }
  }
  fetchBlogs()
  },[])




  return (
    <div className="min-h-screen w-full flex flex-col items-center bg-gray-50">
      <div className="container w-11/12 mx-auto px-4 py-12">
        {/* Header */}
        <div className="mb-12">
          <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200 mb-4">
            Blogs
          </Badge>
         
        </div>

     

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {loading?<div><Spinner></Spinner></div>:blogs.map((post) => (
          
            <Card key={post.id} className="bg-white border border-[#0098B9] p-2 shadow-sm hover:shadow-md transition-shadow group cursor-pointer">
              <Link href={`/blog/${post.id}`}>
              <div className="relative">
                <img
                  src={post.thumbnailImg || "/placeholder.svg"}
                  alt={post.title}
                  width={300}
                  height={200}
                  className="w-full h-full object-cover rounded-t-lg"
                />
                <div className="absolute top-3 left-3">
                  <Badge className="bg-green-500 text-white text-xs px-2 py-1">{new Date(post.createdAt).toLocaleDateString()}
                  </Badge>
                </div>
            
              </div>

              <CardContent className="p-4">
                <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
                  {post.title}
                </h3>

                <p className="text-gray-600 text-sm mb-4 line-clamp-3">{post.content}</p>

             

                <Button
                  variant="ghost"
                  size="sm"
                  className="text-blue-600 hover:text-blue-700 p-0 h-auto font-medium group-hover:gap-2 transition-all"
                >
                  Read More
                  <ArrowRight className="w-3 h-3 ml-1 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
              </Link>
            </Card>
          ))}
        </div>

      

     
      </div>
    </div>
  )
}
