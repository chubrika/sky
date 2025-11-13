import Navbar from "./Navbar";

export default function Header() {
  return (
    <header className="border-b border-neutral-200 bg-white">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-6">
        <div className="text-2xl font-semibold">Sky</div>
        <Navbar />
      </div>
    </header>
  );
}

