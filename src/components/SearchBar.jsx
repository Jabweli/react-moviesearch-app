import React from 'react'

export default function SearchBar({searchTerm, setSearchTerm, onSearch}) {

    const handleSubmit = (e) => {
        e.preventDefault();
        if(!searchTerm.trim()) return;

        onSearch();
    }

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
        <input 
            type='text' 
            placeholder='Search movie here....' 
            value={searchTerm} 
            onChange={(event) => setSearchTerm(event.target.value)}
        />
        <button type='submit'>Search</button>
    </form>
  )
}
