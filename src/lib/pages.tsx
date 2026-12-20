import { createContext, useContext, type AnchorHTMLAttributes, type ComponentType } from "react";

export type PageDefinition = {
  component: ComponentType;
  head?: () => { meta?: Array<{ title?: string; name?: string; property?: string; content?: string }>; links?: Array<Record<string, string>> };
};

// Page definitions retain the source site's metadata and component structure.
export const createFileRoute = (_path: string) => (page: PageDefinition) => page;
export const PagePath = createContext("/");

type LinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
  to: string;
  hash?: string;
  activeOptions?: { exact?: boolean };
  activeProps?: { className?: string };
};

export function Link({ to, hash, activeOptions, activeProps, className, ...props }: LinkProps) {
  const path = useContext(PagePath);
  const active = path === to || (!activeOptions?.exact && to !== "/" && path.startsWith(to + "/"));
  return <a {...props} href={to + (hash ? "#" + hash : "")}
    className={active && activeProps?.className ? activeProps.className : className}
    aria-current={active ? "page" : undefined} />;
}
