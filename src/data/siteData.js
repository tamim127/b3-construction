import logoImage from '../assets/aistudio/image_df17ccc6.png';
import heroB3BuildingImg from '../assets/images/hero_b3_building.jpg';
import aboutSteelImg from '../assets/images/about_steel_craftsmanship_1795554480780.jpg';
import serviceRanchImg from '../assets/images/service_ranch_livestock_1795554480780.jpg';
import serviceCarportImg from '../assets/images/service_carport_awning_1795554481829.jpg';
import serviceCustomImg from '../assets/images/service_custom_building_1795554482047.jpg';
import serviceWarehouseImg from '../assets/images/service_metal_warehouse_1795554482587.jpg';
import serviceGatesImg from '../assets/images/service_gates_entrances_1795554482841.jpg';
import serviceLandImg from '../assets/images/service_land_services_1795554483425.jpg';
import heroMetalBuildingImg from '../assets/images/hero_metal_building_1795554480501.jpg';
import projectHangarImg from '../assets/images/project_commercial_hangar_1795554483296.jpg';
import projectArenaImg from '../assets/images/project_equestrian_arena_1795554484235.jpg';
import avatarDemo1Img from '../assets/images/avatar_demo_1_1795554484708.jpg';
import avatarDemo4Img from '../assets/images/avatar_demo_4_1795554486302.jpg';

export const LOGO_IMAGE = logoImage;
export const HERO_IMAGE = heroB3BuildingImg;
export const ABOUT_IMAGE = aboutSteelImg;

export const NAV_ITEMS = [
  { id: 'home', label: 'HOME', href: '/#/' },
  { id: 'about', label: 'ABOUT US', href: '/#/about' },
  { id: 'services', label: 'OUR SERVICES', href: '/#/services' },
  { id: 'projects', label: 'OUR PROJECTS', href: '/#/projects' },
  { id: 'contact', label: 'CONTACT US', href: '/#/contact' },
];

export const SERVICES = [
  {
    id: 'ranch-livestock',
    title: 'RANCH & LIVESTOCK FACILITIES',
    shortLabel: 'Ranch & Livestock Facilities',
    description:
      'Open-span cattle barns, tubular steel working pens, covered chutes, and durable agricultural enclosures built for daily ranch operations.',
    image: serviceRanchImg,
    alt: 'Steel ranch livestock barn with galvanized tubular corrals and cattle working facility',
  },
  {
    id: 'carports-awnings',
    title: 'CARPORTS & AWNINGS',
    shortLabel: 'Carports & Awnings',
    description:
      'Heavy-gauge structural steel carports, RV covers, and commercial architectural awnings engineered for clean lines and weather protection.',
    image: serviceCarportImg,
    alt: 'Modern matte black structural steel carport and commercial building awning over concrete',
  },
  {
    id: 'custom-buildings',
    title: 'CUSTOM BUILDINGS',
    shortLabel: 'Custom Buildings',
    description:
      'Tailored hybrid steel and architectural builds combining residential comfort, storefront utility, and custom interior layouts.',
    image: serviceCustomImg,
    alt: 'Custom contemporary dark metal and cedar architectural building with glass overhead doors',
  },
  {
    id: 'metal-buildings',
    title: 'METAL BUILDINGS',
    shortLabel: 'Metal Buildings',
    description:
      'Clear-span commercial warehouses, workshops, equipment storage bays, and red-iron steel structures built to your exact footprint.',
    image: serviceWarehouseImg,
    alt: 'Large commercial steel warehouse and industrial metal workshop building with loading yard',
  },
  {
    id: 'gates-entrances',
    title: 'GATES & ENTRANCES',
    shortLabel: 'Gates & Entrances',
    description:
      'Custom-fabricated steel ranch gates, masonry columns, access drives, and automated entryways crafted for strength and curb presence.',
    image: serviceGatesImg,
    alt: 'Custom black wrought-steel ranch entrance gate framed by stacked stone pillars',
  },
  {
    id: 'land-services',
    title: 'LAND SERVICES',
    shortLabel: 'Land Services',
    description:
      'Brush clearing, site grading, drainage shaping, and engineered building pad preparation that give every structure a solid foundation.',
    image: serviceLandImg,
    alt: 'Compact track loader and excavator preparing a graded construction pad on rural land',
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    id: 'craftsmanship',
    title: 'QUALITY CRAFTSMANSHIP',
    description:
      'Heavy-gauge structural steel, clean welds, and plumb framing executed with pride across every beam and fastener.',
    iconName: 'hammer',
  },
  {
    id: 'reliable-service',
    title: 'RELIABLE SERVICE',
    description:
      'Clear schedules, consistent site communication, and dependable follow-through from initial site walk to handover.',
    iconName: 'shield',
  },
  {
    id: 'custom-solutions',
    title: 'CUSTOM-BUILT SOLUTIONS',
    description:
      'Every building footprint, bay door height, roof pitch, and entrance design is configured around how you actually use the space.',
    iconName: 'compass',
  },
  {
    id: 'attention-detail',
    title: 'ATTENTION TO DETAIL',
    description:
      'Precision trim flashing, crisp concrete slab slopes, and weather-tight panel seams that protect your investment.',
    iconName: 'ruler',
  },
  {
    id: 'professional-approach',
    title: 'PROFESSIONAL APPROACH',
    description:
      'Organized jobsites, transparent project scopes, and disciplined construction management at every stage.',
    iconName: 'hardhat',
  },
  {
    id: 'customer-commitment',
    title: 'CUSTOMER COMMITMENT',
    description:
      'Direct collaboration with our build team so your questions are answered and your priorities stay front and center.',
    iconName: 'handshake',
  },
];

export const PROJECTS = [
  {
    id: 'proj-ironwood-shop',
    row: 1,
    title: 'MULTI-BAY COMMERCIAL SHOP',
    category: 'Metal Buildings',
    location: 'Sample Region · Placeholder Location',
    dimensions: '60 ft × 120 ft × 18 ft Clear Height',
    framing: 'Clear-Span Red-Iron Structural Steel',
    finish: 'Charcoal Standing Seam & Glass Overhead Bays',
    description:
      'Sample showcase project demonstrating a multi-bay commercial metal workshop featuring high-clearance insulated overhead doors, concrete apron, and architectural dusk lighting.',
    image: heroMetalBuildingImg,
    alt: 'Sample multi-bay dark steel commercial workshop building at twilight',
  },
  {
    id: 'proj-cattle-working-barn',
    row: 1,
    title: 'COVERED LIVESTOCK & PEN FACILITY',
    category: 'Ranch & Livestock Facilities',
    location: 'Sample Ranch Acreage · Placeholder Location',
    dimensions: '50 ft × 100 ft Open-Bay Structure',
    framing: 'Galvanized Steel Columns & Heavy Pipe Corrals',
    finish: 'R-Panel Galvalume Roof & Tubular Steel Pens',
    description:
      'Sample agricultural facility concept combining shaded livestock handling alleys, custom pipe gates, and wide vehicular access lanes.',
    image: serviceRanchImg,
    alt: 'Sample steel cattle barn and tubular metal livestock working pens',
  },
  {
    id: 'proj-cantilever-carport',
    row: 1,
    title: 'COMMERCIAL CANTILEVER CARPORT',
    category: 'Carports & Awnings',
    location: 'Sample Commercial Lot · Placeholder Location',
    dimensions: '32 ft × 48 ft Dual-Bay Canopy',
    framing: 'Wide-Flange Matte Black Steel Columns',
    finish: '24-Gauge Ribbed Metal Roof Decking',
    description:
      'Sample covered parking and walkway awning structure engineered with clean architectural sightlines and integrated gutter drainage.',
    image: serviceCarportImg,
    alt: 'Sample matte black steel commercial carport and walkway awning',
  },
  {
    id: 'proj-aviation-hangar',
    row: 1,
    title: 'WIDE-SPAN EQUIPMENT HANGAR',
    category: 'Metal Buildings',
    location: 'Sample Airfield Pad · Placeholder Location',
    dimensions: '80 ft × 100 ft × 22 ft Clear Span',
    framing: 'Heavy Steel Portal Frame & Bifold Door Header',
    finish: 'Slate Gray Insulated Architectural Panels',
    description:
      'Sample clear-span hangar layout engineered to house heavy equipment and wide-wing storage without interior support columns.',
    image: projectHangarImg,
    alt: 'Sample wide-span slate gray metal hangar building with hydraulic bifold door',
  },
  {
    id: 'proj-custom-barndo-studio',
    row: 2,
    title: 'HYBRID METAL & TIMBER STUDIO',
    category: 'Custom Buildings',
    location: 'Sample Mixed-Use Site · Placeholder Location',
    dimensions: '40 ft × 60 ft Two-Level Footprint',
    framing: 'Structural Steel Frame with Cedar Soffits',
    finish: 'Matte Black Standing Seam & Glass Bay Doors',
    description:
      'Sample custom build pairing ground-floor workshop bays with upper-level office and living space in dark metal cladding.',
    image: serviceCustomImg,
    alt: 'Sample two-story custom black metal and timber workshop building',
  },
  {
    id: 'proj-equestrian-arena',
    row: 2,
    title: 'COVERED EQUESTRIAN RIDING ARENA',
    category: 'Ranch & Livestock Facilities',
    location: 'Sample Equestrian Estate · Placeholder Location',
    dimensions: '90 ft × 160 ft Clear-Span Arena',
    framing: 'Open-Web Steel Trusses & Ventilated Sidewalls',
    finish: 'Earth-Tone Metal Cladding & Timber Kickboards',
    description:
      'Sample riding arena design providing year-round shade, natural cross-ventilation, and column-free arena footing.',
    image: projectArenaImg,
    alt: 'Sample large covered steel equestrian riding arena and barn complex',
  },
  {
    id: 'proj-distribution-warehouse',
    row: 2,
    title: 'FLEET & LOGISTICS WAREHOUSE',
    category: 'Metal Buildings',
    location: 'Sample Industrial Park · Placeholder Location',
    dimensions: '100 ft × 180 ft × 24 ft Eave Height',
    framing: 'Red-Iron Tapered Beam Commercial Frame',
    finish: 'Graphite & Terracotta Architectural Trim',
    description:
      'Sample commercial distribution building featuring seven drive-in roll-up bays, loading dock apron, and reinforced slab.',
    image: serviceWarehouseImg,
    alt: 'Sample large commercial metal warehouse with seven overhead loading bays',
  },
  {
    id: 'proj-red-iron-interior',
    row: 2,
    title: 'RED-IRON STRUCTURAL ERECTION',
    category: 'Metal Buildings',
    location: 'Sample Industrial Site · Placeholder Location',
    dimensions: '75 ft × 150 ft Structural Shell',
    framing: 'Bolted I-Beam Columns & Bar Joist Roof',
    finish: 'Factory Primer Red-Iron & Troweled Concrete Slab',
    description:
      'Sample interior structural framing showcase highlighting bolted moment connections, roof purlin alignment, and poured floor slab.',
    image: aboutSteelImg,
    alt: 'Sample red-iron structural steel interior framing and concrete floor slab',
  },
  {
    id: 'proj-stone-ranch-gate',
    row: 3,
    title: 'CUSTOM RANCH ENTRANCE GATE',
    category: 'Gates & Entrances',
    location: 'Sample Rural Driveway · Placeholder Location',
    dimensions: '20 ft Dual-Leaf Automated Swing Gate',
    framing: 'Heavy-Wall Tubular & Ornamental Steel',
    finish: 'Powder-Coated Satin Black & Stacked Stone Piers',
    description:
      'Sample property entrance combining hand-built steel gate fabrication, masonry stone pillars, and graded asphalt approach.',
    image: serviceGatesImg,
    alt: 'Sample custom steel ranch entrance gate with stacked stone masonry pillars',
  },
  {
    id: 'proj-engineered-pad-prep',
    row: 3,
    title: 'ENGINEERED BUILDING PAD & GRADING',
    category: 'Land Services',
    location: 'Sample Acreage Parcel · Placeholder Location',
    dimensions: '2.5-Acre Cleared & Compacted Site',
    framing: 'Laser-Graded Select Fill Pad',
    finish: 'Compacted Sub-Base & Perimeter Drainage Swales',
    description:
      'Sample pre-construction land preparation project covering clearing, cut-and-fill balancing, and pad compaction prior to foundation work.',
    image: serviceLandImg,
    alt: 'Sample site clearing and precision engineered dirt pad grading',
  },
  {
    id: 'proj-custom-fleet-bay',
    row: 3,
    title: 'PROTECTED FLEET CANOPY BAY',
    category: 'Carports & Awnings',
    location: 'Sample Commercial Yard · Placeholder Location',
    dimensions: '28 ft × 60 ft Cantilevered Canopy',
    framing: 'Structural Tube Steel Posts & Purlins',
    finish: 'Black Coated Steel Panels & LED Downlights',
    description:
      'Sample commercial vehicle shelter designed to keep service trucks and fleet vehicles out of direct sun and storm exposure.',
    image: serviceCarportImg,
    alt: 'Sample structural steel fleet parking canopy over concrete drive',
  },
  {
    id: 'proj-custom-showroom-shop',
    row: 3,
    title: 'ARCHITECTURAL METAL SHOWROOM',
    category: 'Custom Buildings',
    location: 'Sample Commercial Corridor · Placeholder Location',
    dimensions: '50 ft × 70 ft Custom Hybrid Build',
    framing: 'Steel Column Grid with Full-View Glass Bays',
    finish: 'Standing-Seam Metal & Warm Timber Accents',
    description:
      'Sample custom showroom and workshop pairing clean architectural metal siding with generous natural light.',
    image: serviceCustomImg,
    alt: 'Sample custom architectural metal showroom and workshop building',
  },
];

export const PROJECT_CATEGORIES = [
  'All',
  'Metal Buildings',
  'Custom Buildings',
  'Ranch & Livestock Facilities',
  'Carports & Awnings',
  'Gates & Entrances',
  'Land Services',
];

export const PROCESS_STEPS = [
  {
    number: '01',
    title: 'CONSULTATION',
    description:
      'Understand your site conditions, structural requirements, operational goals, and project vision.',
  },
  {
    number: '02',
    title: 'PLANNING',
    description:
      'Develop the building layout, site preparation approach, material specifications, and construction schedule.',
  },
  {
    number: '03',
    title: 'CONSTRUCTION',
    description:
      'Execute grading, concrete work, steel erection, and custom fabrication with strict attention to craftsmanship.',
  },
  {
    number: '04',
    title: 'COMPLETION',
    description:
      'Conduct a thorough final inspection and walkthrough to deliver a clean, ready-to-use structure.',
  },
];

export const REVIEWS = [
  {
    id: 'rev-1',
    name: 'Travis Callahan',
    role: 'Demo Ranch Owner',
    projectLabel: 'Ranch & Livestock Facility',
    quote:
      'From clearing the pad to setting the final pipe rail on our cattle barn, the crew stayed organized and built a structure ready for heavy daily use.',
    avatar: avatarDemo1Img,
    initials: 'TC',
    rating: 5,
  },
  {
    id: 'rev-2',
    name: 'Elena Brooks',
    role: 'Demo Operations Director',
    projectLabel: 'Custom Commercial Workshop',
    quote:
      'Every bay door, steel column, and concrete grade was delivered cleanly on scope. Communication stayed straightforward from consultation through walkthrough.',
    initials: 'EB',
    rating: 5,
  },
  {
    id: 'rev-3',
    name: 'Marcus Delgado',
    role: 'Demo Facility Manager',
    projectLabel: 'Clear-Span Metal Warehouse',
    quote:
      'The structural framing and trim finish exceeded our expectations. Having site grading and steel erection coordinated under one team saved real time.',
    initials: 'MD',
    rating: 5,
  },
  {
    id: 'rev-4',
    name: 'Hannah Whitaker',
    role: 'Demo Equestrian Property Owner',
    projectLabel: 'Covered Riding Arena',
    quote:
      'Our covered arena handles wind and summer heat effortlessly. The craftsmanship on the steel trusses and sidewall ventilation makes all the difference.',
    avatar: avatarDemo4Img,
    initials: 'HW',
    rating: 5,
  },
  {
    id: 'rev-5',
    name: 'Derrick Holloway',
    role: 'Demo Landowner',
    projectLabel: 'Gates & Land Services',
    quote:
      'They reshaped our entry drainage, poured rock-solid stone pillar footings, and hung a custom steel gate that looks sharp from the highway.',
    initials: 'DH',
    rating: 5,
  },
];
