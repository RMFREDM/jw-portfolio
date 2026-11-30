// define a type for account objects
export type Account = {
	id: string;
	username: string;
	email: string;
	password: string;
	isAdmin: boolean;
};

// define a type for article objects
export type Article = {
	id: string;
	title: string;
	contents: string;
};

// define a type for comment objects
export type Comment = {
	id: string;
	content: string;
	articleid: string;
	accountid: string;
};

// define a type for project objects
export type Project = {
	title: string;
	image: string;
	url: string;
};

// define a type for forecast objects
export type Forecast = {
	loading: boolean;
	noData: boolean;
	number: number;
	name: string;
	startTime: string;
	endTime: string;
	isDaytime: boolean;
	temperature: number;
	temperatureUnit: string;
	windDirection: string;
	windSpeed: string;
	probabilityOfPrecipitation: { unitCode: string; value: number };
	shortForecast: string;
	detailedForecast: string;
};
