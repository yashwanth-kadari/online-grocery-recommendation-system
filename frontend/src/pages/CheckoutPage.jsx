import { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';
import api from '../utils/api';
import { loadStripe } from '@stripe/stripe-js';
import { Elements, CardElement, useStripe, useElements } from '@stripe/react-stripe-js';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY || 'pk_test_demo');

function CheckoutForm({ onSuccess }) {
  const stripe = useStripe();
  const elements = useElements();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { cartItems, shippingAddress } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setLoading(true);
    setError(null);

    try {
      // Calculate totals
      const itemsPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
      const taxPrice = itemsPrice * 0.1;
      const shippingPrice = 10;
      const totalPrice = itemsPrice + taxPrice + shippingPrice;

      // Create payment intent
      const { data: paymentData } = await api.post('/payment/create-payment-intent', {
        amount: totalPrice,
        orderItems: cartItems,
      });

      // Confirm payment with Stripe
      const { paymentIntent, error: stripeError } = await stripe.confirmCardPayment(
        paymentData.clientSecret,
        {
          payment_method: {
            card: elements.getElement(CardElement),
            billing_details: {
              name: user.name,
              email: user.email,
            },
          },
        }
      );

      if (stripeError) {
        setError(stripeError.message);
        setLoading(false);
        return;
      }

      if (paymentIntent.status === 'succeeded') {
        // Create order in database
        const { data: orderData } = await api.post('/orders', {
          orderItems: cartItems,
          shippingAddress,
          paymentMethod: 'Stripe',
          itemsPrice,
          taxPrice,
          shippingPrice,
          totalPrice,
        });

        // Update payment status
        await api.put(`/payment/orders/${orderData._id}`, {
          paymentIntentId: paymentData.paymentIntentId,
        });

        onSuccess();
        navigate(`/order-confirmation/${orderData._id}`);
      }
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6">Payment Information</h2>

      <div className="mb-6">
        <label className="block text-sm font-semibold mb-2">Card Details</label>
        <div className="border border-gray-300 p-4 rounded-md bg-gray-50">
          <CardElement
            options={{
              style: {
                base: {
                  fontSize: '16px',
                  color: '#424770',
                  '::placeholder': {
                    color: '#aab7c4',
                  },
                },
                invalid: {
                  color: '#fa755a',
                },
              },
            }}
          />
        </div>
      </div>

      {error && <div className="text-red-600 mb-4 p-3 bg-red-50 rounded">{error}</div>}

      <button
        type="submit"
        disabled={!stripe || loading}
        className="w-full bg-blue-600 text-white py-3 rounded-md font-semibold hover:bg-blue-700 disabled:bg-gray-400"
      >
        {loading ? 'Processing...' : 'Complete Payment'}
      </button>
    </form>
  );
}

export default function CheckoutPage() {
  const { cartItems, shippingAddress, setShippingAddress, clearCart } = useContext(CartContext);
  const navigate = useNavigate();
  const [formData, setFormData] = useState(shippingAddress);
  const [step, setStep] = useState(1);

  const handleAddressChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleAddressSubmit = (e) => {
    e.preventDefault();
    setShippingAddress(formData);
    localStorage.setItem('shippingAddress', JSON.stringify(formData));
    setStep(2);
  };

  const handlePaymentSuccess = () => {
    clearCart();
  };

  if (cartItems.length === 0) {
    return (
      <div className="text-center py-12">
        <h1 className="text-3xl font-bold mb-4">Checkout</h1>
        <p className="text-gray-600 mb-6">Your cart is empty</p>
        <button
          onClick={() => navigate('/')}
          className="bg-blue-600 text-white py-2 px-6 rounded-md hover:bg-blue-700"
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  const itemsPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const taxPrice = itemsPrice * 0.1;
  const shippingPrice = 10;
  const totalPrice = itemsPrice + taxPrice + shippingPrice;

  return (
    <div className="max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Checkout</h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {step === 1 ? (
            <form onSubmit={handleAddressSubmit} className="bg-white p-6 rounded-lg shadow-md">
              <h2 className="text-2xl font-bold mb-6">Shipping Address</h2>

              <div className="mb-4">
                <label className="block text-sm font-semibold mb-2">Address</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address || ''}
                  onChange={handleAddressChange}
                  className="w-full border border-gray-300 p-3 rounded-md"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">City</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city || ''}
                    onChange={handleAddressChange}
                    className="w-full border border-gray-300 p-3 rounded-md"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Postal Code</label>
                  <input
                    type="text"
                    name="postalCode"
                    value={formData.postalCode || ''}
                    onChange={handleAddressChange}
                    className="w-full border border-gray-300 p-3 rounded-md"
                    required
                  />
                </div>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-semibold mb-2">Country</label>
                <input
                  type="text"
                  name="country"
                  value={formData.country || ''}
                  onChange={handleAddressChange}
                  className="w-full border border-gray-300 p-3 rounded-md"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-blue-600 text-white py-3 rounded-md font-semibold hover:bg-blue-700"
              >
                Continue to Payment
              </button>
            </form>
          ) : (
            <Elements stripe={stripePromise}>
              <CheckoutForm onSuccess={handlePaymentSuccess} />
            </Elements>
          )}
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md h-fit">
          <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

          <div className="space-y-4 mb-6">
            {cartItems.map((item) => (
              <div key={item.product} className="flex justify-between pb-4 border-b">
                <div>
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-sm text-gray-600">Qty: {item.qty}</p>
                </div>
                <p className="font-semibold">₹{(item.price * item.qty).toFixed(2)}</p>
              </div>
            ))}
          </div>

          <div className="space-y-2 mb-6 pt-4 border-t">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span>₹{itemsPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax (10%):</span>
              <span>₹{taxPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Shipping:</span>
              <span>₹{shippingPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xl font-bold pt-4 border-t">
              <span>Total:</span>
              <span className="text-green-600">₹{totalPrice.toFixed(2)}</span>
            </div>
          </div>

          {step === 2 && (
            <button
              onClick={() => setStep(1)}
              className="w-full bg-gray-600 text-white py-2 rounded-md hover:bg-gray-700 mb-4"
            >
              Change Address
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
