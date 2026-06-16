import { useCart } from '../../context/CartContext';

const DISHES = [
  {
    id: 0,
    name: 'Uthappizza',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&auto=format&fit=crop&q=80',
    category: 'mains',
    label: 'Hot',
    price: '4.99',
    featured: true,
    description: 'A unique combination of Indian pizza, topped with Uthappam, olives, ripe vine cherry tomatoes, Vidalia onion, green chilies, and Buffalo Paneer.',
  },
  {
    id: 1,
    name: 'Zucchipakoda',
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?w=400&auto=format&fit=crop&q=80',
    category: 'appetizers',
    label: '',
    price: '1.99',
    featured: false,
    description: 'Deep fried Zucchini flour batter accompanied with a sweet-tangy tamarind sauce.',
  },
  {
    id: 2,
    name: 'Vadonut',
    image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&auto=format&fit=crop&q=80',
    category: 'appetizer',
    label: 'New',
    price: '1.99',
    featured: false,
    description: 'A quintessential ConFusion experience, is it a vada or is it a donut?',
  },
  {
    id: 3,
    name: 'ElaiCheese Cake',
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=400&auto=format&fit=crop&q=80',
    category: 'dessert',
    label: '',
    price: '2.99',
    featured: false,
    description: 'A delectable, semi-sweet New York Style Cheese Cake, with Graham cracker crust and spiced with Indian cardamoms.',
  },
];

export default function CartApp() {
  const { cart, addToCart, removeFromCart, updateQuantity, clearCart, totalItems, totalPrice } = useCart();

  return (
    <div className="card-content cart-app-layout">
      {/* Menu List */}
      <div className="menu-section">
        <h3 className="section-title">🍽️ Menu Dishes</h3>
        <div className="dishes-grid">
          {DISHES.map((dish) => (
            <div key={dish.id} className="dish-card">
              <img src={dish.image} alt={dish.name} className="dish-img" />
              <div className="dish-info">
                <div className="dish-header-row">
                  <h4 className="dish-name">{dish.name}</h4>
                  {dish.label && <span className="dish-label">{dish.label}</span>}
                </div>
                <p className="dish-desc">{dish.description}</p>
                <div className="dish-footer-row">
                  <span className="dish-price">${dish.price}</span>
                  <button className="btn btn-primary btn-sm" onClick={() => addToCart(dish)}>
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Shopping Cart Summary */}
      <div className="cart-section">
        <div className="cart-header-row">
          <h3 className="section-title">🛒 Shopping Cart</h3>
          {cart.length > 0 && (
            <button className="btn btn-danger btn-sm" onClick={clearCart}>
              Clear Cart
            </button>
          )}
        </div>

        {cart.length === 0 ? (
          <div className="cart-empty-state">
            <span className="cart-empty-icon">🛒</span>
            <p>Your cart is empty. Choose delicious food from the menu!</p>
          </div>
        ) : (
          <div className="cart-content-wrapper">
            <ul className="cart-items-list">
              {cart.map((item) => (
                <li key={item.id} className="cart-item-row">
                  <div className="cart-item-desc">
                    <span className="cart-item-name">{item.name}</span>
                    <span className="cart-item-price-unit">${item.price} each</span>
                  </div>
                  <div className="cart-item-actions">
                    <div className="quantity-controls">
                      <button
                        className="qty-btn"
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      >
                        -
                      </button>
                      <span className="qty-value">{item.quantity}</span>
                      <button
                        className="qty-btn"
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      >
                        +
                      </button>
                    </div>
                    <span className="cart-item-subtotal">
                      ${(item.quantity * parseFloat(item.price)).toFixed(2)}
                    </span>
                    <button
                      className="cart-item-delete"
                      onClick={() => removeFromCart(item.id)}
                      aria-label="Remove item"
                    >
                      &times;
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <div className="cart-totals">
              <div className="total-row">
                <span>Total Items:</span>
                <strong>{totalItems}</strong>
              </div>
              <div className="total-row">
                <span>Total Cost:</span>
                <strong className="total-price-val">${totalPrice.toFixed(2)}</strong>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
