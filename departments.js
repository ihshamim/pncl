// Units and departments in display order. Each id has a matching HTML page.
const departments = [
  {
    "id": "garments",
    "name": "Garments",
    "summary": "Sustainable knitwear manufacturing.",
    "needs": [
      "Style reference or tech pack",
      "Size breakdown and quantity",
      "Fabric specifications and delivery date"
    ],
    "children": [
      "cutting",
      "sewing",
      "embroidery",
      "iron",
      "packing"
    ],
    "tags": "knitwear apparel clothing",
    "number": "01"
  },
  {
    "id": "cutting",
    "name": "Cutting",
    "photo": "Garments",
    "summary": "Plan pattern layouts, spread fabric and cut panels to the required sizes.",
    "needs": [
      "Graded pattern files",
      "Usable fabric width",
      "Size ratio and quantities"
    ],
    "metric": "Approximately 90,000 cut panels per day",
    "tags": "cad cam pattern",
    "parent": "garments",
    "number": "01"
  },
  {
    "id": "sewing",
    "name": "Sewing",
    "photo": "Garments",
    "summary": "Assemble cut panels and apply the required seams and stitching.",
    "needs": [
      "Construction sheet",
      "Stitch and seam specifications",
      "Measurements and tolerance"
    ],
    "metric": "Daily sewing capacity by style: 60,000 basic, 40,000 casual or 20,000 fashion pieces.",
    "tags": "stitching assembly",
    "parent": "garments",
    "number": "02"
  },
  {
    "id": "embroidery",
    "name": "Embroidery",
    "summary": "Stitch logos, lettering and motifs directly onto garments.",
    "needs": [
      "Logo file and dimensions",
      "Thread colours",
      "Stitch position"
    ],
    "metric": "1 million stitches per day across 39 heads",
    "tags": "emb thread",
    "external": 3,
    "parent": "garments",
    "number": "03"
  },
  {
    "id": "iron",
    "name": "Iron",
    "photo": "Garments",
    "summary": "Press completed garments to prepare them for folding and packing.",
    "needs": [
      "Fabric composition",
      "Pressing instructions",
      "Fold or hanger requirement"
    ],
    "metric": "Up to 100,000 garments per day",
    "tags": "ironing pressing",
    "parent": "garments",
    "number": "04"
  },
  {
    "id": "packing",
    "name": "Packing",
    "photo": "Accessories",
    "summary": "Prepare garments for dispatch according to the buyer’s packing instructions.",
    "needs": [
      "Folding and bag requirements",
      "Label or barcode format",
      "Carton assortment"
    ],
    "tags": "packaging carton",
    "parent": "garments",
    "number": "05"
  },
  {
    "id": "textile",
    "name": "Textile",
    "summary": "Advanced fabric dyeing and processing.",
    "needs": [
      "Fibre blend and knit structure",
      "Weight in GSM and finished width",
      "Shade reference"
    ],
    "metric": "40 tons of knit fabric per day",
    "children": [
      "knitting",
      "dyeing",
      "washing",
      "panel-printing",
      "all-over-printing"
    ],
    "tags": "textiles mill",
    "number": "02"
  },
  {
    "id": "knitting",
    "name": "Knitting",
    "photo": "Textile",
    "summary": "Turn yarn into knit fabric with the required construction and weight.",
    "needs": [
      "Yarn count and composition",
      "Knit structure",
      "Target GSM and width"
    ],
    "tags": "yarn jersey",
    "parent": "textile",
    "number": "01"
  },
  {
    "id": "dyeing",
    "name": "Dyeing",
    "photo": "Textile",
    "summary": "Match knit fabric to the requested colour and shade reference.",
    "needs": [
      "Fibre blend",
      "Shade standard or swatch",
      "Quantity per colour"
    ],
    "metric": "40 tons per day",
    "tags": "dye color colour lab",
    "parent": "textile",
    "number": "02"
  },
  {
    "id": "washing",
    "name": "Washing",
    "photo": "Textile",
    "summary": "Wash garments to achieve the requested appearance and hand feel.",
    "needs": [
      "Fabric composition",
      "Wash reference or sample",
      "Shrinkage tolerance"
    ],
    "metric": "10,000–15,000 pieces per day",
    "tags": "wash",
    "parent": "textile",
    "number": "03"
  },
  {
    "id": "panel-printing",
    "name": "Panel Printing",
    "photo": "Panel Printing",
    "summary": "Print artwork on individual garment panels before assembly.",
    "needs": [
      "Panel dimensions and placement",
      "Artwork and print size",
      "Fabric and colour count"
    ],
    "external": 1,
    "tags": "placement pp cp logo screen",
    "parent": "textile",
    "number": "04"
  },
  {
    "id": "all-over-printing",
    "name": "AOP (All Over Printing)",
    "summary": "Repeat a pattern across the fabric using rotary or flatbed printing.",
    "needs": [
      "Pattern artwork and repeat size",
      "Printable fabric width",
      "Colours and fabric type"
    ],
    "tags": "aop pattern rotary",
    "external": 2,
    "photo": "All Over Printing",
    "parent": "textile",
    "number": "05"
  },
  {
    "id": "accessories",
    "name": "Accessories",
    "summary": "In-house manufacturing of trims, buttons, and sustainable packaging materials.",
    "needs": [
      "Item type and dimensions",
      "Material and colour",
      "Quantity per garment"
    ],
    "tags": "trims buttons labels",
    "number": "03",
    "children": []
  },
  {
    "id": "logistics",
    "name": "Logistics",
    "summary": "Seamless supply chain management and global delivery ensuring on-time shipments.",
    "needs": [
      "Destination and delivery window",
      "Carton count and dimensions",
      "Preferred transport method"
    ],
    "tags": "shipping export freight",
    "number": "04",
    "children": []
  },
  {
    "id": "retail",
    "name": "Retail",
    "summary": "Direct-to-consumer fashion retail operations focusing on local and global markets.",
    "needs": [
      "Target market",
      "Product range",
      "Launch window"
    ],
    "contact": true,
    "number": "05",
    "children": []
  },
  {
    "id": "design-unit",
    "name": "Design Unit",
    "photo": "Innovation",
    "summary": "Develop prints, embroidery and garment styles from concept to production artwork.",
    "needs": [
      "Design reference",
      "Product type and dimensions",
      "Target colours and deadline"
    ],
    "number": "06",
    "children": [
      "panel-printing-design",
      "aop-design",
      "embroidery-design",
      "fashion-design"
    ]
  },
  {
    "id": "panel-printing-design",
    "name": "Panel Printing Design",
    "photo": "Panel Printing",
    "summary": "Prepare placement artwork sized to fit individual garment panels.",
    "needs": [
      "Logo or artwork reference",
      "Panel template and print position",
      "Colour palette"
    ],
    "parent": "design-unit",
    "number": "01"
  },
  {
    "id": "aop-design",
    "name": "AOP Design",
    "photo": "All Over Printing",
    "summary": "Develop seamless repeat patterns and colourways for all-over fabric printing.",
    "needs": [
      "Pattern inspiration",
      "Repeat size and fabric width",
      "Colourway references"
    ],
    "tags": "all over printing pattern",
    "parent": "design-unit",
    "number": "02"
  },
  {
    "id": "embroidery-design",
    "name": "Embroidery Design",
    "photo": "Embroidery",
    "summary": "Plan motif placement, stitch detail and thread colours for embroidery.",
    "needs": [
      "Motif or logo file",
      "Finished dimensions",
      "Thread colours and base fabric"
    ],
    "parent": "design-unit",
    "number": "03"
  },
  {
    "id": "fashion-design",
    "name": "Fashion Design",
    "photo": "Retail",
    "summary": "Translate a collection concept into garment silhouettes, fabrics and details.",
    "needs": [
      "Target customer and season",
      "Mood board or style references",
      "Size range and fabric preferences"
    ],
    "parent": "design-unit",
    "number": "04"
  },
  {
    "id": "spinning",
    "name": "Spinning",
    "photo": "Textile",
    "summary": "Prepare yarn for knitting from selected fibres.",
    "needs": [
      "Fibre blend",
      "Yarn count",
      "Quantity and delivery date"
    ],
    "tags": "yarn fibre",
    "number": "07",
    "children": []
  }
];
