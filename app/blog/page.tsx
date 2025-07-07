import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, ArrowRight } from "lucide-react"

export default function BlogPage() {
const blogPosts = [
  {
    id: 1,
    title: "If you are a young hospitality professional working in the Gulf this article is for you!",
    excerpt: "Being the CEO of a hospitality recruitment company I receive a lot of resumes from hospitality...",
    image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?crop=entropy&cs=tinysrgb&fit=crop&h=200&w=300",
    date: "Aug 2024",
    readTime: "5 min read",
    category: "Career Advice",
  },
  {
    id: 2,
    title: "How To Make Your Chef CV Stand Out",
    excerpt: "Having a good CV is vital if you are looking to move on in your career...",
    image: "https://images.unsplash.com/photo-1543353071-873f17a7a088?crop=entropy&cs=tinysrgb&fit=crop&h=200&w=300",
    date: "Aug 2024",
    readTime: "4 min read",
    category: "CV Tips",
  },
  
  {
    id: 4,
    title: "Vira's Vision for the Future",
    excerpt: "Most of us take life as it comes. We are so focused on the current events...",
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?crop=entropy&cs=tinysrgb&fit=crop&h=200&w=300",
    date: "Aug 2024",
    readTime: "3 min read",
    category: "Leadership",
  },
  {
    id: 5,
    title: "Essential Skills for International Hospitality Workers",
    excerpt:
      "Working in international hospitality requires a unique set of skills that go beyond technical expertise...",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?crop=entropy&cs=tinysrgb&fit=crop&h=200&w=300",
    date: "Jul 2024",
    readTime: "7 min read",
    category: "Skills Development",
  },

];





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
          {blogPosts.map((post) => (
            <Card key={post.id} className="bg-white border border-[#0098B9] p-2 shadow-sm hover:shadow-md transition-shadow group cursor-pointer">
              <div className="relative">
                <img
                  src={post.image || "/placeholder.svg"}
                  alt={post.title}
                  width={300}
                  height={200}
                  className="w-full h-full object-cover rounded-t-lg"
                />
                <div className="absolute top-3 left-3">
                  <Badge className="bg-green-500 text-white text-xs px-2 py-1">{post.date}</Badge>
                </div>
            
              </div>

              <CardContent className="p-4">
                <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-blue-600 transition-colors">
                  {post.title}
                </h3>

                <p className="text-gray-600 text-sm mb-4 line-clamp-3">{post.excerpt}</p>

             

                <Button
                  variant="ghost"
                  size="sm"
                  className="text-blue-600 hover:text-blue-700 p-0 h-auto font-medium group-hover:gap-2 transition-all"
                >
                  Read More
                  <ArrowRight className="w-3 h-3 ml-1 group-hover:translate-x-1 transition-transform" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

      

     
      </div>
    </div>
  )
}
