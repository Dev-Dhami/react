const element = React.createElement("h1",{id:"first",className:"Rahul",style:{backgroundColor:"blue",color:"white"}},"hellow Coder Army");
// ReactDOM.render(element,document.getElementById("root"))  error


const element2= React.createElement("h1",{id:"sec",className:"Rahul",style:{backgroundColor:"red",color:"white"}},"kese ho");

const div1 = React.createElement("div",{},[element,element2]);

const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(element);
root.render(div1);