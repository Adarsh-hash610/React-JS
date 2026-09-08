import RestroCard from "./RestroCard";
// import resList from "../utils/mockData";
import { useState, useEffect } from "react";

const Body = ()=> {
    const [listOfRestro, setlistOfRestro] = useState([]);

    useEffect(()=>{
        fetchData();
    },[]);

    const fetchData = async () => {
    try {
        const data = await fetch(
            "https://www.swiggy.com/dapi/restaurants/list/v5?lat=26.4148245&lng=80.23213129999999&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING"
        );

        const json = await data.json();
        console.log(json)


        const restaurants =
        json?.data?.cards[4]?.card?.card?.gridElements?.infoWithStyle?.restaurants;

        setlistOfRestro(restaurants || []);

    } catch (error) {
        console.error("Error:", error);
    }
};

    return(
        <div className="body">
            <div className="filter">
                <button className="filter-btn" onClick={()=>{
                    const filteredList = listOfRestro.filter(
                        (res)=> res.info.avgRating > 4.1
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