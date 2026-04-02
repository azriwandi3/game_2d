const fs = require('fs');
const path = require('path');
const { XMLParser } = require('fast-xml-parser');

const levelsDir = path.join(__dirname, '../../platformer-kit-pixel/7 Levels/Tiled');
const outputDir = path.join(__dirname, '../public/assets/maps');

if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
}

const parser = new XMLParser({
    ignoreAttributes: false,
    attributeNamePrefix: "@_"
});

const files = fs.readdirSync(levelsDir).filter(f => f.endsWith('.tmx'));

files.forEach(file => {
    const xmlData = fs.readFileSync(path.join(levelsDir, file), 'utf8');
    const result = parser.parse(xmlData);
    
    // Safety check just in case XML format is unexpected
    if (!result || !result.map) {
        console.error("Invalid map: " + file);
        return;
    }
    
    const map = result.map;
    
    const jsonMap = {
        type: "map",
        version: map['@_version'] || "1.4",
        orientation: map['@_orientation'] || "orthogonal",
        renderorder: map['@_renderorder'] || "right-down",
        width: parseInt(map['@_width']),
        height: parseInt(map['@_height']),
        tilewidth: parseInt(map['@_tilewidth']),
        tileheight: parseInt(map['@_tileheight']),
        infinite: map['@_infinite'] === "1" || map['@_infinite'] === "true",
        nextlayerid: parseInt(map['@_nextlayerid'] || 4),
        nextobjectid: parseInt(map['@_nextobjectid'] || 1),
        tilesets: [],
        layers: []
    };
    
    // Parse tilesets
    const externalTilesets = map.tileset;
    if (externalTilesets) {
        const tsets = Array.isArray(externalTilesets) ? externalTilesets : [externalTilesets];
        tsets.forEach(ts => {
            jsonMap.tilesets.push({
                firstgid: parseInt(ts['@_firstgid']),
                name: ts['@_name'],
                tilewidth: parseInt(ts['@_tilewidth']),
                tileheight: parseInt(ts['@_tileheight']),
                tilecount: parseInt(ts['@_tilecount']),
                columns: parseInt(ts['@_columns']),
                image: ts.image ? ts.image['@_source'] : "",
                imagewidth: ts.image ? parseInt(ts.image['@_width']) : 0,
                imageheight: ts.image ? parseInt(ts.image['@_height']) : 0,
                margin: 0,
                spacing: 0
            });
        });
    }
    
    // Parse layers
    const mapLayers = map.layer;
    if (mapLayers) {
        const lyrs = Array.isArray(mapLayers) ? mapLayers : [mapLayers];
        lyrs.forEach(l => {
            let dataArray = [];
            if (l.data) {
                // If it's CDATA or text node, fast-xml-parser usually puts it in `#text` or just as a string
                let text = "";
                if (typeof l.data === 'string') {
                    text = l.data;
                } else if (l.data['#text']) {
                    text = l.data['#text'];
                }
                
                if (text) {
                     dataArray = text.trim().split(',').map(n => parseInt(n.trim()) || 0);
                }
            }
            
            jsonMap.layers.push({
                data: dataArray,
                height: parseInt(l['@_height']),
                width: parseInt(l['@_width']),
                id: parseInt(l['@_id']),
                name: l['@_name'],
                type: "tilelayer",
                visible: true,
                opacity: 1,
                x: parseInt(l['@_offsetx'] || 0) || 0,
                y: parseInt(l['@_offsety'] || 0) || 0,
                offsetx: parseInt(l['@_offsetx'] || 0) || 0,
                offsety: parseInt(l['@_offsety'] || 0) || 0
            });
        });
    }
    
    const outFile = path.join(outputDir, file.replace('.tmx', '.json'));
    try {
        fs.writeFileSync(outFile, JSON.stringify(jsonMap, null, 2));
        console.log(`Converted ${file} to ${path.basename(outFile)}`);
    } catch(e) {
        console.error(e);
    }
});
