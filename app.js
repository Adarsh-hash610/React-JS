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
        [React.createElement("h1",{id:"heading"},"this is h1 tag"), React.createElement("h2",{id:"heading"},"I am an h2 tag")]
    )],[
        React.createElement("div",
        {id:"child2"},
        [React.createElement("h1",{id:"heading"},"this is h1 tag of child2"), React.createElement("h2",{id:"heading"},"I am an h2 tag of child2")]
    )]
);
console.log(parent);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(parent);