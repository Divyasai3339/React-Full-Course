import { useEffect, useState } from "react";
import BlogList from "./BlogList";

const Home = () => {
    const [blogs, setBlogs] = useState(null);
    const [isPending, setIsPending] = useState(true);
    const [error, setError] = useState(null);

  
    useEffect( () =>{
      setTimeout( () => {
        fetch('http://localhost:8888/blogss')
          .then(res => {
            // console.log(res)
            if(!res.ok){
              throw Error('Could no fetch the data for the resource');
            }
              return res.json()
          })
          .then( data => {
                  // console.log(data);
                  setBlogs(data);
                  setIsPending(false);
                  setError(null);
          })
          .catch((err) => {
              // console.log(err.message);
              setIsPending(false);
              setError(err.message);
          })
      },1000); // loading msg
       
    }, []);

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