import HeroSection from "../components/home/HeroSection"
import CategoryCards from "../components/home/CategoryCards"
import CategorySection from "../components/home/CategorySection"
const Home = ({allProducts, addToCart}) => {
    return(
        <>
            <CategoryCards/>
            <HeroSection/>

            <CategorySection
                allProducts={allProducts}
                addToCart={addToCart}
            />

        </>
    )
}
export default Home;