import { JSX, useState } from "react";
import PokemonFilters from "./PokemonFilters";
import PokemonGrid from "./PokemonGrid";
import titulo from "../assets/titulo.png";

export default function PokemonHome(): JSX.Element {
  const [filterName, setFilterName] = useState<string>("");
  const [filterType, setFilterType] = useState<string>("");

  return (
    <div className="flex flex-col items-center gap-6 mb-4 p-8">
      <img src={titulo} className="w-200" />
      <PokemonFilters setFilterName={setFilterName} setFilterType={setFilterType} />
      <PokemonGrid filterName={filterName} filterType={filterType} />
    </div>);
}
