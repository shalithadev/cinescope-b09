// 1. Grid
// 2. Grid Cols
// 3. Name Colors
// 4. Gap
// 5. Breakpoints and Media Quaries
// 6. Responsive Design
export default function GridPage() {
  return (
    <div className="flex flex-col min-h-screen justify-center items-center p-6 bg-amber-200 gap-6">
      <h1 className="text-3xl font-bold">1. Tailwind Grid Layout</h1>
      <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        <div className="h-40 w-full p-6 bg-purple-400 text-center">
          Child 01
        </div>
        <div className="h-40 w-full p-6 bg-teal-400 text-center">Child 02</div>
        <div className="h-40 w-full p-6 bg-orange-400 text-center">
          Child 03
        </div>
        <div className="h-40 w-full p-6 bg-emerald-400 text-center">
          Child 04
        </div>
        <div className="h-40 w-full p-6 bg-indigo-400 text-center">
          Child 05
        </div>
        <div className="h-40 w-full p-6 bg-lime-400 text-center">Child 06</div>
        <div className="h-40 w-full p-6 bg-red-400 text-center">Child 07</div>
        <div className="h-40 w-full p-6 bg-blue-400 text-center">Child 08</div>
      </div>
    </div>
  );
}
