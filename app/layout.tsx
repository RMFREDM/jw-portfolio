import type { Metadata } from "next";
import { gideon, inter } from "./ui/fonts";
import "./globals.css";
import PortfolioNav from "./ui/portfolio/PortfolioNav";

export const metadata: Metadata = {
	title: {
		template: "%s | JW Portfolio",
		default: "JW Portfolio",
	},
	description: "A personal portfolio for JW",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
	return (
		<html
			lang="en"
			className={`${inter.variable} ${gideon.variable} h-full antialiased`}
		>
			<body className="font-sans h-full w-full">
				<PortfolioNav />
				{children}
			</body>
		</html>
	);
}
