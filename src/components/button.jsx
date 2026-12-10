import './Button.scss';

function Button({
  text = '', 
  href = '',
  className = "standart",
  target = "_self",
  onClick
}) {
  const buttonClass = `btn_${className}`.trim();
  // Всегда рендерим тег <a>, так как все кнопки на сайте — это ссылки
  if (href === 'swap') {
    return (
      <button type="button" className={buttonClass} onClick={onClick}>
        {text}
      </button>
    );
  }
  return (
    <a
      href={href} 
      className={buttonClass}
      target={target}
      rel={target === "_blank" ? "noopener noreferrer" : undefined} // Безопасность для новых вкладок
    >
      {text}
    </a>
  );
}

export default Button;