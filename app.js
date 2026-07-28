import React from "react";
import ReactDOM from "react-dom/client";


// Components...
/*
Header
    -logo
    -Nav items
Body
    -Search
    -Restaurant container
    -Restaurant card
Footer
    -copyright
    -links
    -address
    -contact
*/


const Header = ()=> {
    return (
        <div className="header">
            <div className="logo">
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8OuehiKgX4SAjQeOmZnepWy7EhtuqTcg0YR4JkXIGFg&s=10"/>
            </div>
            <div className="nav-items">
                <ul>
                    <li>Home</li>
                    <li>Contact Us</li>
                    <li>About</li>
                    <li>Help</li>
                    <li>Cart</li>
                    
                </ul>
            </div>

        </div>
    )
};

const RestroCard = (props) =>{
    return(
        <div className="res-card" style={{backgroundColor:"#9b9898"}}>
            <h3>{props.name}</h3>
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQZFcnA0ic2J7aKFnIbiQe_162HCFpokxlijmoaPNz07Q&s=10"/>
            <h4>{props.cuisine}</h4>
            <h4>{props.rating}</h4>
            <h4>{props.delivery}</h4>
        </div>
    )
}

const Body = ()=> {
    return(
        <div className="body">
            <div className="search">Search</div>
            <div className="restro-container">
                <RestroCard name="Balaji Restro" cuisine="Chinese, French, Asian" rating="4.4 star" delivery="Within 10 minutes"/>
                <RestroCard name="Shri Ram Restro" cuisine="North Indian, South Indian" rating="4.2 star" delivery= "Within 5 minutes"/>
                <RestroCard name="KFC" cuisine="Burger, Coke, Noodles" rating="4.5 star" delivery = "Within 2 minutes"/>
                
            </div>
        </div>
    )
};
const AppLayout = ()=> {
    return (
        <div className="app">
            <Header/>
            <Body/>
        </div>
    )
}



const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<AppLayout/>);