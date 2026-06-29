import React from "react";

export interface LinkProps extends React.ComponentPropsWithoutRef<"a"> {
  to: string;
}

export function Link({ to, children, onClick, ...props }: LinkProps) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    // If user holds control/command, or if it's an external blank link, run standard browser behavior
    if (
      e.ctrlKey ||
      e.metaKey ||
      e.shiftKey ||
      props.target === "_blank" ||
      to.startsWith("http") ||
      to.endsWith(".xml") ||
      to.endsWith(".txt")
    ) {
      if (onClick) onClick(e);
      return;
    }

    e.preventDefault();
    window.history.pushState({}, "", to);
    window.dispatchEvent(new Event("popstate"));
    
    // Scroll to top of window on route change
    window.scrollTo({ top: 0, behavior: "smooth" });
    
    if (onClick) onClick(e);
  };

  return (
    <a href={to} onClick={handleClick} {...props}>
      {children}
    </a>
  );
}
