import RestroCard from "./RestroCard";
import resList from "../utils/mockData";
const Body = ()=> {
    return(
        <div className="body">
            <div className="search">Search</div>
            <div className="restro-container">
                {
                    resList.map((e)=>(
                        <RestroCard key ={e.info.id} resData = {e}/>

                    ))
                }
                
            </div>
        </div>
    );
};
export default Body;