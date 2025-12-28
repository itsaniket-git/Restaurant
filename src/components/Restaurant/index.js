import {Component} from 'react'
import Header from '../Header'
import CategoryTabs from '../CategoryTabs'
import DishItem from '../DishItem'
import './index.css'

class Restaurant extends Component {
  state = {
    restaurantName: '',
    menuList: [],
    activeCategory: '',
    dishCounts: {},
    cartCount: 0,
  }

  componentDidMount() {
    this.fetchRestaurantData()
  }

  fetchRestaurantData = async () => {
    const response = await fetch(
      'https://apis2.ccbp.in/restaurant-app/restaurant-menu-list-details',
    )
    const data = await response.json()
    const restaurant = data[0]

    this.setState({
      restaurantName: restaurant.restaurant_name,
      menuList: restaurant.table_menu_list,
      activeCategory: restaurant.table_menu_list[0].menu_category,
    })
  }

  changeCategory = category => {
    this.setState({activeCategory: category})
  }

  updateDishCount = (dishId, value) => {
    this.setState(prevState => {
      const current = prevState.dishCounts[dishId] || 0
      const updated = current + value

      if (updated < 0) {
        return null
      }

      const updatedCounts = {
        ...prevState.dishCounts,
        [dishId]: updated,
      }

      const totalCount = Object.values(updatedCounts).reduce(
        (sum, count) => sum + count,
        0,
      )

      return {
        dishCounts: updatedCounts,
        cartCount: totalCount,
      }
    })
  }

  renderDishes = () => {
    const {menuList, activeCategory, dishCounts} = this.state
    const category = menuList.find(
      each => each.menu_category === activeCategory,
    )

    return category.category_dishes.map(dish => (
      <DishItem
        key={dish.dish_id}
        dish={dish}
        count={dishCounts[dish.dish_id] || 0}
        updateDishCount={this.updateDishCount}
      />
    ))
  }

  render() {
    const {restaurantName, menuList, activeCategory, cartCount} = this.state

    if (menuList.length === 0) {
      return <p>Loading...</p>
    }

    return (
      <div className="restaurant-container">
        <Header restaurantName={restaurantName} cartCount={cartCount} />

        <CategoryTabs
          categories={menuList}
          activeCategory={activeCategory}
          changeCategory={this.changeCategory}
        />

        <div className="dishes-container">{this.renderDishes()}</div>
      </div>
    )
  }
}

export default Restaurant
