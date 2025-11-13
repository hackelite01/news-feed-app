import { Card, CardBody, CardFooter, Chip, Divider, Image, Link } from "@nextui-org/react";
import { FiExternalLink, FiClock, FiUser, FiCheckCircle } from "react-icons/fi";

export default function NewsCard({ article, index }) {
  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now - date) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return "Just now";
    if (diffInHours < 24) return `${diffInHours}h ago`;
    if (diffInHours < 48) return "Yesterday";
    return date.toLocaleDateString();
  };

  return (
    <Card 
      key={index} 
      className="group hover:shadow-xl transition-all duration-300 border border-slate-200 hover:border-blue-400 bg-white overflow-hidden hover:-translate-y-1"
    >
      {/* Image Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-slate-50 to-slate-100 h-56 w-full">
        <Image
          alt="news-image"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          src={article.urlToImage || "newspaper.png"}
          fallbackSrc="newspaper.png"
          removeWrapper
          classNames={{
            img: "w-full h-full object-cover"
          }}
        />
        {/* Verified Badge */}
        <div className="absolute top-3 left-3">
          <Chip 
            size="sm" 
            variant="flat"
            className="bg-green-500/90 backdrop-blur-sm text-white font-bold shadow-md border border-green-400"
            startContent={<FiCheckCircle size={14} className="text-white" />}
          >
            Verified
          </Chip>
        </div>
        {/* Source Badge */}
        <div className="absolute top-3 right-3">
          <Chip 
            size="sm" 
            variant="flat"
            className="bg-blue-500/90 backdrop-blur-sm text-white font-semibold shadow-md border border-blue-400"
          >
            {article.apiSource || article.source}
          </Chip>
        </div>
      </div>

      {/* Content Section */}
      <CardBody className="p-5 gap-3 bg-gradient-to-b from-white to-slate-50">
        {/* Title */}
        <h3 className="text-lg font-bold text-slate-800 line-clamp-3 leading-snug group-hover:text-blue-700 transition-colors">
          {article.title}
        </h3>

        {/* Metadata */}
        <div className="flex items-center gap-4 text-xs text-slate-600 flex-wrap">
          {article.author && article.author !== "Unknown" && article.author !== "anonymous" && (
            <div className="flex items-center gap-1.5 bg-slate-100 px-2 py-1 rounded-md">
              <FiUser size={12} className="text-blue-600" />
              <span className="line-clamp-1 font-medium">{article.author}</span>
            </div>
          )}
          {article.publishedAt && (
            <div className="flex items-center gap-1.5 bg-slate-100 px-2 py-1 rounded-md">
              <FiClock size={12} className="text-blue-600" />
              <span className="font-medium">{formatDate(article.publishedAt)}</span>
            </div>
          )}
        </div>
      </CardBody>

      <Divider className="bg-slate-200" />

      {/* Footer - Trust-themed */}
      <CardFooter className="p-4 bg-slate-50 border-t border-slate-200">
        <Link 
          isExternal 
          href={article.url} 
          className="flex items-center justify-between w-full group/link"
        >
          <div className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-bold">
            <FiCheckCircle size={16} className="text-green-500" />
            <span>Read Trusted Article</span>
          </div>
          <FiExternalLink 
            size={18} 
            className="text-blue-500 group-hover/link:translate-x-1 group-hover/link:text-blue-700 transition-all" 
          />
        </Link>
      </CardFooter>
    </Card>
  );
}
