import React from "react";
import { createRoot } from "react-dom/client";
import {
  createRootRoute,
  createRoute,
  createRouter,
  Outlet,
  RouterProvider,
} from "@tanstack/react-router";

import { NotFound } from "@/components/NotFound";
import Home from "@/routes/index";
import Inscricao from "@/routes/inscricao";
import Submissao from "@/routes/submissao";
import Privacidade from "@/routes/privacidade";
import Sobre from "@/routes/sobre";
import Palestrantes from "@/routes/palestrantes";
import Programacao from "@/routes/programacao";
import Minicursos from "@/routes/minicursos";
import Local from "@/routes/local";
import Patrocinio from "@/routes/patrocinio";
import Certificados from "@/routes/certificados";
import FaqPage from "@/routes/faq";
import Admin from "@/routes/admin";
import "@/index.css";

const rootRoute = createRootRoute({
  component: () => <Outlet />,
  notFoundComponent: () => <NotFound>Esta página não existe.</NotFound>,
});

const routeTree = rootRoute.addChildren([
  createRoute({ getParentRoute: () => rootRoute, path: "/", component: Home }),
  createRoute({ getParentRoute: () => rootRoute, path: "/inscricao", component: Inscricao }),
  createRoute({ getParentRoute: () => rootRoute, path: "/submissao", component: Submissao }),
  createRoute({ getParentRoute: () => rootRoute, path: "/privacidade", component: Privacidade }),
  createRoute({ getParentRoute: () => rootRoute, path: "/sobre", component: Sobre }),
  createRoute({ getParentRoute: () => rootRoute, path: "/palestrantes", component: Palestrantes }),
  createRoute({ getParentRoute: () => rootRoute, path: "/programacao", component: Programacao }),
  createRoute({ getParentRoute: () => rootRoute, path: "/minicursos", component: Minicursos }),
  createRoute({ getParentRoute: () => rootRoute, path: "/local", component: Local }),
  createRoute({ getParentRoute: () => rootRoute, path: "/patrocinio", component: Patrocinio }),
  createRoute({ getParentRoute: () => rootRoute, path: "/certificados", component: Certificados }),
  createRoute({ getParentRoute: () => rootRoute, path: "/faq", component: FaqPage }),
  createRoute({ getParentRoute: () => rootRoute, path: "/admin", component: Admin }),
]);

const router = createRouter({
  routeTree,
  defaultPreload: "intent",
  scrollRestoration: true,
});

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
);
