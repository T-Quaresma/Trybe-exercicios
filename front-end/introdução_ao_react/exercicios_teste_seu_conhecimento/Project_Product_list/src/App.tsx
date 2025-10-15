import ProductList from './components/productList'
import './App.css'
import { products } from './data'
import Product from './components/product'
function App() {
  return (
    <>
      <div>
        <ProductList>
          {products.map((p) => (
            <Product key={p.id} productInfo={p} />
          ))}
        </ProductList>

      </div>
    </>
  )
}
export default App
