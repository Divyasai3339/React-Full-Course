// custom hook
import { useState, useEffect } from "react";

const useFetch = (url) => {
        const [data, setData] = useState(null);
    const [isPending, setIsPending] = useState(true);
    const [error, setError] = useState(null);

    useEffect( () =>{
      setTimeout( () => {
        fetch(url)
          .then(res => {
            // console.log(res)
            if(!res.ok){
              throw Error('Could no fetch the data for the resource');
            }
              return res.json()
          })
          .then( data => {
                  // console.log(data);
                  setData(data);
                  setIsPending(false);
                  setError(null);
          })
          .catch((err) => {
              // console.log(err.message);
              setIsPending(false);
              setError(err.message);
          })
      },1000); // loading msg
       
    }, [url]);

    return { data, isPending, error}
       
}

export default useFetch;