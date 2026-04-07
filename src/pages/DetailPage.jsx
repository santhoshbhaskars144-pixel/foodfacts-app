function DetailPage({ saved, dispatch }) {
  const { barcode } = useParams()

  // ... existing state and useEffect ...

  const isSaved = saved.some(p => p.code === barcode)

  const handleSaveToggle = () => {
    if (isSaved) {
      dispatch({ type: 'REMOVE', code: barcode })
    } else {
      dispatch({ type: 'ADD', product: product })
    }
  }

  useEffect(() => {
  let cancelled = false

  const fetchProduct = async () => {
    try {
      const response = await axios.get(
        `https://world.openfoodfacts.org/api/v0/product/${barcode}.json`
      )
      if (!cancelled) {
        setProduct(response.data.product)
        setLoading(false)
      }
    } catch (err) {
      if (!cancelled) {
        setError('Could not load product details.')
        setLoading(false)
      }
    }
  }

  fetchProduct()

  return () => {
    cancelled = true
  }
}, [barcode])


  // ... loading and error guards ...

  return (
    <div className="detail-page">
      {/* ... existing JSX ... */}
      <button onClick={handleSaveToggle}>
        {isSaved ? '★ Remove from Saved' : '☆ Save to My List'}
      </button>
    </div>
  )
}
