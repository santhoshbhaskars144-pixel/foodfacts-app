function FoodCard({ product }) {
  const { product_name, brands, nutriments, image_small_url } = product

  return (
    <div className="food-card">
      {image_small_url && <img src={image_small_url} alt={product_name} />}
      <h3>{product_name}</h3>
      {brands && <p>Brand: {brands}</p>}
      {nutriments && (
        <div>
          <p>Calories: {nutriments.energy_100g || 'N/A'}</p>
          <p>Protein: {nutriments.proteins_100g || 'N/A'}g</p>
          <p>Carbs: {nutriments.carbohydrates_100g || 'N/A'}g</p>
          <p>Fat: {nutriments.fat_100g || 'N/A'}g</p>
        </div>
      )}
    </div>
  )
}

export default FoodCard