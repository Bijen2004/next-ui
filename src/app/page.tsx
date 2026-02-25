import Courses from "@/components/Courses";
import Service from "@/components/Service";

export default function Home() {
  return (
    <main className="flex flex-col gap-10">
      <Courses />
      <div className="h-1 w-[90vw] bg-gray-300 mx-auto">
      <Service />
      </div>
    </main>
  );
}
