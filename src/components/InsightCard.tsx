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

/**
 * card: picture above text. list: the same, but a small picture beside the title on phones.
 * lead: a large picture beside the text on desktop.
 */
type Layout = "card" | "list" | "lead";

const layouts: Record<Layout, { link: string; img: string; text: string; excerpt: string }> = {
  card: { link: "block", img: "aspect-[3/2] w-full", text: "mt-4", excerpt: "block" },
  list: {
    link: "grid grid-cols-[7rem_minmax(0,1fr)] items-start gap-x-4 sm:block",
    img: "aspect-square w-full sm:aspect-[3/2]",
    text: "sm:mt-4",
    excerpt: "hidden sm:block",
  },
  lead: {
    link: "grid gap-x-12 gap-y-5 lg:grid-cols-[1.35fr_1fr] lg:items-center",
    img: "aspect-[3/2] w-full",
    text: "",
    excerpt: "block lg:mt-4",
  },
};

interface InsightCardProps {
  post: InsightPost;
  large?: boolean;
  layout?: Layout;
}

export const InsightCard = ({ post, large = false, layout = "card" }: InsightCardProps) => {
  const styles = layouts[layout];
  const isLead = layout === "lead";
  const titleSize = isLead || large ? "text-3xl lg:text-4xl" : layout === "list" ? "text-xl sm:text-2xl" : "text-2xl";
  return (
    <Link to={`/blog/${post.slug}`} className={`group ${styles.link}`} aria-label={`Read article: ${post.title}`}>
      <img
        src={getBlogImage(post.slug, "cover-800.webp") || post.img}
        alt=""
        width={600}
        height={400}
        loading={isLead ? "eager" : "lazy"}
        decoding="async"
        className={`rounded-lg object-cover ${large ? "aspect-[16/10] w-full" : styles.img}`}
      />
      <span className={`block ${styles.text}`}>
        <span className={`block font-heading font-bold leading-tight decoration-leaf decoration-2 underline-offset-4 group-hover:underline ${titleSize}`}>
          {post.title}
        </span>
        {post.excerpt && <span className={`mt-2 max-w-[65ch] type-body-sm ${styles.excerpt}`}>{post.excerpt}</span>}
        <span className="mt-2 block text-base text-muted-foreground">{post.topic}, <span className="whitespace-nowrap">{post.dateDisplay}</span></span>
      </span>
    </Link>
  );
};
