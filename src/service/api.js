const API_KEY = import.meta.env.VITE_OMDB_API_KEY;

//  http://www.omdbapi.com/?i=tt3896198&apikey=4bb93832
console.log(API_KEY);

async function fetchMovies(searchTerm){
   const response = await fetch(`http://www.omdbapi.com/?s=$${searchTerm}&apikey=${API_KEY}`); // promise

   const data = await response.json();

   return data;
}

export default fetchMovies;