const reasons = [
  ["Made to order", "Built to your requirement"],
  ["Skilled team", "Trained technicians and an experienced design team"],
  ["Lower running costs", "Energy-efficient, cost-effective units"],
  ["Eco-friendly", "Environment-friendly refrigerant gases"],
  ["After-sales support", "Strong service backup"],
  [
    "Branded components",
    "Emerson Copeland, Danfoss, Bitzer, Frascold, GEA Bock, J&E Hall, Refcomp, Grundfos, Kirloskar, Crompton",
  ],
];

export default function WhyCoolWell() {
  return (
    // Pulled up over the snowy, white-faded bottom of the Supplies section
    <section
      id="about"
      className="relative z-10 -mt-[208px] bg-white/0 pb-16 text-[#0E0E0E]"
    >
      <h2 id="why-heading" className="px-4 text-center font-manrope text-[40px] leading-[1.099] font-medium tracking-[-0.05em] sm:text-5xl">
        Why CoolWell
      </h2>
      <p
        aria-label="Five stars"
        className="mt-3 text-center text-[15px] leading-none tracking-[0.12em] text-[#1F3D91]"
      >
        ★★★★★
      </p>

      <ol className="mx-auto mt-8 grid max-w-[560px] gap-5 px-9 font-manrope">
        {reasons.map(([label, text], i) => (
          <li key={label} className="grid grid-cols-[22px_1fr] text-[14px] leading-[1.3] font-medium">
            <span className="text-base">{i + 1}.</span>
            <p>
              <strong className="text-base font-medium">{label}:</strong> {text}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
}
