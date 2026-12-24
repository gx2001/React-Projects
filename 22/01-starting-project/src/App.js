import {createBrowserRouter,RouterProvider} from 'react-router-dom';
import HomePage from './pages/Home.js';
import Products from './pages/Product.js';
import Root from './pages/Root.js';
import ErrorPage from './pages/Error.js';
import ProductDetailPage from './pages/ProductDetail.js';


const router = createBrowserRouter([
  {path:'/',
    element:<Root/>,
    errorElement:<ErrorPage/>,
    children:[
    {path:'/',element:<HomePage/>},
    {path:'/products',element:<Products/>},
    {path : '/products/:productId', element: <ProductDetailPage />}
  ]},
]);

function App() {
  return (<>
    <RouterProvider router = {router}/>;
   
  </>
  );

}

export default App;
