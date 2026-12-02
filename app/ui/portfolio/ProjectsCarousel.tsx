"use client";

import { Project } from "@/app/lib/definitions";
import ProjectDisplay from "./ProjectDisplay";
import { useState, useRef } from "react";

// define a list to hold the projects
const projectsList: Array<Project> = [
	{
		title: "App Router Code-along",
		image: "app-router",
		url: "https://tesd-1000-app-router-code-along.vercel.app/",
	},
	{
		title: "Recipe Database",
		image: "recipe-db",
		url: "https://recipe-db-orpin.vercel.app/",
	},
	{
		title: "TESD 1000 Code-alongs",
		image: "tesd-1000",
		url: "https://tesd-1000.vercel.app/",
	},
	{
		title: "Separating Events from Effects Code-along",
		image: "separating-events",
		url: "https://tesd-1000-separating-events-from-ef.vercel.app/",
	},
];

export default function ProjectsCarousel() {
	// use state and a ref to control the actively viewed project
	const [projectNum, setProjectNum] = useState(0);
	const projectsRef = useRef<HTMLElement[]>([]);

	function onDecrementProject() {
		let newProjectNum = projectNum - 1;
		if (newProjectNum < 0) {
			newProjectNum = projectsList.length - 1;
		}
		updateViewedProject(newProjectNum);
	}

	function onIncrementProject() {
		let newProjectNum = projectNum + 1;
		if (newProjectNum > projectsList.length - 1) {
			newProjectNum = 0;
		}
		updateViewedProject(newProjectNum);
	}

	function updateViewedProject(newProjectNum: number) {
		setProjectNum(newProjectNum);

		setProjectNum(newProjectNum);
		projectsRef.current[newProjectNum].scrollIntoView({
			behavior: "smooth",
			block: "nearest",
			inline: "center",
		});
	}

	return (
		<div
			id="project-carousel"
			className="border rounded bg-sky-100 p-1 w-screen md:w-200"
		>
			<h2 className="text-xl font-serif">View my projects!</h2>
			<nav id="scroll-buttons">
				<button
					onClick={onDecrementProject}
					className="border rounded bg-gray-200 active:bg-gray-300 hover:cursor-pointer hover:drop-shadow-xl h-fit px-1 mx-1"
				>
					&lt;
				</button>{" "}
				<button
					onClick={onIncrementProject}
					className="border rounded bg-gray-200 active:bg-gray-300 hover:cursor-pointer hover:drop-shadow-xl h-fit px-1 mx-1"
				>
					&gt;
				</button>
			</nav>
			<div className="flex justify-between overflow-hidden">
				{projectsList.map((project, i) => (
					<div
						key={i}
						ref={(element) => {
							projectsRef.current[i] = element as HTMLElement;
						}}
					>
						<ProjectDisplay project={project} />
					</div>
				))}
			</div>
		</div>
	);
}
