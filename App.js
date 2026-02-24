const heading = React.createElement("h1",{id:"parent"},[
    React.createElement("div", {id: "child"},[
        React.createElement("h1", {}, "iam h1 tag"),
        React.createElement("h2",{},"iam h2 tag")
    ])
]);
 const root  = ReactDOM.createRoot(document.getElementById("root"));
 root.render(heading); 