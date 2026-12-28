const dinners = [
  {
    name: "Pollo con arroz a la jardinera",
    sides: ["Pollo al horno", "Arroz a la jardinera", "Ensalada blanca"],
    christmas: [42, 509], newYear: [32, 405],
  },
  {
    name: "Pollo con arroz a la parmesana",
    sides: ["Pollo al horno", "Arroz a la parmesana", "Verduras salteadas con zanahoria, vainita y papitas cóctel"],
    christmas: [635, 503], newYear: [534, 402],
  },
  {
    name: "Asado con puré",
    sides: ["Asado (1 rodaja)", "Arroz blanco o a la jardinera", "Puré de papa amarilla"],
    christmas: [42, 849], newYear: [31, 692],
  },
  {
    name: "Pollo con arroz árabe",
    sides: ["Pollo al horno", "Arroz árabe", "Ensalada navideña"],
    christmas: [635, 847], newYear: [534, 691],
  },
];

const newYearDinners = [
  ...dinners,
  { name: "Lechón", sides: [], newYear: [36, 1018] },
  { name: "Pavo", sides: [], newYear: [546, 1018] },
];

export default function DinnerCards({ flyer, newYear = false }: { flyer: string; newYear?: boolean }) {
  const menu = newYear ? newYearDinners : dinners;
  const [width, height, cropWidth] = newYear ? [1024, 1536, 300] : [1199, 1312, 360];
  const cropHeight = cropWidth * 220 / 360;
  return (
    <div className={`mx-auto grid sm:grid-cols-2 gap-5 ${newYear ? "max-w-6xl lg:grid-cols-3" : "max-w-7xl xl:grid-cols-4"}`}>
      {menu.map(({ name, sides, ...photos }, index) => {
        const [x, y] = newYear ? photos.newYear : dinners[index].christmas;
        const option = `Opción ${index + 1}`;
        const details = sides.length ? "precio y disponibilidad" : "precio, disponibilidad y guarniciones";
        const message = `¡Hola, Mi Dulce Antojo! Quisiera pedir la opción ${index + 1} del menú ${newYear ? "de Año Nuevo" : "navideño"} (${name}). ¿Me confirman ${details}?`;
        return (
          <article key={name} className="flex flex-col overflow-hidden rounded-2xl bg-white border border-[#e6cd9f] shadow-sm">
            {/* Coordenadas en píxeles sobre el flyer de cada celebración. */}
            <div aria-hidden="true" className="aspect-[360/220] bg-no-repeat" style={{
              backgroundImage: `url(${flyer})`,
              backgroundSize: `${width / cropWidth * 100}% auto`,
              backgroundPosition: `${x / (width - cropWidth) * 100}% ${y / (height - cropHeight) * 100}%`,
            }} />
            <div className="px-5 pb-5 flex flex-col flex-1">
              <span className={`-mt-4 self-start ${newYear ? "bg-[#1a345c]" : "bg-[#a51b2c]"} text-white rounded-full border border-[#f6ce84] text-xs tracking-wider px-4 py-2 font-semibold uppercase`}>{option}</span>
              <h3 className="font-serif font-bold text-2xl mt-4 sm:min-h-16">{name}</h3>
              {sides.length ? (
                <ul className="my-5 space-y-2 text-sm text-[#554740] list-disc pl-4 marker:text-current">
                  {sides.map(side => <li key={side}>{side}</li>)}
                </ul>
              ) : (
                <p className="my-5 text-sm text-[#554740]">Consulta las guarniciones y el tamaño de la porción por WhatsApp.</p>
              )}
              <a href={`https://wa.me/51967636632?text=${encodeURIComponent(message)}`} target="_blank" rel="noopener noreferrer"
                aria-label={`Pedir por WhatsApp, ${option}`}
                className={`mt-auto text-center ${newYear ? "bg-[#10294f] hover:bg-[#214477]" : "bg-[#104936] hover:bg-[#096346]"} text-white rounded-full py-3.5 text-sm font-semibold`}>
                Pedir por WhatsApp ↗
              </a>
            </div>
          </article>
        );
      })}
    </div>
  );
}
