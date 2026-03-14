import { useState, useReducer, useMemo, useCallback } from "react";
import useFetchPhotos from "../hooks/useFetchPhotos";
import { favouritesReducer, initialState } from "../reducer/favouritesReducer";
import SearchBar from "./SearchBar";
import Spinner from "./Spinner";
import PhotoCard from "./photoCard";

export default function Gallery() {
  const { photos, loading, error } = useFetchPhotos();

  const [search, setSearch] = useState("");

  const [favs, dispatch] = useReducer(favouritesReducer, initialState);

  const handleSearch = useCallback((value) => {
    setSearch(value);
  }, []);

  const filteredPhotos = useMemo(() => {
    return photos.filter((photo) =>
      photo.author.toLowerCase().includes(search.toLowerCase()),
    );
  }, [photos, search]);

  const toggleFav = (id) => {
    dispatch({
      type: "TOGGLE_FAV",
      payload: id,
    });
  };

  if (loading) return <Spinner />;

  if (error) return <p className="text-center text-red-500">{error}</p>;

  return (
    <div className="p-4">
      <SearchBar search={search} onSearch={handleSearch} />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {filteredPhotos.map((photo) => (
          <PhotoCard
            key={photo.id}
            photo={photo}
            isFav={favs.includes(photo.id)}
            toggleFav={toggleFav}
          />
        ))}
      </div>
    </div>
  );
}
