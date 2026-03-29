import Navbar from './Navbar';
import Home from './Home';
// import { BrowserRouter as Router, Route, Switch } from 'react-router-dom/cjs/react-router-dom';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom/cjs/react-router-dom.min';
import Create from './Create';
import BlogDetails from './BlogDetails';
import NotFound from './NotFound';

function App() {

  return (
    <Router>
      <div className="App">
        <Navbar />
        <div className='content'>
          {/* <Home/> */}
          <Switch>
            <Route exact path='/'>
              <Home />
            </Route>
            <Route path='/create'>
              <Create />
            </Route>
            <Route path='/blogs/:id'>
              <BlogDetails />
            </Route>
            <Route path="*">
              <NotFound />
            </Route>
          </Switch>
        </div>
      </div>
    </Router>
  );
}

export default App;



// import Navbar from './Navbar';
// import Home from './Home';
// import { Routes, Route } from 'react-router-dom';
// import Create from './Create';

// function App() {

//   return (
//     <div className="App">
//       <Navbar />
//       <div className='content'>

//         <Routes>
//           <Route path='/' element={<Home />} />
//           <Route path='/create' element={<Create />} />
//         </Routes>

//       </div>
//     </div>
//   );
// }

// export default App;
