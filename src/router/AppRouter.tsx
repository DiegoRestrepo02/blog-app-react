import { Route, Routes } from "react-router-dom";
import { AboutUsPage } from "../pages/AboutUsPage";
import { HomePage } from "../pages/HomePage";
import { ContactUsPage } from "../pages/ContactUsPage";

export const AppRouter = () => {
    return (
        <Routes>
            <Route path="/" element={ <HomePage /> } />
            <Route path="/about-us/" element={ <AboutUsPage /> } />
            <Route path="/contact-us/" element={ <ContactUsPage /> }></Route>
        </Routes>
    )
};