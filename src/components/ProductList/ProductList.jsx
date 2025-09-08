
import PropTypes from "prop-types";

const ProductList = ({products,addToCart}) => {

   return(
      <div>
         <h1>Products</h1>
         <ul>
            {products && products.length > 0 ? (
               products.map((product) => (
                  <li key={product.id} className="product-item">
                     {product.name} - ${product.price.toFixed(2)}
                     <button onClick={() => addToCart(product)} style={{ marginLeft: 10 }} aria-label={`Add ${product.name} to cart`}>
                        Add to Cart
                     </button>
                  </li>
               ))
            ) : (
               <p>No products available.</p>
            )}
         </ul>
      </div>
   );
}

   ProductList.propTypes = {
      products: PropTypes.array.isRequired,
      addToCart: PropTypes.func.isRequired,
   };


export default ProductList;
