import { useState } from "react";
import "./Search.css";

function Search(){

const[searchterm,setsearchterm]=useState("")


    return(
        <div className='search-wrapper'>
            <input
            id='pokemon-name-search'
                type="text"
                placeholder="pokemon name ..."
                onChange={(e)=>setsearchterm(e.target.value)}
            />
            {searchterm}

            
        </div>
    )

}

export default Search