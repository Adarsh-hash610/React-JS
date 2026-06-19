import React from "react";
import ReactDOM from "react-dom/client";

// React element
const title = ( 
    <h1 id="heading" className="head" tabIndex="5">
        This is a title element.
        </h1>
);

// React functional component 
// Component composition
const HeadingComponent = ()=>{
    return (<div id="container">
        {title}
    <h1 id="heading">React functional component</h1>
    </div>
    )
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<HeadingComponent/>);