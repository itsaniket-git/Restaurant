import {Component} from 'react'
import './index.css'

class Header extends Component {
  render() {
    const {restaurantName, cartCount} = this.props

    return (
      <div className="header">
        <h1>{restaurantName}</h1>
        <p>My Orders</p>
        <div className="cart">
          🛒 <span>{cartCount}</span>
        </div>
      </div>
    )
  }
}

export default Header
