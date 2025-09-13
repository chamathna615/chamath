import Cart from './Components/Cart';
import StateComp from './Components/StateComp';
import './index.css';

function App(){
  return(
    <div>
      <StateComp/>
      <Cart uni="Open University of Sri Lanka"/>
      <Cart uni="Colombo"/>
      <Cart/>
      <Cart/>
      <Cart/>
      <Cart/>
    </div>

  )
}

export default App;