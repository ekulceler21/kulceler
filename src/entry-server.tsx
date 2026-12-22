import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router";
import { CartProvider } from "@/context/CartContext";
import { FavoritesProvider } from "@/context/FavoritesContext";
import { AppRoutes } from "@/App";

export function renderAppAtPath(path: string) {
  return renderToString(
    <CartProvider>
      <FavoritesProvider>
        <StaticRouter location={path}>
          <AppRoutes />
        </StaticRouter>
      </FavoritesProvider>
    </CartProvider>,
  );
}
