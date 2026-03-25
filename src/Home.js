import { useState } from "react";
import BlogList from "./BlogList";

const Home = () => {
    const [blogs, setBlogs] = useState([
        {title: 'My new Website', body: 'lorem ipsum...', author: 'Ram', id:1 },
        {title: 'My new Website2', body: 'lorem ipsum...', author: 'Seetha', id:2 },
        {title: 'My new Website3', body: 'lorem ipsum...', author: 'Lakshman', id:3 },
        {title: 'My new Website4', body: 'lorem ipsum...', author: 'Hanuman', id:4 },
    ]);
    return ( 
        <div className="home">
            <BlogList blogs={blogs} title="All Blogs...!" />
        </div>
     );
}
 
export default Home;