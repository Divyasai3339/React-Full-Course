import { useEffect, useState } from "react";
import BlogList from "./BlogList";
import useFetch from "./useFetch";

const Home = () => {

  const {data: blogs, isPending, error} = useFetch('http://localhost:8888/blogs');
   

    return ( 
        <div className="home">
            { error && <div style={{color:'white',backgroundColor:'#3a2970',padding:'15px'}}> {error} </div> }
            {
                isPending && <div>Loading...</div>
            }
        {blogs && <BlogList blogs={blogs} title="All Blogs...!" />}

        </div>
     );
}
 
export default Home;