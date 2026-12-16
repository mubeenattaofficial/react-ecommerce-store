import Products from "../components/products/Products";


const ProductsPage = ({ addToCart, products, search, setSearch, category, setCategory, sort, setSort, categories, isLoading, error, categoryError }) => {
    return (
        <>
            <Products

                addToCart={addToCart}
                products={products}
                search={search}
                setSearch={setSearch}
                category={category}
                setCategory={setCategory}
                sort={sort}
                setSort={setSort}
                categories={categories}
                isLoading={isLoading}
                error={error}
                categoryError={categoryError}

            />
        </>
    )
}

export default ProductsPage;