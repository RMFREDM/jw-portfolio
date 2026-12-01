"use client";

import { useState } from "react";
import { useEffect } from "react";

// define the url to get the forecast from
const forecastURL =
	"https://api.weather.gov/gridpoints/SLC/108,219/forecast?units=us";

export default function useForecast() {
	// use state to control forecast data
	const [forecast, setForecast] = useState({});
	const [isLoading, setIsLoading] = useState(true);

	// use an effect to fetch the forecast
	useEffect(() => {
		const getForecast = async () => {
			const response = await fetch(forecastURL, {
				method: "GET",
				headers: {
					"User-Agent": "jw-portfolio (rmfredm@stu.ccsdut.org)",
				},
			});
			if (response.ok) {
				const forecastData = await response.json();
				setForecast(forecastData.properties.periods[0]);
				setIsLoading(false);
			} else {
				setIsLoading(false);
			}
		};

		getForecast();
	}, []);

	// return loading and missing messages
	if (isLoading) return { loading: true };
	if (!forecast) return { noData: true };

	// return the forecast
	return forecast;
}
