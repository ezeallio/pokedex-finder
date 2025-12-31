import { useQuery } from "@tanstack/react-query";
import { ChangeEvent, JSX, useCallback } from "react";
import { getPokemonTypes } from "../api/apiPokedex";
import debounce from 'debounce';

export default function PokemonFilters(props: { setFilterName: (name: string) => void, setFilterType: (type: string) => void }): JSX.Element {
  const { data, isLoading } = useQuery({
    queryKey: ['pokemonTypes'],
    queryFn: async () => getPokemonTypes(),
    staleTime: 1000 * 60 * 5, // 5 minutes
  });

  const debouncedSearch = useCallback(
    debounce((nameSearch) => {
      props.setFilterName(nameSearch);
    }, 300), []);

  const filterNameChange = (event: ChangeEvent<HTMLInputElement>) => {
    debouncedSearch(event.target.value);
  };

  const filterTypeChange = (event: ChangeEvent<HTMLSelectElement>) => {
    props.setFilterType(event.target.value);
  };

  return (
    <div className="flex justify-center gap-4 w-[91%] md:w-full flex-col sm:flex-row">
      <input type="text" placeholder="Buscar..." className="rounded-full p-2 pl-5 md:w-140 w-full mt-2 bg-[#315BAA] text-white" onChange={filterNameChange} />

      {isLoading ?
        <select className="rounded-full p-2 pl-5 w-40 mt-2 bg-[#315BAA] text-white">
          <option value="">Todos</option>
        </select> :
        <select className="rounded-full p-2 pl-5 sm:w-40 mt-2 bg-[#315BAA] text-white" onChange={filterTypeChange}>
          <option value="">Todos</option>
          {data!.map((pokemonType) => <option key={pokemonType.name} value={pokemonType.name}>{pokemonType.name.charAt(0).toUpperCase() + pokemonType.name.slice(1)}</option>)}
        </select>
      }
    </div>
  );
}
