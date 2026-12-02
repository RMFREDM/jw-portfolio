export default function ArticleCommentsSectionSkeleton() {
	return (
		<div id="comments-section p-1">
			<h2 className="text-2xl font-serif">Comments</h2>
			<div className="border rounded overflow-scroll w-full min-h-25 max-h-100">
				<div className="flex flex-col align-left bg-gray-300 rounded-3xl p-3 m-1 h-20">
					<div className="flex justify-between">
						<p className=" whitespace-pre-wrap w-280"></p>
					</div>
				</div>
			</div>
		</div>
	);
}
