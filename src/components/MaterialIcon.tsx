interface MaterialIconProps {
  icon: string;
  className?: string;
  filled?: boolean;
}

const MaterialIcon = ({ icon, className = "", filled = false }: MaterialIconProps) => (
  <span
    className={`material-symbols-outlined ${className}`}
    style={filled ? { fontVariationSettings: "'FILL' 1, 'wght' 300, 'GRAD' 0, 'opsz' 24" } : undefined}
  >
    {icon}
  </span>
);

export default MaterialIcon;
