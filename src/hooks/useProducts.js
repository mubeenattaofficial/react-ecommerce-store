import { useState, useEffect } from "react";

const useProducts = () => {

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("all");
    const [sort, setSort] = useState("default");
    const [product, setProduct] = useState([]);
    const [categories, setCategories] = useState([]);

    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState(null)
    const [categoryError, setCategoryError] = useState(null);

    useEffect(() => {
        setIsLoading(true);
        setError(null)
        let url;
        const controller = new AbortController();

        if (search !== "") {
            url = `https://dummyjson.com/products/search?q=${search}`;
        }
        else if (category !== "all") {
            url = `https://dummyjson.com/products/category/${category}`;
        }
        else {
            url = 'https://dummyjson.com/products/';
        }

        if (sort === "lowToHigh") {
            url += url.includes("?") ? "&sortBy=price&order=asc" : "?sortBy=price&order=asc";
        }
        else if (sort === "highToLow") {
            url += url.includes("?") ? "&sortBy=price&order=desc" : "?sortBy=price&order=desc";
        }

        fetch(url, { signal: controller.signal })
            .then(res => {
                if (!res.ok) {
                    throw new Error("Something went wrong");
                }
                return res.json();
            })
            .then(data => setProduct(data.products))
            .catch(err => {
                if (err.name !== "AbortError") {
                    console.error(err);
                    setError(err.message);
                }
            })
            .finally(() => {
                if (!controller.signal.aborted) {
                    setIsLoading(false);
                }
            });

        return () => controller.abort();


    }, [search, category, sort]);

    useEffect(() => {
        setCategoryError(null);
        fetch('https://dummyjson.com/products/categories')
            .then(res => {
                if (!res.ok) {
                    throw new Error("Something went wrong");
                }
                return res.json();
            })
            .then(data => {
                setCategories(data);
            })
            .catch(err => {
                console.error(err);
                setCategoryError(err.message);
            })
    }, []);



    return {
        search,
        setSearch,
        category,
        setCategory,
        sort,
        setSort,
        product,
        categories,
        isLoading,
        error,
        categoryError
    }
}

export default useProducts;