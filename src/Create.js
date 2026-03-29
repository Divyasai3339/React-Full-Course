import { use, useState } from "react";

const Create = () => {
    const [title, setTitle] = useState('');
    const [body, setBody]  = useState('');
    const [author, setAuthor]  = useState('sai');

    const handleSubmit = (e)  => {
      e.preventDefault();
      const blog = { title, body, author };

      console.log(blog)
    }

    return ( 
        <div className="create">
            <h2>Add a New Blog</h2>
            <form onSubmit={handleSubmit}>
            <label htmlFor="Blog title">Blog Title:</label>    
            <input type="text" name="title"
                required
                value={title}
                onChange={(e)=> setTitle(e.target.value)}
            />
             <label htmlFor="Blog Body">Blog Body:</label>    
            <textarea name="body" id=""
            required
            value={body}
            onChange={(e)=> setBody(e.target.value)}
            
            > </textarea>
            <label htmlFor="Author">Blog Author:</label>
            <select name="author" 
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            >
                <option value="ram">ram</option>
                <option value="sai">sai</option>
                <option value="siva">siva</option>
            </select>
            <button>Add Blog</button>
            <p>{title}</p>
            <p>{body}</p>
            <p>{author}</p>
            </form>
        </div>
     );
}
 
export default Create;