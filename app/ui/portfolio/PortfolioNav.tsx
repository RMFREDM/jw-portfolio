import Link from "next/link";
import AccountNavSection from "../account/AccountNavSection";
import { Suspense } from "react";
import AccountNavSectionSkeleton from "../account/AccountNavSectionSkeleton";
import WeatherNavSection from "../weather/WeatherNevSection";
import WeatherNavSectionSkeleton from "../weather/WeatherNavSectionSkeleton";

export default function PortfolioNav() {
	return (
		<nav
			id="portfolio-nav"
			className="bg-sky-100 rounded h-fit flex flex-row p-1 px-10 justify-between"
		>
			<Link
				href={"/"}
				className="text-default hover:text-blue-500 hover:tracking-wide active:text-indigo-800 w-fit mx-1 p-1"
			>
				Home
			</Link>
			<Link
				href={"/articles"}
				className="text-default hover:text-blue-500 hover:tracking-wide active:text-indigo-800 w-fit mx-1 p-1"
			>
				Articles
			</Link>
			<Suspense fallback={<AccountNavSectionSkeleton />}>
				<AccountNavSection />
			</Suspense>
			<Suspense fallback={<WeatherNavSectionSkeleton />}>
				<WeatherNavSection />
			</Suspense>
		</nav>
	);
}
