interface Props {
  title: string;
  subtitle: string;
}

export default function PageTitle({
  title,
  subtitle,
}: Props) {
  return (
    <div>

      <h1 className="text-3xl font-bold text-slate-900">
        {title}
      </h1>

      <p className="text-slate-500 mt-2">
        {subtitle}
      </p>

    </div>
  );
}