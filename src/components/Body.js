import RestroCard from "./RestroCard";
import resList from "../utils/mockData";
import { use, useState } from "react";

const Body = ()=> {
    const [listOfRestro, setlistOfRestro] = useState(resList);
    return(
        <div className="body">
            <div className="filter">
                <button className="filter-btn" onClick={()=>{
                    const filteredList = listOfRestro.filter(
                        (res)=> res.info.avgRating > 4.4
                    );
                    setlistOfRestro(filteredList);

                }}>Top Rated Restaurants</button>
            </div>
            <div className="restro-container">
                {
                    listOfRestro.map((e)=>(
                        <RestroCard key ={e.info.id} resData = {e}/>

                    ))
                }
                
            </div>
        </div>
    );
};
export default Body;