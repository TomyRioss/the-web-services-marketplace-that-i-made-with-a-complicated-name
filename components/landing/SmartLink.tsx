import type { AnchorHTMLAttributes } from "react";
import { WHATSAPP_URL } from "./constants";

type SmartLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };

export function SmartLink({ href, ...props }: SmartLinkProps) {
  const external = href.startsWith("http");
  return (
    <a
      href={href.startsWith("#") ? `/${href}` : href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    />
  );
}

export { WHATSAPP_URL };
