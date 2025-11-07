import { Helmet } from "react-helmet";

export function NewsMeta() {
  return (
    <Helmet>
      <title>World News - Latest Headlines</title>
      <meta
        name="description"
        content="Stay informed with the latest world news across technology, sports, health, science, business, and entertainment."
      />
      <meta name="generator" content="v0.app" />
      {/* Додаткові метатеги */}
      <meta property="og:title" content="World News - Latest Headlines" />
      <meta
        property="og:description"
        content="Stay informed with the latest world news across technology, sports, health, science, business, and entertainment."
      />
    </Helmet>
  );
}
