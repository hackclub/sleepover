export default function EventOverBanner() {
  return (
    <div
      className="relative z-[65] px-16 py-3 text-center text-[16px] md:text-[20px] text-white"
      style={{
        fontFamily: "'MADE Tommy Soft', sans-serif",
        background: "linear-gradient(90deg, #5A6BB5 0%, #7472A0 100%)",
        boxShadow: "0px 4px 8px rgba(108, 110, 160, 0.5)",
      }}
    >
      Sleepover is over, thanks for coming! Check out new stuff at{" "}
      <a href="https://hackclub.com/programs" className="font-bold underline underline-offset-4">
        hackclub.com/programs
      </a>
    </div>
  );
}
