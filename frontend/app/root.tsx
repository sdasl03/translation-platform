import { Links, Meta, Outlet, Scripts } from "react-router";
import i18n from "./core/i18next";
import { I18nextProvider } from "react-i18next";
import logo from "./assets/iasd-porto-logo.jpg"
import "./index.css"

export function Layout({ children }: { readonly children: React.ReactNode }) {
    return <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <title>Translation platform</title>
        <Meta />
        <Links />
      </head>
      <body>
        <Scripts />
        {children}
      </body>
    </html>
}

export function HydrateFallback() {
    return <main>
    <img className="logo" src={logo} alt="Logo" />
</main>
}

export default function Root() {
    return <I18nextProvider i18n={i18n}>
        <Outlet />
    </I18nextProvider>
}
