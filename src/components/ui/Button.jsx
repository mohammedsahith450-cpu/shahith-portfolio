import "./Button.css";

function Button({
  children,
  href,
  onClick,
  variant = "primary",
  target,
  rel,
  download,
  ...rest
}) {
  const className = `btn btn--${variant}`;

  if (href) {
    return (
      <a
        href={href}
        className={className}
        onClick={onClick}
        target={target}
        rel={target === "_blank" ? "noreferrer noopener" : rel}
        download={download}
        {...rest}
      >
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={className} onClick={onClick} {...rest}>
      {children}
    </button>
  );
}

export default Button;
