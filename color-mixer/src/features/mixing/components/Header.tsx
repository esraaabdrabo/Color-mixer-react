type HeaderProps = {
  title: string;
};

export function Header({ title }: HeaderProps) {
  return (
    <header className="flex items-center gap-2 py-4">
      <img
        src="/assets/header-logo.png"
        alt="Color Mixer logo"
        className="h-12"
      />
      <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
    </header>
  );
}
