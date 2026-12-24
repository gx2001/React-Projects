import {Link} from 'react-router-dom';

const  PRODUCTS = [
    {
        id : 'product-1',
        title : 'Product 1',
    }
    ,
    {
        id : 'product-2',
        title : 'Product 2',
    },
    {
        id : 'product-3',
        title : 'Product 3',
    }
]
function ProductPage(){
    return (
        <>
        <div><h1>This is a product Page !</h1></div>
        <ul>
            {PRODUCTS.map((product) => (
                <li key={product.id}>
                    <Link to={`/products/${product.id}`}>{product.title}</Link>
                </li>
            ))}
        </ul>
        </>

    )
}

export default ProductPage;