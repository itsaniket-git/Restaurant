import {Component} from 'react'
import './index.css'

class CategoryTabs extends Component {
  render() {
    const {categories, activeCategory, changeCategory} = this.props

    return (
      <div className="tabs">
        {categories.map(each => (
          <button
            type="button"
            key={each.menu_category_id}
            className={
              activeCategory === each.menu_category ? 'active-tab' : 'tab'
            }
            onClick={() => changeCategory(each.menu_category)}
          >
            {each.menu_category}
          </button>
        ))}
      </div>
    )
  }
}

export default CategoryTabs
