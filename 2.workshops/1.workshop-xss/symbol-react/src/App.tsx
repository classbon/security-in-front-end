import "./App.css";

function App() {
  const element = <div>Hello</div>;
  console.log(element);

  const malicious = {
    type: "div",
    props: {
      dangerouslySetInnerHTML: { __html: "Hello" },
    },
  };

  const root = document.getElementById("root");
  console.log(root);

  const userInput = "<img src='x' onerror=alert(1)>";
  return (
    <>
      <div>{userInput}</div>
      {/* <div dangerouslySetInnerHTML={{ __html: userInput }}></div> */}
      {/* {malicious} */}
    </>
  );
}

export default App;
