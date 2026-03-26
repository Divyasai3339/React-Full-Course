// const BlogList = (props) => {
//     const blogs = props.blogs;
//     const title = props.title;


//     console.log(props,blogs);
//     return ( 
//         <div className="blog-list">
//             <h2>{ title }</h2>
//              {blogs.map( (blogs )=> (
//                 <div className="blog-preview" key={blogs.id}>
//                     <h2> {blogs.title} </h2>
//                     <p>Written by {blogs.author} </p>
//                 </div>
//             ) )}
//         </div>
//      );
// }


import { Link } from "react-router-dom/cjs/react-router-dom.min";

// destructure
const BlogList = ({ blogs, title }) => {

    return (
        <div className="blog-list">
            <h2>{title}</h2>
            {blogs.map((blog) => (
                <div className="blog-preview" key={blog.id}>
                    <Link to={`/blogs/${blog.id}`}>
                        <h2> {blog.title} </h2>
                        <p>Written by {blog.author} </p>
                    </Link>
                </div>
            ))}
        </div>
    );
}

export default BlogList;