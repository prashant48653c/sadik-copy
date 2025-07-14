'use client';

import { Badge } from '@/components/ui/badge';
import { format } from 'date-fns';
import { Textarea } from './ui/textarea';
interface BlogProps {
  title: string|undefined;
  content: string|undefined;
  thumbnailImg: string|undefined;
  createdAt: string|undefined;
}

export default function BlogContent({
  title,
  content,
  thumbnailImg,
  createdAt
}: BlogProps) {
  return (
    <div className="max-w-11/12 min-h-screen mx-auto p-6">
      <div className="relative">
        <img
          src={thumbnailImg}
          alt={title}
          className="w-full h-64 object-cover rounded-md mb-6"
        />
        <div className="absolute top-3 left-3">
          <Badge className="bg-green-500 text-white text-xs px-2 py-1">
            {format(new Date(createdAt||""), 'MMMM d, yyyy')}
          </Badge>
        </div>
      </div>
      <h1 className="text-3xl font-bold mb-4">{title}</h1>
<article className="prose prose-neutral dark:prose-invert max-w-none whitespace-pre-line">
  {content}
</article>



    </div>
  );
}
