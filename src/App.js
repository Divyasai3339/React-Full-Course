import './App.css';

function App() {
  const title = 'Welcome to the new blog';
  const likes = 50;
  const person = { name: 'ram', age:30 }
  const link = "https://www.google.com"

  return (
    <div className="App">
        <div className='content'>
        <h1>{ title }</h1>
        <p>Likes { likes } times</p>

        {/* <p>{ person }</p> */}

        <p>{ 10 }</p>
        <p>{ "Hello World" }</p>

        <p>{ [1,2,3,4,5] }</p>

        <p>{ Math.random() * 20 }</p>

        <a href={link} target='_blank'>Google site</a>



        <p>{ person.name }</p>
        </div>
    </div>
  );
}

export default App;
