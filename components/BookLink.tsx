import { site } from "@/lib/site";

/** Every booking button goes through here, so all of them open SQUIRE the same way. */
export function BookLink({
  href = site.links.booking,
  className = "btn btn-sage",
  children = "Book appointment",
  label,
  onClick,
}: {
  href?: string;
  className?: string;
  children?: React.ReactNode;
  label?: string;
  onClick?: () => void;
}) {
  return (
    <a href={href} target="_blank" rel="noopener" className={className} aria-label={label} onClick={onClick}>
      {children}
    </a>
  );
}
