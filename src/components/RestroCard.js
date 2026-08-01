import { CDN_URL } from "../utils/constants";

const RestroCard = (props) =>{
    const {resData} = props;

    const {
        cloudinaryImageId, 
        name, 
        avgRating, 
        cuisines,
        costForTwo
    } = resData?.info;       //this is called as optional chaining....


    return(
        <div className="res-card" style={{backgroundColor:"#b4abab"}}>
            <h3>{name}</h3>
            <img src={
               CDN_URL + cloudinaryImageId
            }
            />
            <h4>{cuisines.join(", ")}</h4>
            <h4>{avgRating}</h4>
            <h4>{costForTwo}</h4>
            <h4>{resData.info.sla.deliveryTime} minutes</h4>
        </div>
    )
}
export default RestroCard;