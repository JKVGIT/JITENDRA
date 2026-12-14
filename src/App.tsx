// @ts-expect-error — the portfolio implementation uses .jsx/.js files by design.
import { BrowserRouter } from "react-router-dom";
// @ts-expect-error — the portfolio implementation uses .jsx/.js files by design.
import Portfolio from "./Portfolio.jsx";
// @ts-expect-error — language context is authored in .jsx.
import { LanguageProvider } from "./i18n/LanguageContext.jsx";

export default function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <Portfolio />
      </LanguageProvider>
    </BrowserRouter>
  );
}
