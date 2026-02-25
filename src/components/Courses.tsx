import Image from "next/image";

interface StatCardProps {
  title: string;
  subtitle1: string;
  subtitle2: string;
  number: string;
}

function StatCard({ title, subtitle1, subtitle2, number }: StatCardProps) {
  return (
    <div className="relative flex h-auto w-full flex-shrink-0 overflow-hidden rounded-[32px] bg-[#F9EBEC] text-[#C33241] xl:h-[461px] xl:w-[280px]">
      <div className="flex w-full flex-row items-center justify-between px-6 py-6 xl:hidden">
        <div className="flex flex-col gap-[4px]">
          <span
            className="text-[22px] font-bold leading-[1.2]"
            style={{ fontFamily: "Outfit, sans-serif" }}
          >
            {title}
          </span>
          <span
            className="text-[13px] font-normal leading-[1.4]"
            style={{ fontFamily: "Outfit, sans-serif" }}
          >
            {subtitle1}
          </span>
          <span
            className="text-[13px] font-normal leading-[1.4]"
            style={{ fontFamily: "Outfit, sans-serif" }}
          >
            {subtitle2}
          </span>
        </div>

        <div className="flex items-start leading-none">
          <span
            className="text-[80px] leading-[1]"
            style={{ fontFamily: "Nohemi, Outfit, sans-serif", fontWeight: 700 }}
          >
            {number}
          </span>
          <span
            className="mt-2 text-[36px] leading-[1]"
            style={{ fontFamily: "Nohemi, Outfit, sans-serif", fontWeight: 700 }}
          >
            +
          </span>
        </div>
      </div>

      <div className="hidden w-full xl:block">
        <div className="absolute inset-x-0 top-0 h-[300px] flex items-center justify-center">
          <div
            style={{
              transform: "rotate(-90deg)",
              width: "200px",
            }}
            className="flex flex-col items-start justify-center gap-[6px]"
          >
            <span
              className="text-[24px] font-bold leading-[1.2]"
              style={{ fontFamily: "Outfit, sans-serif" }}
            >
              {title}
            </span>
            <span
              className="text-[14px] font-normal leading-[1]"
              style={{ fontFamily: "Outfit, sans-serif", whiteSpace: "nowrap" }}
            >
              {subtitle1}
            </span>
            <span
              className="text-[14px] font-normal leading-[1.4]"
              style={{ fontFamily: "Outfit, sans-serif", whiteSpace: "nowrap" }}
            >
              {subtitle2}
            </span>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 flex pb-7 items-center justify-center">
          <div className="flex items-start leading-none">
            <span
              className="text-[140px] leading-[1] nohemi"
              style={{ fontFamily: "Nohemi, Outfit, sans-serif", fontWeight: 700 }}
            >
              {number}
            </span>
            <span
              className="mt-3 text-[56px] leading-[1] nohemi"
              style={{ fontFamily: "Nohemi, Outfit, sans-serif", fontWeight: 700 }}
            >
              +
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Courses() {
  return (
    <section className="w-full bg-white">
      <div className="mx-auto w-full max-w-[1440px] px-6 py-12 sm:px-10 xl:px-[112px] xl:py-[100px]">
        <div className="flex w-full flex-col gap-4 xl:max-w-[1216px]">
          <div className="flex w-full flex-col gap-2 xl:max-w-[528px]">
            <p
              className="text-[18px] leading-[26px] text-[#414141] sm:text-[20px] sm:leading-[28px] xl:text-[24px] xl:leading-[30px]"
              style={{ fontFamily: "Outfit, sans-serif", fontWeight: 400 }}
            >
              Explore our classes and master trending skills!
            </p>
            <h2
              className="flex flex-wrap items-center gap-2 text-[24px] font-bold leading-[120%] text-[#2B2B2B] sm:text-[28px] xl:text-[32px] xl:flex-nowrap xl:whitespace-nowrap nohemi"
              style={{ fontFamily: "Nohemi, Outfit, sans-serif", fontWeight: 700 }}
            >
              <span>Dive Into</span>
              <span className="text-[#1f9d72]">
                What&apos;s Hot Right Now! <span aria-hidden>🔥</span>
              </span>
            </h2>
          </div>
        </div>

        <div className="mt-5 flex flex-col gap-4 sm:gap-6 xl:mt-10 xl:flex-row xl:gap-8">
          <div className="relative flex w-full flex-col rounded-[32px] bg-[#C33241] px-6 py-6 text-[#F9EBEC] sm:px-8 xl:h-[461px] xl:w-[592px] xl:flex-shrink-0">
            <div className="flex justify-end">
              <span
                className="flex cursor-pointer items-center gap-2 text-[16px] leading-[23px] sm:text-[18px]"
                style={{ fontFamily: "Outfit, sans-serif", fontWeight: 600 }}
              >
                View all Courses <span className="text-[20px]">→</span>
              </span>
            </div>
            <div className="mt-6 flex flex-1 items-center justify-center gap-6 sm:gap-8 xl:gap-[42px]">
              <Image
                src="/React.svg"
                alt="React"
                width={75}
                height={75}
                className="h-[55px] w-[55px] rotate-[-16.67deg] sm:h-[65px] sm:w-[65px] xl:h-[75px] xl:w-[75px]"
                priority
              />
              <Image
                src="/LikeandComment.svg"
                alt="Engagement"
                width={75}
                height={75}
                className="h-[55px] w-[55px] rotate-[7.22deg] sm:h-[65px] sm:w-[65px] xl:h-[75px] xl:w-[75px]"
              />
              <Image
                src="/vue.svg"
                alt="Vue"
                width={56}
                height={75}
                className="h-[55px] w-[44px] rotate-[-8.97deg] sm:h-[65px] sm:w-[52px] xl:h-[75px] xl:w-[56px]"
              />
              <Image
                src="/Pencil.svg"
                alt="Design"
                width={75}
                height={75}
                className="h-[55px] w-[55px] rotate-[12.61deg] sm:h-[65px] sm:w-[65px] xl:h-[75px] xl:w-[75px]"
              />
            </div>

            <div className="mt-6 flex items-center gap-4">
              <div className="flex items-start leading-none">
                <span
                  className="text-[90px] leading-[1] text-[#F9EBEC] sm:text-[110px] xl:text-[150px] nohemi"
                  style={{ fontFamily: "Nohemi, Outfit, sans-serif", fontWeight: 700 }}
                >
                  23
                </span>
                <span
                  className="mt-3 text-[40px] leading-[1] text-white sm:text-[48px] xl:text-[64px] nohemi"
                  style={{ fontFamily: "Nohemi, Outfit, sans-serif", fontWeight: 700 }}
                >
                  +
                </span>
              </div>
              <div className="flex flex-col gap-1">
                <p
                  className="text-[22px] leading-[30px] sm:text-[26px] sm:leading-[34px] xl:text-[32px] xl:leading-[40px]"
                  style={{ fontFamily: "Outfit, sans-serif", fontWeight: 700 }}
                >
                  All Courses
                </p>
                <p
                  className="max-w-[200px] text-[13px] leading-[20px] sm:max-w-[218px] sm:text-[15px] sm:leading-[22px] xl:text-[18px] xl:leading-[23px]"
                  style={{ fontFamily: "Outfit, sans-serif", fontWeight: 400 }}
                >
                  courses you&apos;re powering through right now.
                </p>
              </div>
            </div>
          </div>

          <StatCard
            title="Upcoming Courses"
            subtitle1="exciting new courses"
            subtitle2="waiting to boost your skills."
            number="05"
          />

          <StatCard
            title="Ongoing Courses"
            subtitle1="currently happening—don't"
            subtitle2="miss out on the action!"
            number="10"
          />
        </div>
      </div>
    </section>
  );
}