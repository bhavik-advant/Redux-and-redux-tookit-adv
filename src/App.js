import { useDispatch, useSelector } from 'react-redux';
import Cart from './components/Cart/Cart';
import Layout from './components/Layout/Layout';
import Products from './components/Shop/Products';
import { useEffect } from 'react';
// import { uiActions } from './store/ui-slice';
import Notification from './components/UI/Notification';
import { fetchCartData, sendCartData } from './store/cart-actions';

let isInitial = true;

function App() {
  const dispatch = useDispatch();
  const cartOpen = useSelector((state) => state.ui.isCartOpen);
  const cart = useSelector((state) => state.cart);
  const notification = useSelector(state => state.ui.notification);


  
  useEffect(() => {
    
    if (isInitial) {
      isInitial = false;
      return;
    }
    
    if(cart.changed){
      dispatch(sendCartData(cart));
    }
    
  }, [cart, dispatch])
  useEffect(()=>{
    dispatch(fetchCartData());
  },[dispatch]);

  return (
    <>
      {notification && <Notification
        status={notification.status}
        title={notification.title}
        message={notification.message}
      />}
      <Layout>
        {cartOpen && <Cart />}
        <Products />
      </Layout>
    </>
  );
}

export default App;