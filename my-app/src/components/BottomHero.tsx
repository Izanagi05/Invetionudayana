const avatars = ["A", "B", "C", "D", "E"];

export default function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-[#d2ebde] text-[#203028] pb-16">
      {/* HERO */}
      <div className="relative z-50 flex min-h-[80vh] flex-col items-center justify-center px-4">
        {/* Heading */}
        <div className="text-center">
          <h1
            className="
              text-[clamp(38px,11vw,82px)]
              font-extrabold
              leading-[0.93]
              tracking-[-0.055em]
              text-[#203028]
            "
          >
            <span className="block">Sudah tahu dosamu?</span>

            <span className="relative mt-[12px] block">
              Waktunya mengaku.
              {/* underline */}
              <span
                className="
                  absolute
                  -bottom-[6px]
                  left-[1%]
                  right-[1%]
                  h-[5px]
                  rounded-full
                  bg-[#4e9b7c]
                  shadow-[0_2px_8px_rgba(78,155,124,0.4)]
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
            text-[clamp(15px,1.35vw,22px)]
            font-semibold
            tracking-[-0.02em]
            text-[#385244]
          "
        >
          Gratis. Anonim. Tidak ada ceramah. Hanya karma.
        </p>

        {/* CTA */}
        <button
          type="button"
          onClick={() => window.location.assign("/register")}
          className="
            group
            relative
            mt-[42px]
            flex
            h-[68px]
            w-full
            max-w-[380px]
            items-center
            justify-center
            rounded-full
            bg-[#4e9b7c]
            border-2
            border-[#34735a]
            px-5
            text-[18px]
            font-bold
            tracking-[-0.02em]
            text-[#f8f6ea]
            shadow-[0_6px_0_#34735a]
            transition-all
            duration-200
            hover:-translate-y-1
            hover:bg-[#34735a]
            hover:shadow-[0_8px_0_#203028]
            active:translate-y-1
            active:shadow-[0_2px_0_#203028]
            cursor-pointer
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
              group-hover:translate-x-1.5
            "
          >
            →
          </span>
        </button>

        {/* Social proof */}
        <div className="mt-[32px] flex flex-wrap items-center justify-center gap-3 px-2">
          {/* avatars */}
          <div className="flex items-center">
            {avatars.map((avatar, index) => (
              <div
                key={avatar}
                className="
                  flex
                  h-[34px]
                  w-[34px]
                  items-center
                  justify-center
                  rounded-full
                  border-[2px]
                  border-[#d2ebde]
                  text-[12px]
                  font-bold
                  text-[#f8f6ea]
                  shadow-sm
                "
                style={{
                  marginLeft: index === 0 ? 0 : "-8px",
                  backgroundColor: [
                    "#34735a",
                    "#4e9b7c",
                    "#556e60",
                    "#2d5a44",
                    "#82c3aa",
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
              text-center
              text-[14px]
              font-bold
              tracking-[-0.02em]
              text-[#385244]
            "
          >
            Bergabung dengan 24.182 pendosa lingkungan lain
          </p>
        </div>
      </div>
    </section>
  );
}
