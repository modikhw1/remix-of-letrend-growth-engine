import { Helmet } from "react-helmet-async";
import Layout from "@/components/Layout";
import { ButtonLink } from "@/components/site/ui";

const NotFound = () => (
  <Layout>
    <Helmet>
      <title>Sidan finns inte | LeTrend</title>
      <meta name="robots" content="noindex" />
    </Helmet>
    <section className="wrap flex min-h-[60vh] flex-col items-start justify-center py-24">
      <p className="eyebrow mb-5">404</p>
      <h1 className="t-display text-5xl sm:text-7xl">Den här sidan finns inte</h1>
      <p className="lede mt-6 max-w-md">Adressen kan ha ändrats när sajten byggdes om. Börja om från startsidan.</p>
      <div className="mt-8">
        <ButtonLink cta={{ label: "Till startsidan", to: "/" }} size="lg" />
      </div>
    </section>
  </Layout>
);

export default NotFound;
