import React from "react";
import ReactDOM from "react-dom/client";
// const heading = React.createElement('h1',
//     {id:"heading"},
//     "Namaste India!!"
// );

// Adding nested structure...

// const parent =React.createElement("div",
//     {id:"parent"},
//     React.createElement("div",
//         {id:"child"},
//         React.createElement("h1",
//             {id:"heading"},
//             "this is h1 tag"
//         )
//     )
// );

// Adding the sibling...
const parent =React.createElement("div",
    {id:"parent"},
    [React.createElement("div",
        {id:"child"},
        [React.createElement("h1",{id:"heading"},
            "Namaste India!!"), 
            React.createElement("h2",
                {id:"heading"},
                "I am an h2 tag")]
    )]
);


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(parent);