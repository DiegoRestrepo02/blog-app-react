import { AppRouter } from "./router/AppRouter";
import { Footer } from "./ui/components/Footer";
import { NavBar } from "./ui/components/NavBar";

export const BlogApp = () => {
    return (
        <>
            <NavBar />
            <AppRouter />
            <Footer />
        </>
    )
};