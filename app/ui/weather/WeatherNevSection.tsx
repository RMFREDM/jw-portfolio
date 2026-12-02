"use client";

import { Forecast } from "@/app/lib/definitions";
import useForecast from "@/app/lib/useForecast";

export default function WeatherNavSection() {
	const forecast = useForecast() as Forecast;

	if (forecast.loading) {
		return (
			<p className="flex justify-center text-default w-fit mx-1 p-1 animate-pulse">
				Loading forecast...
			</p>
		);
	} else if (forecast.noData) {
		return (
			<p className="flex justify-center text-default w-fit mx-1 p-1">
				No forecast data.
			</p>
		);
	} else {
		return (
			<p className="flex justify-center text-default w-fit mx-1 p-1">
				{`${forecast.temperature}`}&#176;
				{`${forecast.temperatureUnit} ${forecast.shortForecast}`}
			</p>
		);
	}
}
