import { InventoryItem } from './types';

export const LOCATIONS: string[] = ['Agouza', 'Heliopol', 'WBIS', 'Alex', 'City star'];

export const LOW_STOCK_THRESHOLD = 20;

const ITEM_NAMES: string[] = [
    "Paper Dark Blue (80 gram)/pack",
    "Paper Light Blue (80 gram)/pack",
    "Paper Light Green (80 gram)/pack",
    "Paper Orange (80 gram)/pack",
    "Paper Pink (80 gram)/pack",
    "Paper Red (80 gram)/pack",
    "Paper Yellow (80 gram)/pack",
    "Batteries Energizer",
    "Batteries Energizer/pcs",
    "Acrylic 12ml *12",
    "Binder Clips",
    "Black Pen/pack",
    "Blue Pen/pack",
    "Blue pens/ pack",
    "Eraser/pack (stanger)",
    "Markers Black/pack",
    "Markers Blue/pack",
    "Markers Green/pack",
    "Markers Red/pack",
    "Markers big (pack)",
    "Colored Beads 500 gm",
    "Colored Playdough 12 pcs",
    "Colour Pencil / Staedtler",
    "Construction Paper (beige) 70*100",
    "Construction Paper (Black) 100*70 /pcs",
    "Construction Paper (Brown) 100*70 /pcs",
    "Construction Paper (Dark Blue) 100*70 /pcs",
    "Construction Paper (Dark Green) 100*70 /pcs",
    "Construction Paper (Light Blue) 100*70 /pcs",
    "Construction Paper (Light Green) 100*70 /pcs",
    "Construction Paper (Orange) 100*70 /pcs",
    "Construction Paper (Pink) 100*70 /pcs",
    "Construction Paper (purple) 70*100",
    "Construction Paper (Red) 100*70 /pcs",
    "Construction Paper (White) 100*70 /pcs",
    "Construction Paper (Yellow) 100*70 /pcs",
    "Crayons/pack",
    "Dice",
    "Envelope A3",
    "Envelope A4",
    "Envelope C5",
    "Envelope C6",
    "File rubber (small) /pack",
    "File colour / pack (Jumbo)",
    "File with button",
    "Fly swat/pcs",
    "Glitter gels (the large size)/pcs",
    "Glue Gun - Big one",
    "Glue Gun - Small one",
    "Glue stick/pack (Thick)",
    "Glue stick/pack Pritt",
    "Green Pen/pack",
    "Highlighter (green)",
    "Highlighter (orange)",
    "Highlighter (pink)",
    "Highlighter (yellow)",
    "Lamination Sheet A3 /pack",
    "Lamination Sheet A4 /pack",
    "Magic Tape / pcs",
    "Notebook (A5) - Think ones - Plain (metal)",
    "Paint Bruhes size 3",
    "Paper A3 / per box",
    "Paper A4 / per Multi Office",
    "Paper Clip (33mm)/Box",
    "Pen pencil/pacFaber Castle",
    "Pencil case",
    "Pipe Cleaners-1 piece",
    "Plastic Straws-pck 50 pcs",
    "Plastic wallet (A4)/pack",
    "Red pen/pack",
    "Red pens/pack",
    "Ruler 20 cm / pack",
    "S-U-shape pck of 100",
    "Safty Scissors",
    "Sharpeners /pack",
    "Siwook sticks /pack",
    "Small brushes (pack)",
    "Sofer plates - pack of 10",
    "Squeezy stress balls/pack",
    "Sticker sheet stars shapes/pack",
    "Sticky Notes A5",
    "Tongue Depressors",
    "Transparent pencil case",
    "Water colours",
    "White tape/pcs (4-5 cm)",
    "Coloured pegs - small sized"
];

const generateInitialData = (): InventoryItem[] => {
    return ITEM_NAMES.map((name, index) => {
        const locationsStock = LOCATIONS.reduce((acc, location) => {
            acc[location] = Math.floor(Math.random() * 100); // Initialize with random stock
            return acc;
        }, {} as Record<string, number>);

        return {
            id: `item-${index + 1}`,
            name: name,
            imageUrl: `https://picsum.photos/seed/${name.replace(/\s/g, '')}/40/40`,
            locations: locationsStock,
        };
    });
};

export const INITIAL_INVENTORY_DATA: InventoryItem[] = generateInitialData();