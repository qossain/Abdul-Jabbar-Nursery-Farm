export interface PlantGuide { description: string; light: string; water: string; source: string; botanical?: string; }
// General growing guidance, not measurements or identification of the individual nursery plant.
const guides: Record<string, PlantGuide> = {
  bird: {description: 'Bird of paradise is a tropical foliage plant with large, upright leaves.', light: 'Bright light', water: 'Water when the upper layer of soil dries, using a well drained pot.', source: 'https://plants.ces.ncsu.edu/plants/strelitzia/' , botanical: 'Strelitzia, species to confirm'},
  ginger: {description: 'This variegated foliage resembles shell ginger, with green and yellow striped leaves. Its identification should be confirmed.', light: 'Bright light or partial shade', water: 'Keep the soil evenly moist and well drained.', source: 'https://hort.extension.wisc.edu/articles/variegated-shell-ginger-alpinia-zerumbet-variegata/', botanical: 'Alpinia, identification to confirm'},
  figleaf: {description: 'Fiddle leaf fig is a tropical foliage plant known for its large, prominently veined leaves.', light: 'Bright, indirect light', water: 'Water when the top layer of soil feels dry; avoid standing water.', source: 'https://plants.ces.ncsu.edu/plants/ficus-lyrata/', botanical: 'Ficus lyrata'},
  palm: {description: 'This palm has fan shaped foliage and can be grown in a suitable sheltered position.', light: 'Bright, indirect light', water: 'Water when the surface of the mix starts to dry; ensure good drainage.', source: 'https://plants.ces.ncsu.edu/plants/rhapis-excelsa/', botanical: 'Palm, species to confirm'},
  pothos: {description: 'Money plant is a climbing foliage plant often grown on a support. The exact variety should be confirmed.', light: 'Bright, indirect light', water: 'Allow the upper layer of potting mix to dry before watering.', source: 'https://plants.ces.ncsu.edu/plants/epipremnum-aureum/', botanical: 'Species to confirm'},
  snake: {description: 'Snake plants have upright, patterned leaves and are grown indoors for their striking foliage.', light: 'Bright, indirect light; tolerates lower light', water: 'Allow the soil to dry between waterings and use a well drained potting mix.', source: 'https://plants.ces.ncsu.edu/plants/dracaena-trifasciata/', botanical: 'Dracaena trifasciata'},
  araucaria: {description: 'Araucaria is an evergreen plant with a slender trunk and tiered branches. It can be grown in a bright indoor space.', light: 'Bright light', water: 'Water regularly in a well drained mix, avoiding waterlogged soil.', source: 'https://plants.ces.ncsu.edu/plants/araucaria-heterophylla/', botanical: 'Araucaria, species to confirm'},
  corn: {description: 'The corn plant is a tropical evergreen with long, striped leaves, often grown indoors for its foliage.', light: 'Bright to moderate filtered light', water: 'Keep the mix lightly moist during growth, reducing water in winter. Use a pot with drainage.', source: 'https://plants.ces.ncsu.edu/plants/dracaena-fragrans/', botanical: 'Dracaena fragrans'},
  cordyline: {description: 'Cordyline is a tropical foliage plant with colourful upright leaves, grown in pots for sheltered spaces.', light: 'Bright, indirect light', water: 'Water regularly in a well drained mix, allowing the surface to dry slightly between waterings.', source: 'https://plants.ces.ncsu.edu/plants/cordyline-fruticosa/', botanical: 'Cordyline fruticosa'},
  syngonium: {description: 'Syngonium is a tropical foliage plant with arrow shaped leaves. As it grows, its stems can trail or climb with support.', light: 'Bright, indirect light', water: 'Keep the mix lightly moist with good drainage. Avoid soggy soil.', source: 'https://plants.ces.ncsu.edu/plants/syngonium-podophyllum/', botanical: 'Syngonium podophyllum'},
  marginata: {description: 'Dracaena marginata is a slow growing foliage plant with slender stems and long, narrow leaves. Leaf colours vary by variety.', light: 'Bright, indirect light', water: 'Use a well drained mix and let it dry between waterings without letting it dry severely.', source: 'https://plants.ces.ncsu.edu/plants/dracaena-reflexa-var-angustifolia/', botanical: 'Dracaena marginata'},
  bamboo: {description: 'Lucky bamboo is a tropical foliage plant often trained into decorative shapes. Its upright stems make it a distinctive choice for an indoor space.', light: 'Bright, indirect light', water: 'Keep the growing medium lightly moist and avoid waterlogged roots.', source: 'https://plants.ces.ncsu.edu/plants/dracaena-sanderiana/', botanical: 'Dracaena, species to confirm'},
  anthurium: {description: 'Anthuriums are tropical foliage plants valued for their glossy leaves and colourful, long lasting spathes.', light: 'Bright, indirect light', water: 'Water when the top layer of potting mix feels dry. Allow excess water to drain.', source: 'https://plants.ces.ncsu.edu/plants/anthurium-andraeanum/', botanical: 'Anthurium'},
  peace: {description: 'Peace lilies are tropical foliage plants recognised for their deep green leaves and white, sail like spathes.', light: 'Indirect light or partial shade', water: 'Keep the mix lightly moist, allowing it to dry between waterings. Avoid soggy soil.', source: 'https://plants.ces.ncsu.edu/plants/spathiphyllum/', botanical: 'Spathiphyllum'},
  money: {description: 'The money tree is a tropical tree often grown indoors with a braided trunk and glossy, divided leaves.', light: 'Bright, indirect light', water: 'Use a well drained mix and avoid leaving the pot in standing water.', source: 'https://plants.ces.ncsu.edu/plants/pachira-aquatica/', botanical: 'Pachira aquatica'},
  aglaonema: {description: 'Aglaonema is a tropical foliage plant appreciated for its colourful patterned leaves and compact growth.', light: 'Good indirect light', water: 'Allow the growing medium to dry between waterings and avoid overwatering.', source: 'https://plants.ces.ncsu.edu/plants/aglaonema/', botanical: 'Aglaonema'},
  calathea: {description: 'Calathea ornata, also known as pinstripe plant, is a tropical foliage plant with fine pale stripes across dark green leaves.', light: 'Bright, indirect light', water: 'Keep the mix evenly moist but well drained. The plant appreciates humidity.', source: 'https://plants.ces.ncsu.edu/plants/goeppertia-ornata/', botanical: 'Goeppertia ornata'},
};
const extraGuides: Record<string, PlantGuide> = {
  buxus: { description: 'Buxus is an evergreen shrub often clipped into formal shapes and topiary.', light: 'Partial shade or sun', water: 'Use well drained soil and water during long dry periods, particularly while establishing.', source: 'https://plants.ces.ncsu.edu/plants/buxus/', botanical: 'Buxus' },
  citrus: { description: 'Citrus is a group of evergreen fruit trees grown for fragrant flowers and fruit.', light: 'Full sun', water: 'Use a fertile, moist and well drained growing medium.', source: 'https://plants.ces.ncsu.edu/plants/citrus/', botanical: 'Citrus' },
  pineapple: { description: 'Pineapple is a tropical perennial with a rosette of long leaves and fruit that develops from its central flowering stem.', light: 'Bright, indirect light', water: 'Keep the mix moist and well drained, avoiding prolonged wet conditions.', source: 'https://plants.ces.ncsu.edu/plants/ananas-comosus/', botanical: 'Ananas comosus' },
  loquat: { description: 'Loquat is an evergreen fruit tree with large, textured leaves and clusters of fruit in suitable conditions.', light: 'Full sun or partial shade', water: 'Grow in moist, well drained soil.', source: 'https://plants.ces.ncsu.edu/plants/eriobotrya-japonica/', botanical: 'Eriobotrya japonica' },
  fig: { description: 'Fig is a fruiting tree grown for its distinctive lobed foliage and edible fruit.', light: 'Full sun', water: 'Grow in well drained soil and water during dry periods.', source: 'https://plants.ces.ncsu.edu/plants/ficus-carica/', botanical: 'Ficus carica' },
  peach: { description: 'Peach is a deciduous fruit tree in the rose family, available in many cultivars.', light: 'Full sun', water: 'Provide well drained soil and water during dry periods.', source: 'https://plants.ces.ncsu.edu/plants/prunus-persica/', botanical: 'Prunus persica' },
  mango: { description: 'Mango is a tropical evergreen fruit tree with glossy foliage and many cultivated varieties.', light: 'Full sun', water: 'Provide ample moisture and fertile, well drained soil.', source: 'https://edis.ifas.ufl.edu/publication/ST404', botanical: 'Mangifera indica' },
  jackfruit: { description: 'Jackfruit is a tropical fruit tree with glossy leaves and large fruit that can grow along its trunk.', light: 'Sunny location', water: 'Plant in flood free, well drained soil.', source: 'https://edis.ifas.ufl.edu/publication/MG373', botanical: 'Artocarpus heterophyllus' },
  persimmon: { description: 'Japanese persimmon is a deciduous fruit tree valued for its colourful fruit and autumn foliage.', light: 'Full sun', water: 'Grow in moist but well drained soil.', source: 'https://plants.ces.ncsu.edu/plants/diospyros-kaki/', botanical: 'Diospyros kaki' },
  avocado: { description: 'Avocado is an evergreen fruit tree with glossy foliage, grown in warm climates.', light: 'Full sun', water: 'Provide well drained soil and avoid standing water around roots.', source: 'https://plants.ces.ncsu.edu/plants/persea-americana/', botanical: 'Persea americana' },
};
export function guideFor(slug: string): PlantGuide | undefined {
  if (['topiary-surahi-4ft', 'topiary-cone', 'topiary-spiral'].includes(slug)) return extraGuides.buxus;
  if (['fruit-kinnow-mandarin', 'fruit-grafted-citrus', 'fruit-china-lemon', 'fruit-persian-lemon'].includes(slug)) return extraGuides.citrus;
  if (slug === 'fruit-pineapple') return extraGuides.pineapple;
  if (slug === 'fruit-loquat') return extraGuides.loquat;
  if (slug === 'fruit-fig') return extraGuides.fig;
  if (['fruit-florida-king-peach', 'fruit-early-grand-peach'].includes(slug)) return extraGuides.peach;
  if (slug === 'fruit-avocado') return extraGuides.avocado;
  if (slug === 'fruit-sensation-jumbo-mango') return extraGuides.mango;
  if (slug === 'fruit-jackfruit') return extraGuides.jackfruit;
  if (slug === 'fruit-persimmon') return extraGuides.persimmon;
  if (!slug.startsWith('indoor-nursery-')) return undefined;
  const key = slug.slice('indoor-nursery-'.length);
  if (key === 'bird-of-paradise') return guides.bird;
  if (key === 'variegated-foliage') return guides.ginger;
  if (key === 'fiddle-2') return guides.figleaf;
  if (key === 'lady-palm' || key === 'china-palm') return guides.palm;
  if (key === 'money-plant') return guides.pothos;
  if (key === 'snake-tall') return guides.snake;
  if (key === 'dragon-dracaena') return {...guides.marginata, description: 'This nursery plant is labelled Dragon Dracaena and has long, narrow foliage. Its exact species should be confirmed.', botanical: 'Dracaena, species to confirm'};
  if (key.startsWith('aglaonema-')) return guides.aglaonema;
  if (key === 'snake-dwarf') return guides.snake;
  if (key === 'araucaria') return guides.araucaria;
  if (key === 'corn-plant') return guides.corn;
  if (['chocolate-queen', 'hawaiian-ti'].includes(key)) return guides.cordyline;
  if (key === 'syngonium') return guides.syngonium;
  if (key.startsWith('dracaena-')) return guides.marginata;
  if (['tower', 'variegated', 'cage', 'surahi'].includes(key)) return guides.bamboo;
  if (key.includes('anthurium')) return guides.anthurium;
  if (key === 'peace-lily') return guides.peace;
  if (key === 'money-tree') return guides.money;
  if (key === 'aglaonema') return guides.aglaonema;
  if (key === 'calathea') return guides.calathea;
}
