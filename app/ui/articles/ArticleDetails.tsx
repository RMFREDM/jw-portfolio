import getURLArticle from "@/app/lib/getURLArticle";
import ArticleCommentsSection from "./comments/ArticleCommentsSection";

export default async function ArticleDetails(props: {
	props: { params: Promise<{ id: string }> };
}) {
	const article = await getURLArticle(props.props);

	return (
		<div className="p-1">
			<h1 className="text-3xl font-serif">{article.title}</h1>
			<p className="whitespace-pre-wrap mb-10">{article.contents}</p>
			<ArticleCommentsSection articleId={article.id} />
		</div>
	);
}
