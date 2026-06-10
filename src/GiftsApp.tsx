import { useState } from "react";
import { GifList } from "./gifs/components/GifList";
import { PreviousSearches } from "./gifs/components/PreviousSearches";
import { mockGifs } from "./mock-data/gifs.mock";
import { CustomHeader } from "./shared/components/CustomHeader";
import { SearchBar } from "./shared/components/SearchBar";

export const GitfsApp = () => {

  const [previousTerms, setPreviousTerms] = useState(['dragon ball z']);
  
  const handleTermClicked = (term: string) => {
    console.log({ term });
  }

  return (
    <>
      <CustomHeader
        title="Buscador de Gifts"
        description="Descubre y comparte el Gift perfecto"
      />
      <SearchBar placeholder="Buscar gifs"/> 
      <PreviousSearches searches={previousTerms} onLabelClicked={handleTermClicked}/>
      <GifList gifs={mockGifs}/>
    </>
  );
};
