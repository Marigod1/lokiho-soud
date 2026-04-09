export interface EvidenceItem {
  id: string;
  type: 'Indictment' | 'Evidence' | 'Witness' | 'Prosecution' | 'Defense' | 'Verdict';
  title: string;
  content: string;
  category: 'Prosecution' | 'Defense' | 'Neutral';
}

export const evidenceData: EvidenceItem[] = [
  {
    id: '1',
    type: 'Indictment',
    title: 'Obvinění proti Lokimu',
    content: 'Loki Laufeyjarson je obviněn z úkladné vraždy Baldra a maření jeho návratu z Helheimu.',
    category: 'Neutral',
  },
  {
    id: '2',
    type: 'Evidence',
    title: 'Důkaz A: Jmelí',
    content: 'Šipka vyrobená ze jmelí, vyřezaná ostrou čepelí. Stopy dřevěných hoblin nalezené poblíž Lokiho sedadla.',
    category: 'Prosecution',
  },
  {
    id: '3',
    type: 'Witness',
    title: 'Svědek: Heimdall',
    content: 'Svědectví o spatření podezřelé postavy v přestrojení, která mluvila s královnou Frigg o Baldrově jediné slabině.',
    category: 'Prosecution',
  },
  {
    id: '4',
    type: 'Prosecution',
    title: 'Argument obžaloby 1',
    content: 'Loki nejednal v návalu vášně. Naplánoval to tak, že oklamal Frigg a zneužil slepého boha Höda jako zbraň.',
    category: 'Prosecution',
  },
  {
    id: '5',
    type: 'Defense',
    title: 'Argument obhajoby 1',
    content: 'Nedostatek fyzických důkazů. Nikdo neviděl Lokiho dotknout se šípu. Höd vystřelil vlastní rukou.',
    category: 'Defense',
  },
  {
    id: '6',
    type: 'Evidence',
    title: 'Důkaz B: Magický podpis',
    content: 'Vysoká koncentrace síry a iluzorní magie detekovaná na místě, kde obryně Thökk odmítla plakat.',
    category: 'Prosecution',
  },
  {
    id: '7',
    type: 'Witness',
    title: 'Svědek: Hermódr',
    content: 'Zpráva z podsvětí. Jediná duše (Loki v přestrojení) odsoudila Baldra k záhubě tím, že odmítla truchlit.',
    category: 'Prosecution',
  },
  {
    id: '8',
    type: 'Prosecution',
    title: 'Argument obžaloby 2',
    content: 'Tím, že zabránil Baldrovu vzkříšení, Loki dokázal, že jeho úmyslem nebyl žert, ale chladnokrevný atentát.',
    category: 'Prosecution',
  },
  {
    id: '9',
    type: 'Defense',
    title: 'Argument obhajoby 2',
    content: 'Osud (Wyrd). Proroctví pravilo, že Baldr zemře. Loki je pouze nástrojem osudu, nikoliv jeho architektem.',
    category: 'Defense',
  },
  {
    id: '10',
    type: 'Evidence',
    title: 'Důkaz C: Historie',
    content: 'Záznamy o Lokiho předchozích zločinech (Sifiny vlasy, únos Idunn) ukazující vzorec zlomyslného chování.',
    category: 'Prosecution',
  },
];
