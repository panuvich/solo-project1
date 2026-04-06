var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_1_1 = new ol.format.GeoJSON();
var features_1_1 = format_1_1.readFeatures(json_1_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_1_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_1_1.addFeatures(features_1_1);
var lyr_1_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_1_1, 
                style: style_1_1,
                popuplayertitle: 'แผนที่ที่ไม่มีชื่อ- โรงพยาบาลในเมืองอุดร (1)',
                interactive: true,
                title: '<img src="styles/legend/1_1.png" /> แผนที่ที่ไม่มีชื่อ- โรงพยาบาลในเมืองอุดร (1)'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_1_1.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_1_1];
lyr_1_1.set('fieldAliases', {'ชื่อ': 'ชื่อ', 'คำอธิบาย': 'คำอธิบาย', });
lyr_1_1.set('fieldImages', {'ชื่อ': 'TextEdit', 'คำอธิบาย': 'TextEdit', });
lyr_1_1.set('fieldLabels', {'ชื่อ': 'no label', 'คำอธิบาย': 'no label', });
lyr_1_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});