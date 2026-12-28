import { Link } from "react-router-dom";
import { getBlogImage } from "@/lib/content";

interface InsightPost {
  slug?: string;
  title?: string;
  excerpt?: string;
  topic?: string;
  dateDisplay?: string;
  img?: string;
}

export const InsightCard = ({ post, large = false }: { post: InsightPost; large?: boolean }) => (
  <Link to={`/blog/${post.slug}`} className="group block" aria-label={`Read article: ${post.title}`}>
    <img
      src={getBlogImage(post.slug, "cover-800.webp") || post.img}
      alt=""
      width={600}
      height={400}
      loading="lazy"
      decoding="async"
      className={`w-full rounded-lg object-cover ${large ? "aspect-[16/10]" : "aspect-[3/2]"}`}
    />
    <span className={`mt-4 block font-heading font-bold leading-tight decoration-leaf decoration-2 underline-offset-4 group-hover:underline ${large ? "text-3xl lg:text-4xl" : "text-2xl"}`}>
      {post.title}
    </span>
    {post.excerpt && <span className="mt-2 block max-w-[65ch] type-body-sm">{post.excerpt}</span>}
    <span className="mt-2 block text-base text-muted-foreground">{post.topic}, {post.dateDisplay}</span>
  </Link>
);
