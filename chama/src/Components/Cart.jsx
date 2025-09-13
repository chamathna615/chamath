function Cart(props){
    return(
            <div class="main">
      <div class="pic">
        <img class="img" src="https://picsum.photos/id/237/200/300" alt="tr" />

        <div>
          <h1 className='head'>Hello {props.uni} </h1>
          <h2 className='head'>Welcome to React</h2>
        </div>
      </div>

    </div>
    )
}
export default Cart;