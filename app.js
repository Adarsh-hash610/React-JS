import React from "react";
import ReactDOM from "react-dom/client";


const TitleComponent =()=>( 
    <h1 id="heading" className="head" tabIndex="5">
        This is a title component.
        </h1>
);

// React functional component 
// Component composition
const HeadingComponent = ()=>{
    return (<div id="container">
    <h1 id="heading">React functional component</h1>
    <TitleComponent/>
    </div>
    )
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<HeadingComponent/>);