import { useEffect } from 'react';

const DEFAULT_TITLE = 'Apna Islamabad Homes | Luxury Real Estate in Islamabad';
const DEFAULT_DESCRIPTION =
  'Buy, rent, and invest in premium properties in Islamabad. Verified luxury villas, apartments, plots, and commercial properties with expert guidance.';
const DEFAULT_IMAGE =
  'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=1200';

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  const selector = attr === 'name' ? `meta[name="${key}"]` : `meta[property="${key}"]`;
  let el = document.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

interface Props {
  title?: string;
  description?: string;
  image?: string;
}

export default function PageMeta({ title, description, image }: Props) {
  useEffect(() => {
    const pageTitle = title ? `${title} | Apna Islamabad Homes` : DEFAULT_TITLE;
    const pageDescription = description ?? DEFAULT_DESCRIPTION;
    const pageImage = image ?? DEFAULT_IMAGE;

    document.title = pageTitle;
    setMeta('name', 'description', pageDescription);
    setMeta('property', 'og:title', pageTitle);
    setMeta('property', 'og:description', pageDescription);
    setMeta('property', 'og:image', pageImage);
    setMeta('name', 'twitter:image', pageImage);

    return () => {
      document.title = DEFAULT_TITLE;
      setMeta('name', 'description', DEFAULT_DESCRIPTION);
      setMeta('property', 'og:title', DEFAULT_TITLE);
      setMeta('property', 'og:description', DEFAULT_DESCRIPTION);
      setMeta('property', 'og:image', DEFAULT_IMAGE);
      setMeta('name', 'twitter:image', DEFAULT_IMAGE);
    };
  }, [title, description, image]);

  return null;
}
