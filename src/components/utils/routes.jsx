// location: components/utils/routes.js

export const ROUTES = {
  home: "/",
  about: "/about",
  contact: "/contact",
  design: "/design",
  designCommercial: "/design/commercial",
  designResidential: "/design/residential",
  construction: "/construction",
  projects: "/projects",
  projectDetail: "/projects/:slug",
  gallery: "/gallery",
  galleryCollection: "/gallery/:collection",
};

export const NAV = [
  { label: "Home", href: ROUTES.home },
  {
    label: "Design",
    href: ROUTES.design,
    children: [
      { label: "Overview", href: ROUTES.design },
      { label: "Commercial", href: ROUTES.designCommercial },
      { label: "Residential", href: ROUTES.designResidential },
    ],
  },
  { label: "Construction", href: ROUTES.construction },
  {
    label: "Projects",
    href: ROUTES.projects,
    children: [
      { label: "All Projects", href: ROUTES.projects },
      { label: "Gallery", href: ROUTES.gallery },
    ],
  },
  { label: "About", href: ROUTES.about },
  { label: "Contact", href: ROUTES.contact },
];

export function createProjectUrl(slug) {
  return `/projects/${slug}`;
}

export function createGalleryUrl(collection) {
  return `/gallery/${collection}`;
}