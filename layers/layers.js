var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_srmaptowers_1 = new ol.format.GeoJSON();
var features_srmaptowers_1 = format_srmaptowers_1.readFeatures(json_srmaptowers_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_srmaptowers_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_srmaptowers_1.addFeatures(features_srmaptowers_1);
var lyr_srmaptowers_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_srmaptowers_1, 
                style: style_srmaptowers_1,
                popuplayertitle: 'srm ap towers',
                interactive: true,
                title: 'srm ap towers'
            });
var format_srmaptowers_2 = new ol.format.GeoJSON();
var features_srmaptowers_2 = format_srmaptowers_2.readFeatures(json_srmaptowers_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_srmaptowers_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_srmaptowers_2.addFeatures(features_srmaptowers_2);
var lyr_srmaptowers_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_srmaptowers_2, 
                style: style_srmaptowers_2,
                popuplayertitle: 'srmap-towers',
                interactive: true,
                title: '<img src="styles/legend/srmaptowers_2.png" /> srmap-towers'
            });

lyr_OSMStandard_0.setVisible(true);lyr_srmaptowers_1.setVisible(true);lyr_srmaptowers_2.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_srmaptowers_1,lyr_srmaptowers_2];
lyr_srmaptowers_1.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_srmaptowers_2.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_srmaptowers_1.set('fieldImages', {'id': '', 'Name': '', 'description': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMode': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_srmaptowers_2.set('fieldImages', {'id': '', 'Name': '', 'descriptio': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMo': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', });
lyr_srmaptowers_1.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_srmaptowers_2.set('fieldLabels', {'id': 'no label', 'Name': 'no label', 'descriptio': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMo': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_srmaptowers_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});