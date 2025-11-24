import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart, increaseQty, decreaseQty, proceedToCheckout } from "../features/cart/cartSlice";

const Cart = () => {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart.items);
//   const totalQuantity = useSelector((state) => state.cart.totalQuantity);
const totalPrice = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  function checkoutHandler() {
    dispatch(proceedToCheckout());
    alert("Checkout successful!");
  }

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6 text-center">Shopping Cart</h1>

      {cart.length === 0 ? (
        <p className="text-center text-gray-600 text-lg">Your cart is empty 😔</p>
      ) : (
        <div className="max-w-4xl mx-auto bg-white p-6 rounded-xl shadow-lg">
          {cart.map((item) => (
            <div
              key={item._id}
              className="flex flex-col md:flex-row items-center gap-4 border-b pb-4 mb-4"
            >
              {/* Product Image */}
              <img
                src={item.images || item.imageUrl}
                alt={item.productName}
                className="w-32 h-32 object-cover rounded-lg shadow"
              />

              {/* Product Details */}
              <div className="flex-1">
                <h2 className="text-xl font-semibold">{item.productName}</h2>
                <p className="text-gray-500 text-sm line-clamp-2">{item.description}</p>

                <p className="text-indigo-600 font-bold mt-2">
                  ${item.price.toFixed(2)}
                </p>
              </div>

              {/* Quantity Controls */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => dispatch(decreaseQty(item._id))}
                  className="w-9 h-9 rounded-lg bg-gray-200 hover:bg-gray-300 flex items-center justify-center text-xl"
                >
                  -
                </button>

                <span className="text-lg font-semibold">{item.qty}</span>

                <button
                  onClick={() => dispatch(increaseQty(item._id))}
                  className="w-9 h-9 rounded-lg bg-blue-200 hover:bg-blue-300 flex items-center justify-center text-xl"
                >
                  +
                </button>
              </div>

              {/* Remove Button */}
              <button
                onClick={() => dispatch(removeFromCart(item._id))}
                className="text-red-500 hover:text-red-700 font-semibold text-sm"
              >
                Remove
              </button>
            </div>
          ))}

          {/* Cart Summary */}
          <div className="mt-6 p-4 bg-gray-50 rounded-xl shadow-inner">
            <div className="flex justify-between text-xl font-bold">
              <span>Total:</span>
              <span>${totalPrice.toFixed(2)}</span>
            </div>

            <button className="w-full mt-4 py-3 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition" onClick={checkoutHandler}>
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
