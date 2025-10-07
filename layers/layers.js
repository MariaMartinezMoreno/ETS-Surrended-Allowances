ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:27700").setExtent([-1043770.214077, -579541.374037, 1947228.245646, 1639456.131893]);
var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            //'type': 'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
    attributions: ' &middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_ETSSurrendedAllowancesByIndustries_1 = new ol.format.GeoJSON();
var features_ETSSurrendedAllowancesByIndustries_1 = format_ETSSurrendedAllowancesByIndustries_1.readFeatures(json_ETSSurrendedAllowancesByIndustries_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:27700'});
var jsonSource_ETSSurrendedAllowancesByIndustries_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ETSSurrendedAllowancesByIndustries_1.addFeatures(features_ETSSurrendedAllowancesByIndustries_1);
var lyr_ETSSurrendedAllowancesByIndustries_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ETSSurrendedAllowancesByIndustries_1, 
                style: style_ETSSurrendedAllowancesByIndustries_1,
                popuplayertitle: "ETS Surrended Allowances By Industries",
                interactive: true,
    title: 'ETS Surrended Allowances By Industries<br />\
    <img src="styles/legend/ETSSurrendedAllowancesByIndustries_1_0.png" /> Advanced Engineering & Manufacturing<br />\
    <img src="styles/legend/ETSSurrendedAllowancesByIndustries_1_1.png" /> Agriculture & Feed<br />\
    <img src="styles/legend/ETSSurrendedAllowancesByIndustries_1_2.png" /> Aluminium Manufacturer<br />\
    <img src="styles/legend/ETSSurrendedAllowancesByIndustries_1_3.png" /> Automotive<br />\
    <img src="styles/legend/ETSSurrendedAllowancesByIndustries_1_4.png" /> Bathroom & Kitchen Products Manufacturer<br />\
    <img src="styles/legend/ETSSurrendedAllowancesByIndustries_1_5.png" /> Chemical Manufacturer<br />\
    <img src="styles/legend/ETSSurrendedAllowancesByIndustries_1_6.png" /> Construction Materials<br />\
    <img src="styles/legend/ETSSurrendedAllowancesByIndustries_1_7.png" /> Engineering & Technical Services<br />\
    <img src="styles/legend/ETSSurrendedAllowancesByIndustries_1_8.png" /> Food Manufacturer<br />\
    <img src="styles/legend/ETSSurrendedAllowancesByIndustries_1_9.png" /> Glass Manufacturer<br />\
    <img src="styles/legend/ETSSurrendedAllowancesByIndustries_1_10.png" /> Household & Personal Care Paper Products Manufacturing<br />\
    <img src="styles/legend/ETSSurrendedAllowancesByIndustries_1_11.png" /> Industrial Gases<br />\
    <img src="styles/legend/ETSSurrendedAllowancesByIndustries_1_12.png" /> Mining<br />\
    <img src="styles/legend/ETSSurrendedAllowancesByIndustries_1_13.png" /> Packaging Manufacturing<br />\
    <img src="styles/legend/ETSSurrendedAllowancesByIndustries_1_14.png" /> Paper Mill<br />\
    <img src="styles/legend/ETSSurrendedAllowancesByIndustries_1_15.png" /> Steel Manufacturer<br />\
    <img src="styles/legend/ETSSurrendedAllowancesByIndustries_1_16.png" /> Textile Manufacturer<br />'
        });

lyr_OSMStandard_0.setVisible(true);lyr_ETSSurrendedAllowancesByIndustries_1.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_ETSSurrendedAllowancesByIndustries_1];
lyr_ETSSurrendedAllowancesByIndustries_1.set('fieldAliases', {'Name': 'Name', 'Allowances': 'Allowances', 'Type': 'Type', 'Subtype': 'Subtype', });
lyr_ETSSurrendedAllowancesByIndustries_1.set('fieldImages', {'Name': 'TextEdit', 'Allowances': 'TextEdit', 'Type': 'TextEdit', 'Subtype': 'TextEdit', });
lyr_ETSSurrendedAllowancesByIndustries_1.set('fieldLabels', {'Name': 'header label - always visible', 'Allowances': 'header label - always visible', 'Type': 'header label - always visible', 'Subtype': 'header label - always visible', });
lyr_ETSSurrendedAllowancesByIndustries_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});