var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_INTRAPREDIALES_1 = new ol.format.GeoJSON();
var features_INTRAPREDIALES_1 = format_INTRAPREDIALES_1.readFeatures(json_INTRAPREDIALES_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_INTRAPREDIALES_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_INTRAPREDIALES_1.addFeatures(features_INTRAPREDIALES_1);
var lyr_INTRAPREDIALES_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_INTRAPREDIALES_1, 
                style: style_INTRAPREDIALES_1,
                popuplayertitle: 'INTRAPREDIALES',
                interactive: true,
                title: '<img src="styles/legend/INTRAPREDIALES_1.png" /> INTRAPREDIALES'
            });
var format_RM_CAPURRO__2 = new ol.format.GeoJSON();
var features_RM_CAPURRO__2 = format_RM_CAPURRO__2.readFeatures(json_RM_CAPURRO__2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RM_CAPURRO__2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RM_CAPURRO__2.addFeatures(features_RM_CAPURRO__2);
var lyr_RM_CAPURRO__2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RM_CAPURRO__2, 
                style: style_RM_CAPURRO__2,
                popuplayertitle: 'RM_CAPURRO_',
                interactive: true,
                title: '<img src="styles/legend/RM_CAPURRO__2.png" /> RM_CAPURRO_'
            });
var format_RM_MR_CAPURRO__3 = new ol.format.GeoJSON();
var features_RM_MR_CAPURRO__3 = format_RM_MR_CAPURRO__3.readFeatures(json_RM_MR_CAPURRO__3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RM_MR_CAPURRO__3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RM_MR_CAPURRO__3.addFeatures(features_RM_MR_CAPURRO__3);
var lyr_RM_MR_CAPURRO__3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RM_MR_CAPURRO__3, 
                style: style_RM_MR_CAPURRO__3,
                popuplayertitle: 'RM_MR_CAPURRO_',
                interactive: true,
                title: '<img src="styles/legend/RM_MR_CAPURRO__3.png" /> RM_MR_CAPURRO_'
            });
var format_RM_COM_CAPURRO_4 = new ol.format.GeoJSON();
var features_RM_COM_CAPURRO_4 = format_RM_COM_CAPURRO_4.readFeatures(json_RM_COM_CAPURRO_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RM_COM_CAPURRO_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RM_COM_CAPURRO_4.addFeatures(features_RM_COM_CAPURRO_4);
var lyr_RM_COM_CAPURRO_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RM_COM_CAPURRO_4, 
                style: style_RM_COM_CAPURRO_4,
                popuplayertitle: 'RM_COM_CAPURRO',
                interactive: true,
                title: '<img src="styles/legend/RM_COM_CAPURRO_4.png" /> RM_COM_CAPURRO'
            });
var format_TODOS_CAPURRO_5 = new ol.format.GeoJSON();
var features_TODOS_CAPURRO_5 = format_TODOS_CAPURRO_5.readFeatures(json_TODOS_CAPURRO_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TODOS_CAPURRO_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TODOS_CAPURRO_5.addFeatures(features_TODOS_CAPURRO_5);
var lyr_TODOS_CAPURRO_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TODOS_CAPURRO_5, 
                style: style_TODOS_CAPURRO_5,
                popuplayertitle: 'TODOS_CAPURRO',
                interactive: true,
                title: '<img src="styles/legend/TODOS_CAPURRO_5.png" /> TODOS_CAPURRO'
            });
var format_RM_CERRO_6 = new ol.format.GeoJSON();
var features_RM_CERRO_6 = format_RM_CERRO_6.readFeatures(json_RM_CERRO_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RM_CERRO_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RM_CERRO_6.addFeatures(features_RM_CERRO_6);
var lyr_RM_CERRO_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RM_CERRO_6, 
                style: style_RM_CERRO_6,
                popuplayertitle: 'RM_CERRO',
                interactive: true,
                title: '<img src="styles/legend/RM_CERRO_6.png" /> RM_CERRO'
            });
var format_RM_COM_CERRO_7 = new ol.format.GeoJSON();
var features_RM_COM_CERRO_7 = format_RM_COM_CERRO_7.readFeatures(json_RM_COM_CERRO_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RM_COM_CERRO_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RM_COM_CERRO_7.addFeatures(features_RM_COM_CERRO_7);
var lyr_RM_COM_CERRO_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RM_COM_CERRO_7, 
                style: style_RM_COM_CERRO_7,
                popuplayertitle: 'RM_COM_CERRO',
                interactive: true,
                title: '<img src="styles/legend/RM_COM_CERRO_7.png" /> RM_COM_CERRO'
            });
var format_RM_PRADONORTE_8 = new ol.format.GeoJSON();
var features_RM_PRADONORTE_8 = format_RM_PRADONORTE_8.readFeatures(json_RM_PRADONORTE_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RM_PRADONORTE_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RM_PRADONORTE_8.addFeatures(features_RM_PRADONORTE_8);
var lyr_RM_PRADONORTE_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RM_PRADONORTE_8, 
                style: style_RM_PRADONORTE_8,
                popuplayertitle: 'RM_PRADONORTE',
                interactive: true,
                title: '<img src="styles/legend/RM_PRADONORTE_8.png" /> RM_PRADONORTE'
            });
var format_RM_COM_PRADONORTE_9 = new ol.format.GeoJSON();
var features_RM_COM_PRADONORTE_9 = format_RM_COM_PRADONORTE_9.readFeatures(json_RM_COM_PRADONORTE_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RM_COM_PRADONORTE_9 = new ol.source.Vector({
    attributions: '&nbsp;&middot; <a href="">Mapa contenedores intraprediales e intradomiciliarios</a>',
});
jsonSource_RM_COM_PRADONORTE_9.addFeatures(features_RM_COM_PRADONORTE_9);
var lyr_RM_COM_PRADONORTE_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RM_COM_PRADONORTE_9, 
                style: style_RM_COM_PRADONORTE_9,
                popuplayertitle: 'RM_COM_PRADONORTE',
                interactive: true,
                title: '<img src="styles/legend/RM_COM_PRADONORTE_9.png" /> RM_COM_PRADONORTE'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_INTRAPREDIALES_1.setVisible(true);lyr_RM_CAPURRO__2.setVisible(true);lyr_RM_MR_CAPURRO__3.setVisible(true);lyr_RM_COM_CAPURRO_4.setVisible(true);lyr_TODOS_CAPURRO_5.setVisible(true);lyr_RM_CERRO_6.setVisible(true);lyr_RM_COM_CERRO_7.setVisible(true);lyr_RM_PRADONORTE_8.setVisible(true);lyr_RM_COM_PRADONORTE_9.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_INTRAPREDIALES_1,lyr_RM_CAPURRO__2,lyr_RM_MR_CAPURRO__3,lyr_RM_COM_CAPURRO_4,lyr_TODOS_CAPURRO_5,lyr_RM_CERRO_6,lyr_RM_COM_CERRO_7,lyr_RM_PRADONORTE_8,lyr_RM_COM_PRADONORTE_9];
lyr_INTRAPREDIALES_1.set('fieldAliases', {'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'descripci_': 'descripci_', 'id_0': 'id_0', 'id': 'id', 'municipio': 'municipio', 'tipo_e': 'tipo_e', 'denom': 'denom', 'calle': 'calle', 'n_puerta': 'n_puerta', 'esquina': 'esquina', 'n_vivienda': 'n_vivienda', 'cont_mez': 'cont_mez', 'frec_mez': 'frec_mez', 'frec_rec': 'frec_rec', 'cod_rec_rm': 'cod_rec_rm', 'cod_rec_mr': 'cod_rec_mr', 'CIR_MR': 'CIR_MR', 'CIR_RM': 'CIR_RM', 'POS_MR': 'POS_MR', 'FANTASIA': 'FANTASIA', 'MR_770': 'MR_770', 'FREC_RM': 'FREC_RM', 'TIPO': 'TIPO', 'cont_rec': 'cont_rec', 'MEZCLADO': 'MEZCLADO', 'RECICLABLE': 'RECICLABLE', 'MR_1100': 'MR_1100', 'MR_240': 'MR_240', 'MR_340': 'MR_340', });
lyr_RM_CAPURRO__2.set('fieldAliases', {'GID': 'GID', 'PADRON': 'PADRON', 'COD_NOMBRE': 'COD_NOMBRE', 'NOM_CALLE': 'NOM_CALLE', 'NUM_PUERTA': 'NUM_PUERTA', 'LETRA': 'LETRA', 'PARIDAD': 'PARIDAD', 'direccion': 'direccion', 'DIRE': 'DIRE', 'DIRECCIO_1': 'DIRECCIO_1', 'Contenedor': 'Contenedor', });
lyr_RM_MR_CAPURRO__3.set('fieldAliases', {'GID': 'GID', 'PADRON': 'PADRON', 'COD_NOMBRE': 'COD_NOMBRE', 'NOM_CALLE': 'NOM_CALLE', 'NUM_PUERTA': 'NUM_PUERTA', 'LETRA': 'LETRA', 'PARIDAD': 'PARIDAD', 'direccion': 'direccion', 'DIRE': 'DIRE', 'DIRECCIO_1': 'DIRECCIO_1', 'Contenedor': 'Contenedor', });
lyr_RM_COM_CAPURRO_4.set('fieldAliases', {'GID': 'GID', 'PADRON': 'PADRON', 'COD_NOMBRE': 'COD_NOMBRE', 'NOM_CALLE': 'NOM_CALLE', 'NUM_PUERTA': 'NUM_PUERTA', 'LETRA': 'LETRA', 'PARIDAD': 'PARIDAD', 'direccion': 'direccion', 'DIRE': 'DIRE', 'DIRECCIO_1': 'DIRECCIO_1', 'Contenedor': 'Contenedor', });
lyr_TODOS_CAPURRO_5.set('fieldAliases', {'GID': 'GID', 'PADRON': 'PADRON', 'COD_NOMBRE': 'COD_NOMBRE', 'NOM_CALLE': 'NOM_CALLE', 'NUM_PUERTA': 'NUM_PUERTA', 'LETRA': 'LETRA', 'PARIDAD': 'PARIDAD', 'direccion': 'direccion', 'DIRE': 'DIRE', 'DIRECCIO_1': 'DIRECCIO_1', 'Contenedor': 'Contenedor', });
lyr_RM_CERRO_6.set('fieldAliases', {'GID': 'GID', 'PADRON': 'PADRON', 'COD_NOMBRE': 'COD_NOMBRE', 'NOM_CALLE': 'NOM_CALLE', 'NUM_PUERTA': 'NUM_PUERTA', 'LETRA': 'LETRA', 'PARIDAD': 'PARIDAD', 'direccion': 'direccion', 'DIRE': 'DIRE', 'Contenedor': 'Contenedor', });
lyr_RM_COM_CERRO_7.set('fieldAliases', {'GID': 'GID', 'PADRON': 'PADRON', 'COD_NOMBRE': 'COD_NOMBRE', 'NOM_CALLE': 'NOM_CALLE', 'NUM_PUERTA': 'NUM_PUERTA', 'LETRA': 'LETRA', 'PARIDAD': 'PARIDAD', 'direccion': 'direccion', 'DIRE': 'DIRE', 'Contenedor': 'Contenedor', });
lyr_RM_PRADONORTE_8.set('fieldAliases', {'GID': 'GID', 'PADRON': 'PADRON', 'COD_NOMBRE': 'COD_NOMBRE', 'NOM_CALLE': 'NOM_CALLE', 'NUM_PUERTA': 'NUM_PUERTA', 'LETRA': 'LETRA', 'PARIDAD': 'PARIDAD', 'direccion': 'direccion', 'DIRE': 'DIRE', 'Contenedor': 'Contenedor', });
lyr_RM_COM_PRADONORTE_9.set('fieldAliases', {'GID': 'GID', 'PADRON': 'PADRON', 'COD_NOMBRE': 'COD_NOMBRE', 'NOM_CALLE': 'NOM_CALLE', 'NUM_PUERTA': 'NUM_PUERTA', 'LETRA': 'LETRA', 'PARIDAD': 'PARIDAD', 'direccion': 'direccion', 'DIRE': 'DIRE', 'Contenedor': 'Contenedor', });
lyr_INTRAPREDIALES_1.set('fieldImages', {'Name': '', 'descriptio': '', 'timestamp': '', 'begin': '', 'end': '', 'altitudeMo': '', 'tessellate': '', 'extrude': '', 'visibility': '', 'drawOrder': '', 'icon': '', 'descripci_': '', 'id_0': '', 'id': '', 'municipio': '', 'tipo_e': '', 'denom': '', 'calle': '', 'n_puerta': '', 'esquina': '', 'n_vivienda': '', 'cont_mez': '', 'frec_mez': '', 'frec_rec': '', 'cod_rec_rm': '', 'cod_rec_mr': '', 'CIR_MR': '', 'CIR_RM': '', 'POS_MR': '', 'FANTASIA': '', 'MR_770': '', 'FREC_RM': '', 'TIPO': '', 'cont_rec': '', 'MEZCLADO': '', 'RECICLABLE': '', 'MR_1100': '', 'MR_240': '', 'MR_340': '', });
lyr_RM_CAPURRO__2.set('fieldImages', {'GID': '', 'PADRON': '', 'COD_NOMBRE': '', 'NOM_CALLE': '', 'NUM_PUERTA': '', 'LETRA': '', 'PARIDAD': '', 'direccion': '', 'DIRE': '', 'DIRECCIO_1': '', 'Contenedor': '', });
lyr_RM_MR_CAPURRO__3.set('fieldImages', {'GID': '', 'PADRON': '', 'COD_NOMBRE': '', 'NOM_CALLE': '', 'NUM_PUERTA': '', 'LETRA': '', 'PARIDAD': '', 'direccion': '', 'DIRE': '', 'DIRECCIO_1': '', 'Contenedor': '', });
lyr_RM_COM_CAPURRO_4.set('fieldImages', {'GID': '', 'PADRON': '', 'COD_NOMBRE': '', 'NOM_CALLE': '', 'NUM_PUERTA': '', 'LETRA': '', 'PARIDAD': '', 'direccion': '', 'DIRE': '', 'DIRECCIO_1': '', 'Contenedor': '', });
lyr_TODOS_CAPURRO_5.set('fieldImages', {'GID': '', 'PADRON': '', 'COD_NOMBRE': '', 'NOM_CALLE': '', 'NUM_PUERTA': '', 'LETRA': '', 'PARIDAD': '', 'direccion': '', 'DIRE': '', 'DIRECCIO_1': '', 'Contenedor': '', });
lyr_RM_CERRO_6.set('fieldImages', {'GID': 'TextEdit', 'PADRON': 'TextEdit', 'COD_NOMBRE': 'TextEdit', 'NOM_CALLE': 'TextEdit', 'NUM_PUERTA': 'Range', 'LETRA': 'TextEdit', 'PARIDAD': 'TextEdit', 'direccion': 'TextEdit', 'DIRE': 'TextEdit', 'Contenedor': 'TextEdit', });
lyr_RM_COM_CERRO_7.set('fieldImages', {'GID': 'TextEdit', 'PADRON': 'TextEdit', 'COD_NOMBRE': 'TextEdit', 'NOM_CALLE': 'TextEdit', 'NUM_PUERTA': 'Range', 'LETRA': 'TextEdit', 'PARIDAD': 'TextEdit', 'direccion': 'TextEdit', 'DIRE': 'TextEdit', 'Contenedor': 'TextEdit', });
lyr_RM_PRADONORTE_8.set('fieldImages', {'GID': 'TextEdit', 'PADRON': 'TextEdit', 'COD_NOMBRE': 'TextEdit', 'NOM_CALLE': 'TextEdit', 'NUM_PUERTA': 'Range', 'LETRA': 'TextEdit', 'PARIDAD': 'TextEdit', 'direccion': 'TextEdit', 'DIRE': 'TextEdit', 'Contenedor': 'TextEdit', });
lyr_RM_COM_PRADONORTE_9.set('fieldImages', {'GID': 'TextEdit', 'PADRON': 'TextEdit', 'COD_NOMBRE': 'TextEdit', 'NOM_CALLE': 'TextEdit', 'NUM_PUERTA': 'Range', 'LETRA': 'TextEdit', 'PARIDAD': 'TextEdit', 'direccion': 'TextEdit', 'DIRE': 'TextEdit', 'Contenedor': 'TextEdit', });
lyr_INTRAPREDIALES_1.set('fieldLabels', {'Name': 'no label', 'descriptio': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMo': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'descripci_': 'no label', 'id_0': 'no label', 'id': 'no label', 'municipio': 'no label', 'tipo_e': 'no label', 'denom': 'no label', 'calle': 'no label', 'n_puerta': 'no label', 'esquina': 'no label', 'n_vivienda': 'no label', 'cont_mez': 'no label', 'frec_mez': 'no label', 'frec_rec': 'no label', 'cod_rec_rm': 'no label', 'cod_rec_mr': 'no label', 'CIR_MR': 'no label', 'CIR_RM': 'no label', 'POS_MR': 'no label', 'FANTASIA': 'no label', 'MR_770': 'no label', 'FREC_RM': 'no label', 'TIPO': 'no label', 'cont_rec': 'no label', 'MEZCLADO': 'no label', 'RECICLABLE': 'no label', 'MR_1100': 'no label', 'MR_240': 'no label', 'MR_340': 'no label', });
lyr_RM_CAPURRO__2.set('fieldLabels', {'GID': 'no label', 'PADRON': 'no label', 'COD_NOMBRE': 'no label', 'NOM_CALLE': 'no label', 'NUM_PUERTA': 'no label', 'LETRA': 'no label', 'PARIDAD': 'no label', 'direccion': 'no label', 'DIRE': 'no label', 'DIRECCIO_1': 'no label', 'Contenedor': 'no label', });
lyr_RM_MR_CAPURRO__3.set('fieldLabels', {'GID': 'no label', 'PADRON': 'no label', 'COD_NOMBRE': 'no label', 'NOM_CALLE': 'no label', 'NUM_PUERTA': 'no label', 'LETRA': 'no label', 'PARIDAD': 'no label', 'direccion': 'no label', 'DIRE': 'no label', 'DIRECCIO_1': 'no label', 'Contenedor': 'no label', });
lyr_RM_COM_CAPURRO_4.set('fieldLabels', {'GID': 'no label', 'PADRON': 'no label', 'COD_NOMBRE': 'no label', 'NOM_CALLE': 'no label', 'NUM_PUERTA': 'no label', 'LETRA': 'no label', 'PARIDAD': 'no label', 'direccion': 'no label', 'DIRE': 'no label', 'DIRECCIO_1': 'no label', 'Contenedor': 'no label', });
lyr_TODOS_CAPURRO_5.set('fieldLabels', {'GID': 'no label', 'PADRON': 'no label', 'COD_NOMBRE': 'no label', 'NOM_CALLE': 'no label', 'NUM_PUERTA': 'no label', 'LETRA': 'no label', 'PARIDAD': 'no label', 'direccion': 'no label', 'DIRE': 'no label', 'DIRECCIO_1': 'no label', 'Contenedor': 'no label', });
lyr_RM_CERRO_6.set('fieldLabels', {'GID': 'no label', 'PADRON': 'no label', 'COD_NOMBRE': 'no label', 'NOM_CALLE': 'no label', 'NUM_PUERTA': 'no label', 'LETRA': 'no label', 'PARIDAD': 'no label', 'direccion': 'no label', 'DIRE': 'no label', 'Contenedor': 'no label', });
lyr_RM_COM_CERRO_7.set('fieldLabels', {'GID': 'no label', 'PADRON': 'no label', 'COD_NOMBRE': 'no label', 'NOM_CALLE': 'no label', 'NUM_PUERTA': 'no label', 'LETRA': 'no label', 'PARIDAD': 'no label', 'direccion': 'no label', 'DIRE': 'no label', 'Contenedor': 'no label', });
lyr_RM_PRADONORTE_8.set('fieldLabels', {'GID': 'no label', 'PADRON': 'no label', 'COD_NOMBRE': 'no label', 'NOM_CALLE': 'no label', 'NUM_PUERTA': 'no label', 'LETRA': 'no label', 'PARIDAD': 'no label', 'direccion': 'no label', 'DIRE': 'no label', 'Contenedor': 'no label', });
lyr_RM_COM_PRADONORTE_9.set('fieldLabels', {'GID': 'no label', 'PADRON': 'no label', 'COD_NOMBRE': 'no label', 'NOM_CALLE': 'no label', 'NUM_PUERTA': 'no label', 'LETRA': 'no label', 'PARIDAD': 'no label', 'direccion': 'no label', 'DIRE': 'no label', 'Contenedor': 'no label', });
lyr_RM_COM_PRADONORTE_9.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});