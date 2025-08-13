const heading = React.createElement("h1", { id: "heading" }, [
  React.createElement("div", {}, [
    React.createElement("div", {}, [
      React.createElement("h1", {}, "Hello"),
      React.createElement("h2", {}, "Hell2"),
    ]),
  ]),
  React.createElement("div", {}, [
    React.createElement("div", {}, [
      React.createElement("h1", {}, "Hello"),
      React.createElement("h2", {}, "Hell2"),
    ]),
  ]),
]);

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(heading);
