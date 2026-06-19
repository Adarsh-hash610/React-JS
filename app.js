import React from "react";
import ReactDOM from "react-dom/client";

// JSX - HTMl-like or XML-like syntax...
// JSX(transpiles before it reaches to js) - PARCEL - Bable
// JSX => React.createElement => ReactElement- JS object => HTMLElement(render).
// Bable is a javascript compiler or transpiler.
const jsxHeading = <h1 id="heading">React using JSX</h1>

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(jsxHeading);