
import { Helmet } from "react-helmet-async";
import { useLocation } from "react-router-dom";

const SITE_URL = "https://www.agcaw.com";

const pages = {
  "/": {
    title: "AWAN General Contracting & Aluminium Works | AGCAW",
    description: "AWAN General Contracting & Aluminium Works. Explore aluminium windows, doors, glass works, curtain walls, cladding and construction services."
  },
  "/about": {
    title: "About Us | AWAN General Contracting & Aluminium Works",
    description: "Learn about AWAN General Contracting & Aluminium Works and our professional construction and aluminium solutions."
  },
  "/programz": {
    title: "Our Services | AGCAW",
    description: "Explore the services offered by AWAN General Contracting & Aluminium Works."
  },
  "/blog": {
    title: "Blog & Updates | AGCAW",
    description: "Read news, updates and useful information about aluminium works and construction."
  },
  "/window": {
    title: "Aluminium Windows | AGCAW",
    description: "Explore aluminium window solutions from AWAN General Contracting & Aluminium Works."
  },
  "/door": {
    title: "Aluminium Doors | AGCAW",
    description: "Discover aluminium door solutions and architectural works by AGCAW."
  },
  "/iron": {
    title: "Iron Works | AGCAW",
    description: "Explore iron works and metal fabrication solutions by AGCAW."
  },
  "/machinery": {
    title: "Machinery & Equipment | AGCAW",
    description: "Explore construction machinery and equipment services by AGCAW."
  },
  "/glass": {
    title: "Glass Works | AGCAW",
    description: "Explore professional glass works and architectural glass solutions."
  },
  "/partition": {
    title: "Glass & Aluminium Partitions | AGCAW",
    description: "Discover glass and aluminium partition solutions by AGCAW."
  },
  "/parking": {
    title: "Car Parking & Shades | AGCAW",
    description: "Explore car parking structures and shade solutions by AGCAW."
  },
  "/tents": {
    title: "Tents & Structures | AGCAW",
    description: "Explore tent and structure solutions by AWAN General Contracting."
  },
  "/cladding": {
    title: "Aluminium Cladding | AGCAW",
    description: "Discover aluminium cladding and exterior architectural solutions."
  },
  "/curtain": {
    title: "Aluminium Curtain Walls | AGCAW",
    description: "Explore architectural aluminium curtain wall solutions by AGCAW."
  },
  "/paints": {
    title: "Paints & Gypsum Works | AGCAW",
    description: "Explore painting, finishing and gypsum works by AGCAW."
  },
  "/blog-detail": {
    title: "Article | AGCAW",
    description: "Read articles and updates from AWAN General Contracting & Aluminium Works."
  },
  "/element": {
    title: "Elements | AGCAW",
    description: "Explore website information and elements from AGCAW."
  },
  "/contact": {
    title: "Contact Us | AGCAW",
    description: "Contact AWAN General Contracting & Aluminium Works for enquiries and services."
  }
};

export default function SEO() {
  const { pathname } = useLocation();
  const page = pages[pathname.toLowerCase()] || pages["/"];

  const canonical = SITE_URL + (pathname === "/" ? "/" : pathname);

  return (
    <Helmet>
      <title>{page.title}</title>
      <meta name="description" content={page.description} />
      <meta name="robots" content="index, follow" />
      <link rel="canonical" href={canonical} />

      <meta property="og:type" content="website" />
      <meta property="og:title" content={page.title} />
      <meta property="og:description" content={page.description} />
      <meta property="og:url" content={canonical} />
      <meta property="og:site_name" content="AGCAW" />

      <meta name="twitter:card" content="summary" />
      <meta name="twitter:title" content={page.title} />
      <meta name="twitter:description" content={page.description} />
    </Helmet>
  );
}
