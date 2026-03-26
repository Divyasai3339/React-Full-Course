// custom hook
import { useState, useEffect } from "react";

const useFetch = (url) => {
        const [data, setData] = useState(null);
    const [isPending, setIsPending] = useState(true);
    const [error, setError] = useState(null);

    useEffect( () =>{
      // const abortCont = new AbortController(); // useEffect cleanup

      setTimeout( () => {
        fetch(url)
        // fetch(url, { signal : abortCont.signal }) // useEffect cleanup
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
            // if(err.name === 'AbortError'){
            //   console.log('fetch aborted');
            // }else {
            //   // console.log(err.message);
            //   setIsPending(false);
            //   setError(err.message);
            // }   // useEffect cleanup

               console.log(err.message);
              setIsPending(false);
              setError(err.message);
            
          })
      },1000); // loading msg
      // return () => abortCont.abort(); // useEffect cleanup
      // return () => console.log('cleanup');
    }, [url]);

    return { data, isPending, error}  
}

export default useFetch;


//  not required now ( useEffect cleanup ) below link if required
// https://youtu.be/aKOQtGLT-Yk?si=6HlMm1ndG8nx0DK-