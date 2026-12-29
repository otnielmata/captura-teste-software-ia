// Moldura de janela usada nas ilustrações e no terminal.
export default function Janela({ titulo, className = '', children, ...resto }) {
  return (
    <div className={`janela ${className}`} {...resto}>
      <div className="janela-topo">
        <i /><i /><i />
        <span>{titulo}</span>
      </div>
      {children}
    </div>
  );
}
