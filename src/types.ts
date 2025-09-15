export const pages = [
	'adding-calculator',
	'random-text',
	'electric-rats',
] as const;
export type Page = (typeof pages)[number];

export interface ElectricRat {
	name: string;
	atk: number;
	shiny: boolean;
}
