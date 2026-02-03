import React from 'react'
import './SearchBar.css'

export default function SearchBar({searchTerm, setSearchTerm, onSearchTerm}) {
  
  function handleSearchTerm(event){
    setSearchTerm(event.target.value);
  }

  function handleOnSearchTerm(){
    onSearchTerm(searchTerm);
  }
  
  
  return (
    
    //
        <div className="SearchBar" >
            <input placeholder="Enter A Song, Album, or Artist"
            onChange={handleSearchTerm}
            value = {searchTerm}
             />
            <button className="SearchButton"
              onClick={handleOnSearchTerm}
            >
              SEARCH
              </button>
        </div>
    
  )
}
