import React from 'react';

// A small set of browser-native controls for running the course on any static host.
export function PageFrame({children, ...attributes}: React.PropsWithChildren<React.HTMLAttributes<HTMLDivElement>>) {
  return <div className="page-frame" {...attributes}>{children}</div>;
}

export function CloseButton({label, onClick}: {label: string; onClick: () => void}) {
  return <button type="button" className="mm-close" aria-label={label} onClick={onClick}>×</button>;
}

export function TextLink({children, href}: React.PropsWithChildren<{href: string}>) {
  return <a href={href} target="_blank" rel="noopener noreferrer">{children}</a>;
}
