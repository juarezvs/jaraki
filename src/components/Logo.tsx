import { JarakiIcon } from "./JarakiIcon";

type LogoProps = {
  dark?: boolean;
};

export function Logo({ dark = false }: LogoProps) {
  return (
    <div className="flex items-center gap-3">
      <JarakiIcon className="h-12 w-12" />
      <span
        className={[
          "text-2xl font-black tracking-[0.18em]",
          dark ? "text-white" : "text-slate-950",
        ].join(" ")}
      >
        JARAKI
      </span>
    </div>
  );
}
