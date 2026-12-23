const paths = {
  close: "M6 6 18 18M18 6 6 18",
  left: "M15 5 8 12 15 19",
  right: "M9 5 16 12 9 19",
};

export default function Icon({ name }) {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
