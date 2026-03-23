import { useState } from "react";

const Home = () => {
    const [blogs, setBlogs] = useState([
        {title: 'My new Website', body: 'lorem ipsum...', author: 'Ram', id:1 },
        {title: 'My new Website2', body: 'lorem ipsum...', author: 'Seetha', id:2 },
        {title: 'My new Website3', body: 'lorem ipsum...', author: 'Lakshman', id:3 },
        {title: 'My new Website4', body: 'lorem ipsum...', author: 'Hanuman', id:3 },
    ]);
    return ( 
        <div className="home">
            {blogs.map( (blogs )=> (
                <div className="blog-preview" key={blogs.id}>
                    <h2> {blogs.title} </h2>
                    <p>Written by {blogs.author} </p>
                </div>
            ) )}
        </div>
     );
}
 
export default Home;