// Prepara os eventos do Calendário (src/_data/eventos.json).
//
// Cada evento:
//   {
//     "titulo": "Nome do evento",
//     "inicio": "2027-01-31",      obrigatório, AAAA-MM-DD
//     "fim": "2027-02-02",         opcional, para eventos de vários dias
//     "quando": "Domingos, a partir de 14 de fevereiro",   opcional, substitui a data por extenso
//     "visivelAte": "2027-03-28",  opcional, último dia em que aparece (cursos de várias semanas)
//     "hora": "15:00",             opcional
//     "local": "Onde é",           opcional
//     "descricao": "Uma frase.",   opcional (ou ["Parágrafo 1", "Parágrafo 2"])
//     "destaque": "Inscrições até…", opcional, frase a negrito
//     "imagem": {                  opcional, cartaz (ficheiro em src/assets/img/eventos/)
//       "src": "/assets/img/eventos/nome.jpg", "alt": "O que mostra", "largura": 1200, "altura": 675
//     },
//     "links": [                   opcional, uma ou mais ligações
//       { "texto": "Inscrições", "url": "https://…" }
//     ]
//   }
// A ordem no ficheiro não interessa: são ordenados pela data.

const formatar = (data, opcoes) =>
  new Intl.DateTimeFormat("pt-PT", { timeZone: "UTC", ...opcoes }).format(data);

const lerData = (texto, titulo) => {
  const data = new Date(`${texto}T00:00:00Z`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(texto) || Number.isNaN(data.getTime()) || data.toISOString().slice(0, 10) !== texto) {
    throw new Error(`eventos.json: data inválida "${texto}" no evento "${titulo}" (usar AAAA-MM-DD)`);
  }
  return data;
};

const maiuscula = (t) => t.charAt(0).toUpperCase() + t.slice(1);

// Dia de hoje em Portugal, no formato AAAA-MM-DD
const hojeEmLisboa = () => new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Lisbon" }).format(new Date());

export function eventosPorMes(eventos, hoje = hojeEmLisboa()) {
  const meses = new Map();

  const proximos = eventos
    .map((e) => {
      const inicio = lerData(e.inicio, e.titulo);
      const diaFim = e.fim || e.inicio;
      const fim = lerData(diaFim, e.titulo);
      const ultimoDia = e.visivelAte || diaFim;
      lerData(ultimoDia, e.titulo);
      if (fim < inicio) throw new Error(`eventos.json: o fim é antes do início no evento "${e.titulo}"`);

      const diaCompleto = { weekday: "long", day: "numeric", month: "long" };
      const quando = e.quando || (diaFim === e.inicio
        ? maiuscula(formatar(inicio, diaCompleto))
        : `De ${formatar(inicio, diaCompleto)} a ${formatar(fim, diaCompleto)}`);

      return {
        ...e,
        descricao: [].concat(e.descricao || []),
        ultimoDia,
        quando,
        dia: formatar(inicio, { day: "numeric" }),
        mesCurto: formatar(inicio, { month: "short" }).replace(".", ""),
        mes: maiuscula(formatar(inicio, { month: "long", year: "numeric" })),
      };
    })
    .filter((e) => e.ultimoDia >= hoje)
    .sort((a, b) => a.inicio.localeCompare(b.inicio) || (a.hora || "").localeCompare(b.hora || ""));

  for (const e of proximos) {
    if (!meses.has(e.mes)) meses.set(e.mes, []);
    meses.get(e.mes).push(e);
  }
  return [...meses].map(([nome, lista]) => ({ nome, eventos: lista }));
}
