import React from "react";

const avatars = ["A", "B", "C", "D", "E"];

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-[#050c09] text-white">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute left-1/2 top-[47%] h-[280px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#00ff91]/[0.045] blur-[110px]" />

      {/* Top edge / navbar hint */}
      <div className="pointer-events-none absolute left-0 right-0 top-0 h-[72px]">
        <div className="absolute right-[17%] top-0 h-[15px] w-[96px] rounded-b-full border-x border-b border-[#00ff91]/40" />

        <div className="absolute right-[3.3%] top-0 h-[15px] w-[190px] rounded-b-[22px] bg-[#16ff91]" />
      </div>

      {/* HERO */}
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 pt-2">
        {/* Heading */}
        <div className="text-center">
          <h1
            className="
              text-[clamp(54px,5.15vw,82px)]
              font-extrabold
              leading-[0.93]
              tracking-[-0.055em]
            "
          >
            <span className="block text-[#edf4f0]">
              Sudah tahu dosamu?
            </span>

            <span className="relative mt-[7px] block text-[#edf4f0]">
              Waktunya mengaku.
              
              {/* underline */}
              <span
                className="
                  absolute
                  -bottom-[4px]
                  left-[1%]
                  right-[1%]
                  h-[4px]
                  rounded-full
                  bg-[#8dfab7]
                  shadow-[0_0_10px_rgba(67,255,158,0.28)]
                "
              />
            </span>
          </h1>
        </div>

        {/* Subtitle */}
        <p
          className="
            mt-[31px]
            text-center
            text-[clamp(17px,1.35vw,22px)]
            font-medium
            tracking-[-0.02em]
            text-[#708e7e]
          "
        >
          Gratis. Anonim. Tidak ada ceramah. Hanya karma.
        </p>

        {/* CTA */}
        <button
          type="button"
          className="
            group
            relative
            mt-[53px]
            flex
            h-[70px]
            min-w-[376px]
            items-center
            justify-center
            rounded-full
            bg-[#18f58d]
            px-10
            text-[20px]
            font-semibold
            tracking-[-0.02em]
            text-[#03120c]
            shadow-[0_0_0_1px_rgba(255,255,255,0.05),0_0_32px_rgba(15,255,143,0.25)]
            transition-all
            duration-300
            hover:-translate-y-1
            hover:bg-[#25fa96]
            hover:shadow-[0_0_0_1px_rgba(255,255,255,0.08),0_0_46px_rgba(15,255,143,0.4)]
            active:translate-y-0
          "
        >
          <span>Mulai Perjalanan Karmaku</span>

          <span
            className="
              ml-2
              inline-block
              text-[25px]
              leading-none
              transition-transform
              duration-300
              group-hover:translate-x-1
            "
          >
            →
          </span>
        </button>

        {/* Social proof */}
        <div className="mt-[30px] flex items-center justify-center">
          {/* avatars */}
          <div className="flex items-center">
            {avatars.map((avatar, index) => (
              <div
                key={avatar}
                className="
                  flex
                  h-[33px]
                  w-[33px]
                  items-center
                  justify-center
                  rounded-full
                  border-[2px]
                  border-[#06110c]
                  text-[13px]
                  font-bold
                  text-[#13f187]
                  shadow-[0_0_0_1px_rgba(0,255,130,0.08)]
                "
                style={{
                  marginLeft: index === 0 ? 0 : "-7px",
                  backgroundColor: [
                    "#0e3925",
                    "#174d2d",
                    "#0d3a27",
                    "#1e6336",
                    "#13512b",
                  ][index],
                  zIndex: avatars.length - index,
                }}
              >
                {avatar}
              </div>
            ))}
          </div>

          <p
            className="
              ml-[16px]
              whitespace-nowrap
              text-[17px]
              font-medium
              tracking-[-0.02em]
              text-[#2d493c]
            "
          >
            Bergabung dengan 24.182 pendosa lain
          </p>
        </div>
      </div>

      {/* Help button */}
      <button
        aria-label="Bantuan"
        className="
          absolute
          bottom-[-1px]
          right-0
          z-20
          flex
          h-[40px]
          w-[55px]
          items-center
          justify-center
          rounded-tl-[20px]
          rounded-tr-none
          rounded-br-none
          rounded-bl-none
          border
          border-white/[0.12]
          bg-[#171b19]
          text-[25px]
          font-light
          text-white/[0.82]
          shadow-[0_-2px_14px_rgba(0,0,0,0.3)]
        "
      >
        ?
      </button>

      {/* Right edge accent */}
      <div className="absolute bottom-0 right-0 top-[85%] w-[3px] bg-[#18f58d]/70" />
    </section>
  );
}