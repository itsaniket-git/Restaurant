import {Component} from 'react'
import './index.css'

class DishItem extends Component {
  increase = () => {
    const {dish, updateDishCount} = this.props
    updateDishCount(dish.dish_id, 1)
  }

  decrease = () => {
    const {dish, updateDishCount, count} = this.props
    if (count > 0) {
      updateDishCount(dish.dish_id, -1)
    }
  }

  render() {
    const {dish, count} = this.props

    return (
      <div className="dish">
        <div className="dish-top">
          <div>
            <h3>{dish.dish_name}</h3>
            <p>
              {dish.dish_currency} {dish.dish_price}
            </p>
            <p>{dish.dish_description}</p>
            <p>{dish.dish_calories} calories</p>

            {dish.addonCat.length > 0 && (
              <p className="custom">Customizations available</p>
            )}

            {!dish.dish_Availability && <p>Not available</p>}
          </div>

          <img
            src={dish.dish_image}
            alt={dish.dish_name}
            className="dish-image"
          />
        </div>

        {dish.dish_Availability && (
          <div className="counter">
            <button type="button" onClick={this.decrease}>
              -
            </button>
            <p>{count}</p>
            <button type="button" onClick={this.increase}>
              +
            </button>
          </div>
        )}
      </div>
    )
  }
}

export default DishItem
