// React Functional Component
// React Server Component (RSC)

import Image from "next/image";
import Link from "next/link";

// Pascal Case Naming convention
export default function StylingWithTailwind() {
  console.log("Server componnent is rendering...");

  return (
    <div className="relative flex flex-col min-h-screen justify-center items-center gap-6">
      <h1 className="text-sky-500 font-bold text-3xl capitalize">
        This is my first heading as h1
      </h1>

      <h2 className="font-bold text-lg text-primary">
        1. Primary Design Token
      </h2>

      <div className="flex gap-4 text-xs text-center">
        <div className="w-40 h-40 p-4 bg-primary text-white">
          Background Primary
        </div>

        <div className="w-40 h-40 p-4 border-primary border">
          Border Primary
        </div>

        <div className="w-40 h-40 p-4 outline-primary outline-4">
          Outline Primary
        </div>

        <div className="relative w-40 h-40 p-4 border-primary border">
          <h2>Positions (Relative/Absolute)</h2>
          <div className="w-20 h-20 bg-purple-500 absolute bottom-2 right-3 z-40">
            {/* Image Here */}
            <Image
              src="/sample.png"
              alt="..."
              className="h-full w-full object-contain"
              width={80}
              height={80}
            />
          </div>
        </div>

        <div className="w-40 h-40 p-4 bg-emerald-500">
          Named Colors
          <br /> (Emerald 500)
        </div>

        <div className="w-20 h-20 p-4 bg-amber-500 absolute top-2 right-3 z-50"></div>

        <div className="w-40 h-40 p-4 bg-[#6c5ce7] text-white">
          Custom Colors
          <br /> (#6c5ce7)
        </div>

        <div className="w-60 h-40 p-4 bg-indigo-700 text-white text-left">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore et
          <br />
          <br /> dolore magna aliqua.{" "}
          <strong className="text-yellow-300">Ut enim ad minim</strong> veniam,
          quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
          commodo.
        </div>
      </div>

      <h2 className="text-emerald-500 font-bold text-lg">
        1. Flex vs Grid (Text Emerald 500)
      </h2>

      <ol className="flex flex-col space-y-2">
        <Link href="/styling/grid">
          <li className="w-full text-primary hover:underline">
            Example 01: Grid
          </li>
        </Link>
        <Link href="/styling/flex-box">
          <li className="w-full text-primary hover:underline">
            Example 02: Flex box
          </li>
        </Link>
        <Link href="/styling/flex-one">
          <li className="w-full text-primary hover:underline">
            Example 03: Flex 1
          </li>
        </Link>
      </ol>

      {/* <p className="">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod
        tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim
        veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea
        commodo. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
        eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
        minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip
        ex ea commodo
      </p> */}
    </div>
  );
}
