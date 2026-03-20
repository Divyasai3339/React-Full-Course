import { useState } from "react";

const Home = () => {
    // let name = "Ram"
    const [name, setName] = useState('Hanuman');
    const [age, setAge] = useState(25);

    const handleClick = () => {
        // name = "Jai sri ram";
        // console.log(name);
        setName('Jai Sri Ram');
        setAge('∞')
    }
    return ( 
        <div className="home">
            <h2>Homepage</h2>
            <p>{name} is {age} years old</p>
            <button onClick={handleClick}>Click me</button>
        </div>
     );
}
 
export default Home;