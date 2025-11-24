interface TagProps {
  label: string;
  onClick?: () => void;
}

const Tag = ({ label, onClick }: TagProps) => {
  return (
    <span className="tag" onClick={onClick}>
      {label}
    </span>
  );
};

export default Tag;
