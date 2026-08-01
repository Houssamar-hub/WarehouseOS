type Props = {
  message: string;
};

export default function ErrorMessage({
  message,
}: Props) {
  if (!message) return null;

  return (
    <div className="rounded-lg bg-red-100 border border-red-400 p-4 text-red-700">
      {message}
    </div>
  );
}