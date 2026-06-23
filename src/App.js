import {useState, useEffect} from 'react'
import {FaShoppingCart} from 'react-icons/fa'
import './App.css'

const App = () => {
  const [restaurant, setRestaurant] = useState({})
  const [menuList, setMenuList] = useState([])
  const [activeTab, setActiveTab] = useState(0)
  const [cartCount, setCartCount] = useState(0)
  const [dishCounts, setDishCounts] = useState({})

  useEffect(() => {
    const getRestaurantData = async () => {
      const response = await fetch(
        'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details',
      )
      const data = await response.json()

      const restaurantData = data[0]

      setRestaurant(restaurantData)
      setMenuList(restaurantData.table_menu_list)
    }

    getRestaurantData()
  }, [])

  const incrementCount = dishId => {
    setDishCounts(prevState => {
      const updatedCount = (prevState[dishId] || 0) + 1

      return {
        ...prevState,
        [dishId]: updatedCount,
      }
    })

    setCartCount(prev => prev + 1)
  }

  const decrementCount = dishId => {
    if ((dishCounts[dishId] || 0) > 0) {
      setDishCounts(prevState => ({
        ...prevState,
        [dishId]: prevState[dishId] - 1,
      }))

      setCartCount(prev => prev - 1)
    }
  }

  const currentCategory = menuList[activeTab]

  return (
    <div className="app-container">
      <nav className="navbar">
        <h1>{restaurant.restaurant_name}</h1>

        <div className="cart-section">
          <p>My Orders</p>

          <div className="cart-icon-container">
            <FaShoppingCart className="cart-icon" />
            <span className="cart-count">{cartCount}</span>
          </div>
        </div>
      </nav>

      <div className="tabs-container">
        {menuList.map((category, index) => (
          <button
            key={category.menu_category_id}
            type="button"
            className={`tab-btn ${
              activeTab === index ? 'active-tab' : ''
            }`}
            onClick={() => setActiveTab(index)}
          >
            {category.menu_category}
          </button>
        ))}
      </div>

      <ul className="dishes-list">
        {currentCategory &&
          currentCategory.category_dishes.map(dish => (
            <li key={dish.dish_id} className="dish-card">
              <div className="dish-details">
                <h3>{dish.dish_name}</h3>

                <p>
                  SAR {dish.dish_price}
                </p>

                <p>{dish.dish_description}</p>

                {dish.dish_Availability ? (
                  <div className="counter-container">
                    <button
                      type="button"
                      onClick={() => decrementCount(dish.dish_id)}
                    >
                      -
                    </button>

                    <p>{dishCounts[dish.dish_id] || 0}</p>

                    <button
                      type="button"
                      onClick={() => incrementCount(dish.dish_id)}
                    >
                      +
                    </button>
                  </div>
                ) : (
                  <p className="not-available">Not available</p>
                )}

                {dish.addonCat.length > 0 && (
                  <p className="customization">
                    Customizations available
                  </p>
                )}
              </div>

              <div className="dish-right-section">
                <p className="calories">
                  {dish.dish_calories} calories
                </p>

                <img
                  src={dish.dish_image}
                  alt={dish.dish_name}
                  className="dish-image"
                />
              </div>
            </li>
          ))}
      </ul>
    </div>
  )
}

export default App