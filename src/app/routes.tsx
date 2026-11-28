import type { ReactElement } from "react";
import { Route, Routes } from "react-router-dom";
import AppLayout from "../layout/AppLayout";
import navigation, { type NavPath } from "../data/navigation";
import HomePage from "../pages/HomePage";
import AboutMePage from "../pages/AboutMePage";
import CVPage from "../pages/CVPage";
import ProjectsPage from "../pages/ProjectsPage";
import CertificatesPage from "../pages/CertificatesPage";
import ContactPage from "../pages/ContactPage";
import NotFoundPage from "../pages/NotFoundPage";

// Every path in navigation.ts must have a page here (enforced by the type).
const pages: Record<NavPath, ReactElement> = {
    "/": <HomePage />,
    "/about": <AboutMePage />,
    "/cv": <CVPage />,
    "/projects": <ProjectsPage />,
    "/certificates": <CertificatesPage />,
    "/contact": <ContactPage />,
};

const AppRoutes = () => (
    <Routes>
        <Route element={<AppLayout />}>
            {navigation.map(item =>
                item.path === "/"
                    ? <Route key={item.path} index element={pages[item.path]} />
                    : <Route key={item.path} path={item.path} element={pages[item.path]} />
            )}
            <Route path="*" element={<NotFoundPage />} />
        </Route>
    </Routes>
);

export default AppRoutes;
