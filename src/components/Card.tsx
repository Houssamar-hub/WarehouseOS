interface Props {
  children: React.ReactNode;
}

export default function Card({ children }: Props) {
  return (
    <div
      className="
        bg-white
        rounded-3xl
        shadow-sm
        border
        border-slate-200
        p-6
      "
    >
      {children}
    </div>
  );
}