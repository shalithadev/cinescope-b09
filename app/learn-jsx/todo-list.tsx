import Image from "next/image";

export default function TodoList() {
  return (
    <>
      <h1 className="text-[22px] font-bold mb-3.5">Hedy Lamarr&apos;s Todos</h1>
      <Image
        src="https://react.dev/images/docs/scientists/yXOvdOSs.jpg"
        alt="Hedy Lamarr"
        className="photo h-22.5"
        width={100}
        height={100}
      />
      <ul className="ps-5">
        <li>Invent new traffic lights</li>
        <li>Rehearse a movie scene</li>
        <li>Improve the spectrum technology</li>
      </ul>
    </>
  );
}
