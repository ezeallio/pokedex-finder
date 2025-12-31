import "./App.css"
import { JSX } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import PokemonHome from "./components/PokemonHome";

const queryClient = new QueryClient();

export default function App(): JSX.Element {
	return (
		<QueryClientProvider client={queryClient}>
				<PokemonHome />
		</QueryClientProvider>
	);
}
