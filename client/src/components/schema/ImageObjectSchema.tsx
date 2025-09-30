import { useEffect } from "react";

interface ImageObjectSchemaProps {
  url: string;
  name?: string;
  description?: string;
  width?: number;
  height?: number;
  encodingFormat?: string;
  contentUrl?: string;
  thumbnailUrl?: string;
  caption?: string;
  copyrightHolder?: string;
  creditText?: string;
  creator?: string;
  datePublished?: string;
  license?: string;
  acquireLicensePage?: string;
}

export default function ImageObjectSchema({
  url,
  name,
  description,
  width,
  height,
  encodingFormat = "image/png",
  contentUrl,
  thumbnailUrl,
  caption,
  copyrightHolder = "Fenwick Golf Carts",
  creditText = "Photo by Fenwick Golf Carts",
  creator = "Fenwick Golf Carts",
  datePublished = new Date().toISOString().split('T')[0],
  license = "https://fenwickgolfcarts.com/policies/terms-conditions",
  acquireLicensePage = "https://fenwickgolfcarts.com/contact"
}: ImageObjectSchemaProps) {
  useEffect(() => {
    const structuredData = {
      "@context": "https://schema.org",
      "@type": "ImageObject",
      "url": url.startsWith('http') ? url : `https://fenwickgolfcarts.com${url}`,
      ...(name && { "name": name }),
      ...(description && { "description": description }),
      ...(width && { "width": width }),
      ...(height && { "height": height }),
      "encodingFormat": encodingFormat,
      "contentUrl": contentUrl || (url.startsWith('http') ? url : `https://fenwickgolfcarts.com${url}`),
      ...(thumbnailUrl && { "thumbnailUrl": thumbnailUrl }),
      ...(caption && { "caption": caption }),
      "copyrightHolder": {
        "@type": "Organization",
        "name": copyrightHolder
      },
      "creditText": creditText,
      "creator": {
        "@type": "Organization",
        "name": creator
      },
      "datePublished": datePublished,
      "license": license,
      "acquireLicensePage": acquireLicensePage,
      "copyrightNotice": `© ${new Date().getFullYear()} ${copyrightHolder}. All rights reserved.`
    };
    
    const existingScript = document.querySelector('script[type="application/ld+json"][data-imageobject]');
    if (existingScript) {
      existingScript.textContent = JSON.stringify(structuredData);
    } else {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.setAttribute("data-imageobject", "true");
      script.textContent = JSON.stringify(structuredData);
      document.head.appendChild(script);
    }
    
    return () => {
      const script = document.querySelector('script[type="application/ld+json"][data-imageobject]');
      if (script) {
        script.remove();
      }
    };
  }, [url, name, description, width, height]);

  return null;
}