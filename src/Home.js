const Home = () => {

    const handleClick = (e) => {
        console.log("Hello, ninjas", e);
    }

    const handleClickAgain = (name, e) => {
        console.log('Jai ' + name, e.target);
    }

    return ( 
        <div className="home">
            <h2>HomePage</h2>
            {/* <button onClick={handleClick()}>Click me</button> */}
            {/* auto call above line */}

            <button onClick={handleClick}>Click me</button>
            {/* <button onClick={()=>{console.log('Hello')}}>Click me (same)</button> */}



            <br /><br /><br />
            {/* <button onClick={ () => {
                handleClickAgain('Sri Ram')
            }}>Click me Again</button> */}
                {/* above and below button same */}
            <button onClick={ (e) => handleClickAgain('Sri Ram', e) }>Click me Again</button>

        </div>
     );
}
 
export default Home;