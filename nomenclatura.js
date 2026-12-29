'use strict';
/* Nombres oficiales de cultivos y de plagas, enfermedades y malas hierbas, con su código EPPO.
   Listas del Registro de Productos Fitosanitarios (MAPA), jerarquia.xlsx y plagas.xlsx, bajadas el 29/12/2026:
   https://www.mapa.gob.es/ › Sanidad vegetal › Registro de productos fitosanitarios. Son las que enlaza el Excel del cuaderno de campo.
   El mismo fichero lo usan el panel «Cuadernos de campo» y Gestión fincas: si se cambia, hay que copiarlo a los dos.
   Cada línea: código|nombre oficial|nombre científico («=» si ya va al final del nombre)|EPPO */
(function (raiz) {
const FECHA = '2026-12-29';
const CULTIVOS = `1|Especies vegetales|Plantae|1PLAK
1.1|Leñosas||NNNVP
1.1.1|Forestales y ornamentales leñosas||3FORC, 2ORNW
1.1.1.1|Coníferas|Coniferae/Pinopsida|1PINC
1.1.1.1.1|Pináceas|Pinaceae|1PINF
1.1.1.1.1.1|Pinos|Pinus spp.|1PIUG
1.1.1.1.1.2|Abetos incluido pinsapo|Abies spp.|1ABIG
1.1.1.1.1.3|Píceas|Picea spp.|1PIEG
1.1.1.1.1.4|Cedros|Cedrus spp.|1CEUG
1.1.1.1.1.5|Alerces|Larix spp.|1LAXG
1.1.1.1.1.6|Tsugas|Tsuga pp.|1TSUG
1.1.1.1.1.7|Abeto de Douglas|Pseudotsuga spp.|1PSTG
1.1.1.1.2|Cupresáceas|Cupressaceae|1CUPF
1.1.1.1.2.1|Cipreses|Cupressus spp.|1CVBG
1.1.1.1.2.2|Sabinas y enebros|Juniperus spp.|1IUPG
1.1.1.1.2.3|Tuyas|Thuja spp.|1THUG
1.1.1.1.3|Tejo|Taxus baccata|TAXBA
1.1.1.1.4|Araucarias|Araucaria spp.|1ARUG
1.1.1.1.5|Efedras|Ephedra spp.|1EPEG
1.1.1.2|Frondosas||NNNWL
1.1.1.2.1|Leguminosas|Leguminosae|GLITR, ROBPS, CCSSI, 1ACAG, SOBJA
1.1.1.2.1.1|Acacia de 3 espinas|Gleditsia triacanthos|GLITR
1.1.1.2.1.2|Falsa acacia, robinia|Robinia pseudoacacia|ROBPS
1.1.1.2.1.3|Árbol del amor|Cercis siliquastrum|CCSSI
1.1.1.2.1.4|Mimosa, acacia mimosa|Acacia spp.|1ACAG
1.1.1.2.1.5|Acacia del Japón, sofora|Sophora japonica|SOBJA
1.1.1.2.1.6|Tipuana, palo rosa|Tipuana tipu|TIPTI
1.1.1.2.2|Ulmáceas|Ulmaceae|1ULMF
1.1.1.2.2.1|Almez, latonero|Celtis australis|CETAU
1.1.1.2.2.2|Olmos|Ulmus spp.|1ULMG
1.1.1.2.3|Moráceas|Moraceae|1MORF
1.1.1.2.3.1|Moreras|Morus spp.|1MORG
1.1.1.2.3.2|Ficus ornamentales|Ficus altissima, F.benjamina, F.elastica, F.lyrata, F.macrophylla, F.microcarpa, F.rubiginosa|FIUAL
1.1.1.2.4|Fagáceas|Fagaceae|1FAGF
1.1.1.2.4.1|Haya|Fagus sylvatica|FAUSY
1.1.1.2.4.2|Quercus|Quercus spp.|1QUEG
1.1.1.2.4.2.1|Robles|Quercus robur, Q.pyrenaica, Q.petraea|QUERO
1.1.1.2.4.2.2|Encina|Quercus ilex|QUEIL
1.1.1.2.4.2.3|Alcornoque|Quercus suber|QUESU
1.1.1.2.4.2.4|Quejigo|Quercus faginea, Q.canariensis|QUEFG
1.1.1.2.4.2.5|Coscoja|Quercus coccifera|QUECO
1.1.1.2.5|Betuláceas|Betulaceae|1BETF
1.1.1.2.5.1|Carpe|Carpinus betulus|CIPBE
1.1.1.2.5.2|Ostrya|Ostrya carpinifolia|OSTCA
1.1.1.2.5.3|Abedules|Betula spp.|1BETG
1.1.1.2.5.4|Aliso|Alnus glutinosa|ALUGL
1.1.1.2.6|Salicáceas|Salicaceae|1SALF
1.1.1.2.6.1|Sauces|Salix spp.|1SAXG
1.1.1.2.6.2|Chopos y álamos|Populus spp.|1POPG
1.1.1.2.6.2.1|Chopo, álamo negro|Populus nigra|POPNI
1.1.1.2.6.2.2|Álamo blanco|Populus alba|POPAL
1.1.1.2.6.2.3|Chopo temblón, álamo temblón|Populus tremula|POPTR
1.1.1.2.7|Plátanos de sombra|Platanus spp.|1PLTG
1.1.1.2.8|Fresnos|Fraxinus spp.|FRXG
1.1.1.2.9|Tilos|Tilia spp.|1TILG
1.1.1.2.10|Castaños de Indias|Aesculus spp.|1AECG
1.1.1.2.11|Arces|Acer spp.|1ACRG
1.1.1.2.12|Eucaliptos|Eucalyptus spp.|1EUCG
1.1.1.2.13|Laurel|Laurus nobilis|LURNO
1.1.1.2.14|Ginkgo|Ginkgo biloba|GIKBI
1.1.1.2.15|Braquiquitos, brachichitos|Brachychiton populneus, B.acerifolius|BYHPO
1.1.1.2.16|Grevillea, pino de oro|Grevillea robusta|GRERO
1.1.1.2.17|Bignoniáceas|Bignoniaceae|1BIGF
1.1.1.2.17.1|Catalpa|Catalpa bignonioides|CTLBI
1.1.1.2.17.2|Jacaranda|Jacaranda mimosifolia|IACMI
1.1.1.2.18|Lagunaria, árbol pica-pica|Lagunaria patersonii|LGRPA
1.1.1.2.19|Paulonias|Paulownia spp.|1PAZG
1.1.1.2.20|Bellasombra, ombú|Phytolacca dioica|PHTDI
1.1.1.2.21|Moringa|Moringa oleifera|MOHOL
1.1.1.3|Monocotiledóneas leñosas||PPPMM
1.1.1.3.1|Palmáceas|Palmae|1PALF
1.1.1.4|Arbustos y pequeños árboles ornamentales||NNNZG
1.1.1.4.1|Teáceas|Theaceae|1THEF
1.1.1.4.1.1|Camelio|Camellia japonica|CAHJA
1.1.1.4.2|Rosáceas|Rosaceae|1ROSF
1.1.1.4.2.1|Rosales|Rosa spp.|1ROSG
1.1.1.4.2.2|Membrillero japonés, chaenomeles|Chaenomeles spp.|1CNMG
1.1.1.4.2.3|Espino de fuego|Pyracantha spp.|1PYEG
1.1.1.4.2.4|Cotoneaster|Cotoneaster spp.|1CTTG
1.1.1.4.2.5|Guillomo|Amelanchier spp.|AMEG
1.1.1.4.2.6|Acerolo|Crataegus azarolus|CSCAZ
1.1.1.4.2.7|Majuelo, espino albar|Crataegus monogyna|CSCMO
1.1.1.4.2.8|Sorbos y serbales|Sorbus spp.|1SOUG
1.1.1.4.2.9|Prunus ornamentales|P. serrulata, P.cerasifera, P.triloba, P.mahaleb, P.prostrata, P.padus, P.laurocerasus, P.lusitanica, Prunus spp. (sólo ornamentales)|1PRNG
1.1.1.4.2.10|Manzanos ornamentales|Malus floribunda, Malus x purpurea, M.coronaria, M. spectabilis, M.tschonoskii, Malus sylvestris, Malus spp. (sólo ornamentales)|1MABG
1.1.1.4.2.11|Perales ornamentales|Pyrus cordata, P.bourgaeana, P.calleryana, P.salicifolia. P.regelii, Pyrus spp. (sólo ornamentales)|1PYUG
1.1.1.4.2.12|Nispolero, níspero europeo|Mespilus germanica|MSPGE
1.1.1.4.3|Eleagnáceas|Elaeagnaceae|1ELAF
1.1.1.4.3.1|Espino amarillo, cambrón|Hippophae rhamnoides|HIORH
1.1.1.4.3.2|Árbol del paraiso|Elaeagnus angustifolia|ELGAN
1.1.1.4.4|Oleáceas|Oleaceae|1OLEF
1.1.1.4.4.1|Aligustres|Ligustrum spp.|1LIGG
1.1.1.4.4.2|Lilo|Syringa vulgaris|SIRVU
1.1.1.4.4.3|Labiérnago|Phyllirea angustifolia|PLRAN
1.1.1.4.4.4|Jazmín|Jasminum spp.|1IASG
1.1.1.4.5|Meliáceas|Meliaceae|1MELF
1.1.1.4.5.1|Cinamomo, lila de Persia|Melia azederach|MEIAZ
1.1.1.4.6|Tamaricáceas|Tamaricaceae|1TAMF
1.1.1.4.6.1|Tarays, tarajes|Tamarix spp.|1TAAG
1.1.1.4.7|Ramnáceas|Rhamnaceae|1RHAF
1.1.1.4.7.1|Azufaifo|Ziziphus jujuba, Z.lotus|ZIPJU
1.1.1.4.7.2|Ceanotos, lilos de California|Ceanothus spp.|1CEAG
1.1.1.4.7.3|Rhamnus spp.||1RHAG
1.1.1.4.8|Caprifoliáceas|Caprifoliaceae|1CPFF
1.1.1.4.8.1|Saúcos|Sambucus spp.|1SAMG
1.1.1.4.8.2|Viburnum spp. (incluido el durillo)|Viburnum spp.|1VIBG
1.1.1.4.9|Magnoliáceas|Magnoliaceae|1MAGF
1.1.1.4.9.1|Magnolios|Magnolia spp.|1MAGG
1.1.1.4.10|Araliáceas|Araliaceae|1ARLF
1.1.1.4.10.1|Hiedras|Hedera spp.|1HEEG
1.1.1.4.10.2|Cheflera|Schefflera arboricola|SCHAR
1.1.1.4.11|Mirtáceas|Mirtaceae|1MYTF
1.1.1.4.11.1|Mirto|Myrtus communis|MYVCO
1.1.1.4.11.2|Feijoa|Acca sellowiana|FEJSE
1.1.1.4.12|Anacardiáceas|Anacardiaceae|1ANAF
1.1.1.4.12.1|Cornicabra, terebinto|Pistacia terebinthus|PIATE
1.1.1.4.12.2|Lentisco|Pistacia lentiscus|PIALE
1.1.1.4.12.3|Almácigo|Pistacia atlantica|PIAAT
1.1.1.4.12.4|Zumaques (Rhus spp.)|Rhus spp.|1RHUG
1.1.1.4.12.5|Arbol de las pelucas|Cotinus coggygria|COTCO
1.1.1.4.12.6|Falso pimentero|Schinus molle|SCIMO
1.1.1.4.13|Buxáceas|Buxaceae|1BUXF
1.1.1.4.13.1|Bojs|Buxus spp.|1BUXG
1.1.1.4.14|Celastráceas|Celastraceae|1CELF
1.1.1.4.14.1|Evónimos, boneteros|Euonymus spp.|1EUOG
1.1.1.4.15|Aquifoliáceas|Aquifoliaceae|1AQIF
1.1.1.4.15.1|Acebo|Ilex aquifolium|ILEAQ
1.1.1.4.16|Apocináceas|Apocynaceae|1APOF
1.1.1.4.16.1|Adelfa|Nerium oleander|NEROL
1.1.1.4.17|Nictagináceas|Nyctaginaceae|1NYCF
1.1.1.4.17.1|Buganvillas|Bougainvillea spp.|1BOUG
1.1.1.4.18|Hidrangeáceas|Hydrangeaceae|1HYGF
1.1.1.4.18.1|Celinda|Philadelphus coronarius|PHICO
1.1.1.4.18.2|Hortensias|Hydrangea spp.|1HYEG
1.1.1.4.19|Malváceas|Malvaceae|1MAVF
1.1.1.4.19.1|Hibiscos|Hibiscus spp.|1HIBG
1.1.1.4.20|Euforbiáceas|Euphorbiaceae|1EUPF
1.1.1.4.20.1|Poinsetia, flor de Pascua|Euphorbia pulcherrima|EPHPU
1.1.1.4.20.2|Ricino|Ricinus communis|RIICO
1.1.1.4.21|Ericáceas|Ericaceae|1ERIF
1.1.1.4.21.1|Brezos|Erica spp.|1EIAG
1.1.1.4.21.2|Madroño|Arbutus unedo|ARDUN
1.1.1.4.21.3|Azaleas y rododendros|Rhododendron spp.|1RHOG
1.1.1.4.21.4|Gayuba, uva de oso|Arctostaphylos uva-ursi|ARYUU
1.1.1.4.22|Rubiáceas|Rubiaceae|1RUBF
1.1.1.4.22.1|Gardenia|Gardenia jasminoides|GADJA
1.1.1.4.23|Vitáceas ornamentales|Vitaceae (sólo ornamentales)|1VITF
1.1.1.4.23.1|Parthenocissus, parra virgen|Parthenocissus spp.|1PRTG
1.1.1.4.23.2|Cissus|Cissus spp.|1CIBG
1.1.1.4.23.3|Vid ornamental|Vitis coignetiae, Vitis spp. (sólo ornamentales)|VITCO
1.1.1.4.24|Cicas|Cycas spp.|1CCYG
1.1.1.4.25|Cactáceas|Cactaceae|1CACF
1.1.1.4.26|Strelitzias, aves del paraíso|Strelitzia spp.|1STZG
1.1.1.4.27|Agaváceas|Agavaceae|1AGVS
1.1.1.4.27.1|Agaves|Agave spp.|1AGVG
1.1.1.4.27.2|Yucas|Yucca spp.|1UCCG
1.1.1.4.27.3|Cordilines|Cordyline spp.|1CDLG
1.1.1.4.28|Musas ornamentales|Musa spp. (sólo ornamentales)|1MUBG
1.1.1.4.29|Bambúes|Bambusoideae|1BAMS
1.1.1.4.30|Aloes|Aloe spp.|1ALFG
1.1.2|Árboles y arbustos frutales||NNNOG
1.1.2.1|Cítricos|Citrus spp.|1CIDG
1.1.2.1.1|Naranjo|Citrus sinensis, Citrus aurantium|CIDSI
1.1.2.1.2|Mandarino (incluido clementino e híbridos)|Citrus reticulata e híbridos|CIDRE
1.1.2.1.3|Toronja, pomelo|Citrus paradisi|CIDPA
1.1.2.1.4|Limonero|Citrus limon|CIDLI
1.1.2.1.5|Lima|Citrus aurantifolia|CIDAF
1.1.2.2|Olivo|Olea europaea|OLVEU
1.1.2.2.1|Olivo de verdeo|Olea europaea|OLVEU
1.1.2.2.2|Olivo de almazara|Olea europaea|OLVEU
1.1.2.3|Plantaciones tropicales y subtropicales||NNNTO
1.1.2.3.1|Aguacate|Persea americana|PEBAM
1.1.2.3.2|Caqui|Diospyros kaki|DOSKA
1.1.2.3.3|Chirimoyo|Annona cherimola|ANUCH
1.1.2.3.4|Kiwi|Actinidia deliciosa|ATIDE
1.1.2.3.5|Kiwiberry / Kiwiño|Actinidia arguta|ATIAR
1.1.2.3.6|Mango|Mangifera indica|MNGIN
1.1.2.3.7|Palmera datilera|Phoenix datylifera|PHXDA
1.1.2.3.8|Kumquat|Fortunella margarita|FOLMA
1.1.2.3.9|Lichi|Litchi chinensis|LIHCH
1.1.2.3.10|Ojo de dragón, longan|Dimocarpus longan|DMCLO
1.1.2.3.11|Árbol de la pasión|Passiflora edulis|PAQED
1.1.2.3.12|Platanera|Musa x paradisiaca|MUBPK
1.1.2.3.13|Piña Tropical|Ananas comosus|ANHCO
1.1.2.3.14|Guanábano|Annona muricata|ANUMU
1.1.2.3.15|Guayabo|Psidium guajava|PSIGU
1.1.2.3.16|Papaya|Carica papaya|CIAPA
1.1.2.3.17|Granado|Punica granatum|PUNGR
1.1.2.3.18|Chumbera|Opuntia ficus-indica|OPUFI
1.1.2.3.19|Pitayas, fruta del dragón|Hylocereus spp.|1HCRG
1.1.2.3.20|Carambola|Averrhoa carambola|AVRCA
1.1.2.4|Frutales de hueso|Prunus persica, P.armeniaca, P.domestica, P.avium, P.spinosa|PRNPS, PRNAR, PRNDO, PRNAV, PRNSN
1.1.2.4.1|Melocotonero|Prunus persica|PRNPS
1.1.2.4.2|Albaricoquero|Prunus armeniaca|PRNAR
1.1.2.4.3|Ciruelo|Prunus domestica|PRNDO
1.1.2.4.4|Cerezo|Prunus avium|PRNAV
1.1.2.4.5|Endrino|Prunus spinosa|PRNSN
1.1.2.5|Frutales de pepita|Malus domestica., Pyrus communis, Eriobotrya japonica, Cydonia oblonga|MABSD, PYUCO, EIOJA, CYDOB
1.1.2.5.1|Manzano|Malus domestica|MABSD
1.1.2.5.2|Peral|Pyrus communis|PYUCO
1.1.2.5.3|Níspero, níspero del Japón|Eriobotrya japonica|EIOJA
1.1.2.5.4|Membrillero|Cydonia oblonga|CYDOB
1.1.2.6|Frutales de cáscara|Prunus dulcis, Corylus avellana, Juglans regia, J.nigra, Pistacia vera, Castanea sativa, Carya illinoinensis|PRNDU, CYLAV, IUGRE, IUGNI, PIAVE, CSNSA, CYAIL
1.1.2.6.1|Almendro|Prunus dulcis|PRNDU
1.1.2.6.2|Avellano|Corylus avellana|CYLAV
1.1.2.6.3|Nogal|Juglans regia, Juglans nigra|IUGRE
1.1.2.6.4|Pistachero|Pistacia vera|PIAVE
1.1.2.6.5|Castaño|Castanea sativa|CSNSA
1.1.2.6.6|Pacano, nuez de pecán|Carya illinoinensis|CYAIL
1.1.2.6.7|Árbol de la nuez de macadamia|Macadamia integrifolia|MCDIN
1.1.2.7|Vid|Vitis vinifera|VITVI
1.1.2.7.1|Vid de mesa|Vitis vinifera|VITVI
1.1.2.7.2|Vid de vinificación|Vitis vinifera|VITVI
1.1.2.8|Arbustos frutales||NNNOG
1.1.2.8.1|Zarzamora|Rubus ulmifolius|RUBUL
1.1.2.8.2|Frambueso|Rubus idaeus|RUBID
1.1.2.8.3|Arándano, mirtilo|Vaccinium spp.excepto V.macrocarpon|1VACG
1.1.2.8.4|Grosellero|Ribes nigrum, R.rubrum, R.uvacrispa|RIBNI
1.1.2.8.5|Alcaparra|Capparis spinosa|CPPSP
1.1.2.9|Higuera|Ficus carica|FIUCA
1.1.2.10|Algarrobo|Ceratonia siliqua|CEQSI
1.2|Herbáceas extensivas||
1.2.1|Cereales de verano||
1.2.1.1|Maíz|Zea mays|ZEAMX
1.2.1.1.1|Maíz dulce|Zea mays|ZEAMX
1.2.1.1.2|Maíz forrajero|Zea mays|ZEAMX
1.2.1.1.3|Maíz de grano|Zea mays|ZEAMX
1.2.1.2|Sorgo|Sorghum bicolor|SORVU
1.2.1.3|Mijo|Panicum miliaceum|PANMI
1.2.1.4|Panizo, moha|Setaria italica|SETIT
1.2.1.5|Alpiste|Phalaris canariensis|PHACA
1.2.1.6|Teff|Eragrostis tef|ERATF
1.2.2|Cereales de invierno / primavera||NNNGS
1.2.2.1|Trigo|Triticum aestivum, Triticum durum|TRZAX
1.2.2.2|Cebada|Hordeum vulgare|HORVX
1.2.2.3|Avena|Avena sativa|AVESA
1.2.2.4|Centeno|Secale cereale|SECCE
1.2.2.5|Triticale|x Triticosecale rimpaui|TTLRI
1.2.2.6|Tritordeum|x Tritordeum sp.|TTOSS
1.2.3|Arroz|Oryza sativa|ORYSA
1.2.4|Alforfón|Fagopyrum esculentum|FAGES
1.2.5|Quinoa|Chenopodium quinoa|CHEQU
1.2.6|Chía|Salvia hispanica|SALHI
1.2.7|Leguminosas de grano|Leguminosae|1LEGF
1.2.7.1|Altramuz|Lupinus albus|LUPAL
1.2.7.2|Garbanzo|Cicer arietinum|CIEAR
1.2.7.3|Haba para grano|Vicia faba|VICFX
1.2.7.4|Judía para grano|Phaseolus vulgaris|PHSVX
1.2.7.5|Lenteja|Lens culinaris|LENCU
1.2.7.6|Guisante para grano|Pisum sativum|PIBSX
1.2.8|Leguminosas forrajeras||1LEGF
1.2.8.1|Alfalfa|Medicago sativa|MEDSA
1.2.8.2|Trébol|Trifolium spp.|1TRFG
1.2.8.3|Veza|Vicia sativa|VICSA
1.2.8.4|Altramuz forrajero|Lupinus albus|LUPAL
1.2.8.5|Judía forrajera|Phaseolus vulgaris|PHSVX
1.2.8.6|Haba forrajera|Vicia faba var.minor|VICFM
1.2.8.7|Guisante proteaginoso /forrajero|Pisum sativum|PIBSX
1.2.8.8|Esparceta|Onobrychis spp.|1ONBG
1.2.8.9|Algarroba, alverja|Vicia monantha|VICMO
1.2.8.10|Yeros|Vicia ervilia|VICER
1.2.8.11|Zulla|Hedysarum coronarium|HESCO
1.2.8.12|Lotos, cuernecillos|Lotus spp.|1LOTG
1.2.8.13|Judía de Egipto o lablab|Lablab purpureus|DOLLA
1.2.8.14|Almorta|Lathyrus sativus|LTHSA
1.2.9|Industriales||
1.2.9.1|Oleaginosas||NNNQQ
1.2.9.1.1|Cártamo|Carthamus tinctorius|CAUTI
1.2.9.1.2|Girasol|Helianthus annuus|HELAN
1.2.9.1.3|Soja|Glycine max|GLXMA
1.2.9.1.4|Colza|Brassica napus subsp.napus|BRSNN
1.2.9.1.5|Cacahuete|Arachis hypogaea|ARHHY
1.2.9.1.6|Mostaza, mostaza blanca|Sinapis alba|SINAL
1.2.9.1.7|Camelina|Camelina sativa|CMASA
1.2.9.1.8|Sésamo, ajonjolí|Sesamum indicum|SEGIN
1.2.9.2|Textiles||
1.2.9.2.1|Algodonero|Gossypium spp.|1GOSG
1.2.9.2.2|Lino|Linum usitatissimum|LIUUT
1.2.9.2.3|Cáñamo|Cannabis sativa|CNISA
1.2.9.3|Adormidera|Papaver somniferum|PAPSO
1.2.9.4|Tabaco|Nicotiana tabacum|NIOTA
1.2.9.5|Remolacha azucarera|Beta vulgaris subsp.vulgaris var.altissima|BEAVA
1.2.9.6|Caña de azúcar|Saccharum officinarum|SACOF
1.2.9.7|Raíces de achicoria (industrial)|Cichorium intybus var.sativum|CICIS
1.2.9.8|Estevia|Stevia rebaudiana|SVARE
1.2.9.9|Lavandas|Lavandula spp.|1LAVG
1.2.10|Patata|Solanum tuberosum|SOLTU
1.2.10.1|Patata de consumo|Solanum tuberosum|SOLTU
1.2.10.2|Patata de siembra|Solanum tuberosum|SOLTU
1.3|Herbáceas intensivas||
1.3.1|Hortícolas||NNNGB
1.3.1.1|Raíces y tubérculos (excepto remolacha azucarera y patata)||NNNHP, NNNZK
1.3.1.1.1|Remolacha forrajera|Beta vulgaris subsp. vulgaris var crassa|BEAVC
1.3.1.1.2|Remolacha de mesa|Beta vulgaris subsp. vulgaris var conditiva|BEAVD
1.3.1.1.3|Zanahoria|Daucus carota subsp.sativus|DAUCS
1.3.1.1.4|Apionabo|Apium graveolens var.rapaceum|APUGR
1.3.1.1.5|Rábano rusticano|Armoracia rusticana|ARWLA
1.3.1.1.6|Chirivía|Pastinaca sativa|PAVSA
1.3.1.1.7|Rábano|Raphanus sativus|RAPSR
1.3.1.1.8|Salsifí|Tragopogon porrifolius|TROPS
1.3.1.1.9|Colinabo|Brassica napus subsp. napobrassica|BRSNA
1.3.1.1.10|Nabo|Brassica rapa subsp.rapa|BRSRR
1.3.1.1.11|Escorzonera|Scorzonera hispanica|SCVHI
1.3.1.1.12|Pataca, aguaturma, tupinambo|Helianthus tuberosus|HELTU
1.3.1.1.13|Raíz de perejil|Petroselinum crispum convar.radicosum|PARCR
1.3.1.1.14|Batata, boniato|Ipomoea batatas|IPOBA
1.3.1.1.15|Ñame|Dioscorea spp.|1DIUG
1.3.1.1.16|Chufa|Cyperus esculentus|CYPES
1.3.1.1.17|Alcachofa china, crosne|Stachys affinis|STASB
1.3.1.1.18|Galanga menor|Alpinia officinarum|AIIOF
1.3.1.2|Bulbos hortícolas||1ALLG
1.3.1.2.1|Ajo|Allium sativum|ALLSA
1.3.1.2.2|Cebolla|Allium cepa|ALLCE
1.3.1.2.3|Chalote|Allium ascalonicum|ALLAS
1.3.1.2.4|Cebolleta|Allium fistulosum|ALLFI
1.3.1.2.5|Ajete, ajo tierno|Allium sativum (cultivo para consumo antes de la madurez)|ALLSA
1.3.1.3|Solanáceas (excepto patata)|Solanaceae (excepto Solanum tuberosum)|1SOLF
1.3.1.3.1|Tomate|Solanum lycopersicum (= Lycopersicon esculentum)|LYPES
1.3.1.3.2|Pimiento|Capsicum annuum|CPSAN
1.3.1.3.3|Berenjena|Solanum melongena|SOLME
1.3.1.3.4|Okra, quimbombo|Abelmoschus esculentus|ABMES
1.3.1.3.5|Bayas de goji|Lycium barbarum, L.chinense|LYUHA
1.3.1.3.6|Alquequenjes|Physalis spp.|1PHYG
1.3.1.4|Cucurbitáceas|Cucurbitaceae|1CUCF
1.3.1.4.1|Cucurbitáceas de piel comestible||1CUCF
1.3.1.4.1.1|Pepino|Cucumis sativus|CUMSA
1.3.1.4.1.2|Pepinillo|Cucumis sativus|CUMSA
1.3.1.4.1.3|Calabacín|Cucurbita pepo|CUUPE
1.3.1.4.1.4|Chayote|Sechium edule|SEHED
1.3.1.4.1.5|Luffa, esponja vegetal|Luffa acutangula, L.cylindrica|LUFAE
1.3.1.4.1.6|Calabaza del peregrino|Lagenaria siceraria|LGNSI
1.3.1.4.1.7|Pepino culebra, calabaza serpiente|Trichosanthes cucumerina var.anguina|TTHCA
1.3.1.4.1.8|Melón amargo, calabaza africana, sopropo|Momordica charantia|MOMCH
1.3.1.4.2|Cucurbitáceas de piel no comestible||1CUCF
1.3.1.4.2.1|Melón|Cucumis melo|CUMME
1.3.1.4.2.2|Calabaza|Cucurbita maxima|CUUMA
1.3.1.4.2.3|Sandía|Citrullus vulgaris|CITLA
1.3.1.4.2.4|Kiwano|Cucumis metuliferus|CUMMT
1.3.1.4.2.5|Calabaza china|Benincasa hispida|BNCHI
1.3.1.5|Hortalizas del género Brassica|Brassica spp.|1BRSG
1.3.1.5.1|Inflorescencias del género Brassica||1BRSG
1.3.1.5.1.1|Brécol|Brassica oleracea var.italica|BRSOK
1.3.1.5.1.2|Coliflor|Brassica oleracea var.botrytis|BRSOB
1.3.1.5.2|Cogollos del género Brassica||1BRSG
1.3.1.5.2.1|Col de Bruselas|Brassica oleracea var.gemmifera|BRSOF
1.3.1.5.2.2|Repollo|Brassica oleracea var.capitata|BRSOL
1.3.1.5.3|Hojas del género Brassica||1BRSG
1.3.1.5.3.1|Col de China|Brassica rapa subsp.pekinensis|BRSRP
1.3.1.5.3.2|Berza , col|Brassica oleracea var.sabellica/var.viridis|BRSOC
1.3.1.5.4|Colirrábano|Brassica oleracea var.gongylodes|BRSOG
1.3.1.6|Hortalizas de hoja||3LEAC
1.3.1.6.1|Lechuga y similares||3LETC
1.3.1.6.1.1|Berro, mastuerzo|Lepidium sativum|LEPSA
1.3.1.6.1.2|Canónigo|Valerianella locusta|VLLLO
1.3.1.6.1.3|Lechuga|Lactuca sativa|LACSA
1.3.1.6.1.4|Escarola|Cichorium endivia var.latifolia|CICEL
1.3.1.6.1.5|Achicoria (hojas)|Cichorium intybus|CICIN
1.3.1.6.1.6|Rúcula|Eruca sativa|ERUVE
1.3.1.6.1.7|Mostaza china|Brassica juncea var.rugosa|BRSJU
1.3.1.6.1.8|Diente de león|Taraxacum officinale|TAROF
1.3.1.6.1.9|Barbarea|Barbarea verna|BARVE
1.3.1.6.1.10|Brotes tiernos, incluidas las especies de Brassica||
1.3.1.6.2|Espinacas y similares||BEAVX, SPQOL, POROL
1.3.1.6.2.1|Acelga|Beta vulgaris subsp.vulgaris var.flavescens, B.vulgaris subsp.vulgaris var.cicla|BEAVF
1.3.1.6.2.2|Espinaca|Spinacia oleracea|SPQOL
1.3.1.6.2.3|Verdolaga|Portulaca oleracea|POROL
1.3.1.6.2.4|Espinaca de Ceylán, espinaca malabar|Basella alba|BADAL
1.3.1.6.2.5|Colleja|Silene vulgaris|SILVU
1.3.1.6.3|Berro de agua|Nasturtium officinale|NAAOF
1.3.1.6.4|Endibia|Cichorium intybus var.foliosum|CICIF
1.3.1.6.5|Kankung, batatillas de agua, boniatos de agua|Ipomoea aquatica|IPOAQ
1.3.1.6.6|Salicornia, espárrago de mar|Salicornia ramossisima|SAARA
1.3.1.7|Hierbas aromáticas y flores comestibles|1.3.1.7. Hierbas aromáticas y flores comestibles|3HSMC
1.3.1.7.1|Perifollo|Anthriscus cerefolium|ANRCE
1.3.1.7.2|Cebollino|Allium schoenoprasum|ALLSC
1.3.1.7.3|Perejil|Petroselinum crispum|PARCR
1.3.1.7.4|Mentas incluida hierbabuena|Mentha spp.|1MENG
1.3.1.7.5|Cilantro|Coriandrum sativum|CORSA
1.3.1.7.6|Salvia|Salvia officinalis|SALOF
1.3.1.7.7|Romero|Rosmarinus officinalis|RMSOF
1.3.1.7.8|Tomillo|Thymus spp.|1THYG
1.3.1.7.9|Estragón|Artemisia dracunculus|ARTDR
1.3.1.7.10|Acedera|Rumex spp.|1RUMG
1.3.1.7.11|Ajedrea|Satureja montana|STIMO
1.3.1.7.12|Angélica|Angelica archangelica|ANKAR
1.3.1.7.13|Eneldo|Anethum graveolens|AFEGR
1.3.1.7.14|Hisopo|Hyssopus officinalis|HYSOF
1.3.1.7.15|Mejorana|Origanum majorana|MAJHO
1.3.1.7.16|Melisa|Melissa officinalis|MLSOF
1.3.1.7.17|Orégano|Origanum vulgare|ORIVU
1.3.1.7.18|Albahaca|Ocimum basilicum|OCIBA
1.3.1.7.19|Ruda|Ruta graveolens|RUAGR
1.3.1.7.20|Levístico|Levisticum officinale|LEWOF
1.3.1.7.21|Hierba limón|Cymbopogon citratus|GYGCI
1.3.1.7.22|Helicrisos, siemprevivas|Helichrysum spp.|1HECG
1.3.1.7.23|Santolinas|Santolina spp.|1SNTG
1.3.1.8|Leguminosas verdes (frescas)|Leguminosae|1LEGF
1.3.1.8.1|Judía verde|Phaseolus vulgaris|PHSVX
1.3.1.8.2|Guisante verde|Pisum sativum|PIBSX
1.3.1.8.3|Haba verde|Vicia faba|VICFX
1.3.1.8.4|Lenteja verde|Lens culinaris|LENCU
1.3.1.8.5|Garbanzo verde|Cicer arietimum|CICAR
1.3.1.9|Tallos jóvenes||
1.3.1.9.1|Espárrago|Asparagus officinalis|ASPOF
1.3.1.9.2|Cardo|Cynara cardunculus grupo Cardos|CYUCA
1.3.1.9.3|Apio|Apium graveolens var.dulce|APUGD
1.3.1.9.4|Hinojo|Foeniculum vulgare|FOEVU
1.3.1.9.5|Alcachofa|Cynara cardunculus grupo Alcachofa|CYUSC
1.3.1.9.6|Puerro|Allium porrum|ALLPO
1.3.1.9.7|Puerro egipcio, kurrat|Allium kurrat|ALLKU
1.3.1.9.8|Ruibarbo|Rheum rhabarbarum|RHERH
1.3.1.9.9|Borraja|Borago officinalis|BOROF
1.3.2|Lúpulo|Humulus lupulus|HUMLU
1.3.3|Fresal|Fragaria x ananassa|FRAAN
1.3.4|Especias e infusiones|Especias|3HSMC
1.3.4.1|Anís, matalauva|Pimpinella anisum|PIMAN
1.3.4.2|Comino|Cuminum cyminum|CVUCY
1.3.4.3|Alcaravea|Carum carvi|CRYCA
1.3.4.4|Regaliz|Glyzyrrhiza glabra|GYCGL
1.3.4.5|Azafrán|Crocus sativus|CVOSA
1.3.4.6|Manzanillas|Chamaemelum nobile/Matricaria chamomilla|ANTNO
1.3.4.7|Alhova, fenogreco|Trigonella foenum-graecum|TRKFG
1.3.4.8|Hierbaluisa|Lippia citriodora|ALYTR
1.3.4.9|Valeriana|Valeriana officinalis|VALOF
1.3.4.10|Ginseng|Panax ginseng|PNXGI
1.3.4.11|Artemisa|Artemisia vulgaris|ARTVU
1.3.4.12|Ajenjo|Artemisia absinthium|ARTAB
1.3.4.13|Hipérico , hierba de San Juan|Hypericum perforatum|HYPPE
1.3.4.14|Agrimonia, hierba de San Guillermo|Agrimonia eupatoria|AGIEU
1.3.4.15|Equinácea|Echinacea spp.|1ECEG
1.3.4.16|Llantén|Plantago spp.|1PLAG
1.3.4.17|Malvavisco|Althaea officinalis|ALGOF
1.3.4.18|Milenrama|Achillea millefolium|ACHMI
1.3.4.19|Rompepiedras, herniarias|Herniaria spp.|1HEQG
1.3.4.20|Vara de oro, solidago|Solidago virgaurea|SOOVI
1.3.4.21|Malva común|Malva sylvestris|MALSI
1.3.4.22|Cúrcuma|Curcuma longa|CORLO
1.3.4.23|Jengibre|Zingiber officinale|ZINOF
1.3.4.24|Énula, helenio|Inula helenium|INUHE
1.3.5|Ornamentales herbáceas||
1.3.5.1|Begonia|Begonia spp.|1BEGG
1.3.5.2|Ciclamen|Cyclamen spp.|1CYZG
1.3.5.3|Dalia|Dahlia spp.|1DAHG
1.3.5.4|Gladiolo|Gladiolus spp.|1GLAG
1.3.5.5|Jacinto|Hyacinthus spp.|1HYAG
1.3.5.6|Ismene|Ismene festalis|HMJFE
1.3.5.7|Tulipán|Tulipa spp.|1TULG
1.3.5.8|Narciso|Narcissus spp.|1NARG
1.3.5.9|Azucena|Lilium spp.|1LILG
1.3.5.10|Violeta|Viola spp.|1VIOG
1.3.5.11|Geranio|Pelargonium spp.|1PELG
1.3.5.12|Malva|Malva spp.|1MALG
1.3.5.13|Gerbera|Gerbera spp.|1GEBG
1.3.5.14|Anturio|Anthurium spp.|1AURG
1.3.5.15|Clavel|Dianthus spp.|1DING
1.3.5.16|Crisantemo|Crysanthenum spp.|1CHYG
1.3.5.17|Petunia|Petunia spp.|1PEUG
1.3.5.18|Agerato|Ageratum spp.|1AGEG
1.3.5.19|Cineraria|Cineraria spp.|1CHFG
1.3.5.20|Impatiens|Impatiens spp.|1IPAG
1.3.5.21|Kalanchoe|Kalanchoe spp.|1KANG
1.3.5.22|Lirio de los valles|Covallaria majalis|CNKMA
1.3.5.23|Lobelia|Lobelia spp.|1LOBG
1.3.5.24|Tagetes|Tagetes spp.|1TAGG
1.3.5.25|Caléndulas|Calendula officinalis|CLDOF
1.3.5.26|Capuchina|Tropaeolum majus|TOPMA
1.3.5.27|Gencianas|Gentiana spp.|1GETG
1.3.5.28|Verbenas|Verbena spp.|1VEBG
1.3.6|Ornamentales acuáticas||
1.3.6.1|Nenúfares (excepto nenúfar mejicano)|Nymphaea spp. (excepto N. mexicana)|1NYMG
1.3.6.2|Flor de loto|Nelumbo nucifera|NELNU
1.3.6.3|Lirio acuático|Iris pseudacorus|IRIPS
1.3.6.4|Eneas|Typha spp.|1TYHG
1.3.6.5|Papiro, paragüitas|Cyperus papyrus, Cyperus alternifolius|CYPPA
1.3.6.6|Juncos|Juncus spp.|1IUNG
1.3.6.7|Cala|Zantedeschia aethiopica|ZNTAE
1.4|Pastos y praderas||
1.4.1|Praderas naturales||
1.4.2|Pastizales||
1.4.3|Praderas de siembra||
1.4.3.1|Gramíneas (prados de siembra)||
1.4.3.2|Polifitas (prados de siembra)||
1.5|Barbechos||3BARFO
1.6|Rastrojeras||
1.7|Céspedes||3AMGC
1.7.1|Céspedes de gramíneas||3AMGC
1.7.2|Céspedes de polifitas||3AMGC
1.8|Setas||NNNFU
1.8.1|Setas cultivadas||3EDMC
1.8.1.1|Champiñón|Agaricus spp.|1AGARG
1.9|Germinados y similares||`;
const PLAGAS = `1|Malas hierbas||3WEEDT
1.1|Dicotiledóneas, malas hierbas de hoja ancha||3DICOT
1.1.1|Dicotiledóneas anuales||3ANDIT
1.1.1.1|Amarantáceas anuales|Amaranthaceae|1AMAG
1.1.1.1.1|Bledos, Amaranthus spp.|=|1AMAG
1.1.1.2|Boragináceas anuales|Boraginaceae|1BORF
1.1.1.2.1|Mijo del sol, Buglossoides arvensis|=|LITAR
1.1.1.2.2|Tornasol, Heliotropium europaeum|=|HEOEU
1.1.1.3|Cariofiláceas anuales|Caryophyllaceae|1CAFF
1.1.1.3.1|Pamplina, hierba gallinera, Stellaria media|=|STEME
1.1.1.4|Compuestas anuales|Compositae|1COMF
1.1.1.4.1|Magarza, Anacyclus clavatus|=|ANYCL
1.1.1.4.2|Manzanilla bastarda, Anthemis arvensis|=|ANTAR
1.1.1.4.3|Cadillo, amor seco, Bidens pilosa|=|BIDPI
1.1.1.4.4|Maravilla silvestre, Calendula arvensis|=|CLDAR
1.1.1.4.5|Centaureas, Centaurea spp.|=|1CENG
1.1.1.4.6|Achicoria amarga, Chondrilla juncea|=|CHOJU
1.1.1.4.7|Achicoria, Cichorium intybus|=|CICIN
1.1.1.4.8|Giralda, Coleostephus myconis|=|CHYMY
1.1.1.4.9|Coniza, erigeron, Conyza spp.|=|1CNDG
1.1.1.4.10|Galinsoga cuadriradiata||GASCI
1.1.1.4.11|Crisantemos, Glebionis spp.|=|1GBNG
1.1.1.4.12|Ricio de girasol, Helianthus annuus|=|NNNVO
1.1.1.4.13|Lechuguinos, Lactuca spp.|=|1LACG
1.1.1.4.14|Matricaria spp.||1MATG
1.1.1.4.15|Raspasayos, Picris echioides|=|PICEC
1.1.1.4.16|Hierba cana, Senecio vulgaris|=|SENVU
1.1.1.4.17|Cerrajas, Sonchus spp.|=|SONOL
1.1.1.4.18|Aster, Symphyotrichum squamatum|=|ASTSQ
1.1.1.4.19|Cachurrera menor, Acanthoxanthium spinosum|=|XANSP
1.1.1.4.20|Cadillo, Xanthium strumarium|=|XANST
1.1.1.5|Crucíferas anuales|Cruciferae|1CRUF
1.1.1.5.1|Camelina, Camelina sativa|=|CMASA
1.1.1.5.2|Zurrón de pastor, Capsella bursa-pastoris|=|CAPBP
1.1.1.5.3|Mastuerzo menor, Cardamine hirsuta|=|CARHI
1.1.1.5.4|Draba, Cardaria draba|=|CADDR
1.1.1.5.5|Cervellinas, Coronopus spp.|=|COPDI
1.1.1.5.6|Ajenjo loco, Descurainia sophia|=|DESSO
1.1.1.5.7|Jaramagos, Diplotaxis spp.|=|1DIPG
1.1.1.5.8|Rábano silvestre, Raphanus raphanistrum|=|RAPRA
1.1.1.5.9|Rabaniza, Rapistrum rugosum|=|RASRU
1.1.1.5.10|Mostazas silvestres, Sinapis spp.|=|SINAR
1.1.1.5.11|Erisimo, Sisymbrium officinale|=|SSYOF
1.1.1.6|Cucurbitáceas anuales|Cucurbitaceae|1CUCF
1.1.1.6.1|Pepinillo del diablo, Ecballium elaterium|=|ECAEL
1.1.1.7|Escrofulariáceas anuales|Scrophulariaceae|1SCPF
1.1.1.7.1|Verónica, hierba gallinera, Veronica spp.|=|1VERG
1.1.1.8|Euforbiáceas anuales|Euphorbiaceae|1EUPF
1.1.1.8.1|Tornasol, Chrozophora tinctoria|=|CRZTI
1.1.1.8.2|Euforbias, lechetreznas, Euphorbia spp.|=|1EPHG
1.1.1.8.3|Mercurial, Mercurialis annua|=|MERAN
1.1.1.9|Geraniáceas anuales|Geraniaceae|1GERF
1.1.1.9.1|Agujas de pastor, Erodium spp.|=|1EROG
1.1.1.9.2|Agujas de pastor, Geranium spp.|=|1GERG
1.1.1.10|Leguminosas anuales|Leguminosae|1LEGF
1.1.1.10.1|Alverjas, Lathyrus spp. (especies anuales)|Lathyrus spp.|1LTHG
1.1.1.10.2|Cornejones, Coronilla spp.|=|1CZRG
1.1.1.10.3|Altramuces, Lupinus spp.|=|1LUPG
1.1.1.10.4|Carretones, alfalfas, Medicago spp. (especies anuales)|Medicago spp.|1MEDG
1.1.1.10.5|Melilotos, Melilotus spp.|=|1MEUG
1.1.1.10.6|Hierbas del alacrán, Scorpiurus spp.|=|1SCSG
1.1.1.10.7|Tréboles, Trifolium spp. (especies anuales)|Trifolium spp.|1TRFG
1.1.1.10.8|Vezas, Vicia spp.|=|1VICG
1.1.1.11|Malváceas anuales|Malvaceae|1MALF
1.1.1.11.1|Abutilon, Abutilon theophrasti|=|ABUTH
1.1.1.11.2|Malvas, Malva spp. (especies anuales)|Malva spp.|1MALG
1.1.1.12|Onagráceas anuales|Onagraceae|1ONAF
1.1.1.12.1|Epilobio, Epilobium brachycarpum|=|EPIPC
1.1.1.13|Papaveráceas anuales|Papaveraceae|1PPAF
1.1.1.13.1|Celidonia, Chelidonium majus|=|CHQMA
1.1.1.13.2|Conejitos, Fumaria spp.|=|1FUMG
1.1.1.13.3|Amapolas, Papaver spp.|=|1PAPG
1.1.1.14|Poligonáceas anuales|Polygonaceae|1POLF
1.1.1.14.1|Polígono trepador, Fallopia convolvulus|=|POLCO
1.1.1.14.2|Polígonos, Polygonum spp.|=|1POLG
1.1.1.15|Portulacáceas anuales|Portulacaceae|1PORF
1.1.1.15.1|Verdolaga, Portulaca oleracea|=|POROL
1.1.1.16|Primuláceas anuales|Primulaceae|1PRIF
1.1.1.16.1|Murajes, Anagallis arvensis|=|ANGAR
1.1.1.17|Quenopodiáceas anuales|Chenopodiaceae|1CHES
1.1.1.17.1|Armuelle, Atriplex patula|=|ATXPA
1.1.1.17.2|Mirabel, Bassia scoparia|=|KCHSC
1.1.1.17.3|Cenizos, Chenopodium spp.|=|1CHEG
1.1.1.17.4|Barrilla pinchosa, Salsola kali|=|SASKA
1.1.1.18|Rubiáceas anuales|Rubiaceae|1RUBF
1.1.1.18.1|Amor del hortelano, Galium spp.|=|1GALG
1.1.1.19|Solanáceas anuales|Solanaceae|1SOLF
1.1.1.19.1|Estramonio, Datura stramonium|=|DATST
1.1.1.19.2|Salpichroa origanifolia||SAPOR
1.1.1.19.3|Hierba mora, Solanum nigrum|=|SOLNI
1.1.1.20|Umbelíferas anuales|Umbelliferae|1UMBF
1.1.1.20.1|Ameo, visnaga, Ammi spp.|=|1AMIG
1.1.1.20.2|Cilantro menor, Bifora testiculata|=|BIFTE
1.1.1.20.3|Cadillo, cachurrera, Caucalis platycarpos|=|CUCLA
1.1.1.20.4|Zanahoria silvestre, Daucus carota|=|DAUCA
1.1.1.20.5|Neldo, Ridolfia segetum|=|CRYRI
1.1.1.20.6|Peine de Venus, Scandix pecten-veneris|=|SCAPV
1.1.1.20.7|Tordillo, Tordylium maximum|=|TORMA
1.1.1.20.8|Cachurros, Torilis spp.|=|1TOIG
1.1.1.21|Urticáceas anuales|Urticaceae|1URTF
1.1.1.21.1|Ortiga, Urtica urens|=|URTUR
1.1.1.22|Zigofiláceas anuales|Zygophyllaceae|1ZYGF
1.1.1.22.1|Abrojos, Tribulus terrestris|=|TRBTE
1.1.2|Dicotiledóneas plurianuales||3PEDIT
1.1.2.1|Asclepiadáceas plurianuales|Asclepiadaceae|1ASCS
1.1.2.1.1|Miraguano, Araujia sericifera|=|AJASE
1.1.2.2|Compuestas plurianuales|Compositae|1COMF
1.1.2.2.1|Cardo, Cirsium arvense|=|CIRAR
1.1.2.2.2|Olivarda, Dittrichia viscosa|=|INUVI
1.1.2.2.3|Dientes de león, Taraxacum spp.|=|1TARG
1.1.2.3|Convolvuláceas plurianuales|Convolvulaceae|1COVF
1.1.2.3.1|Correhuela, Convolvulus arvensis|=|CONAR
1.1.2.3.2|Correhuela mayor, Calystegia sepium|=|CAGSE
1.1.2.4|Fitolacáceas plurianuales|Phytolaccaceae|1PHYF
1.1.2.4.1|Bella sombra, Phytolacca dioica|=|PHTDI
1.1.2.5|Leguminosas plurianuales|Leguminosae|1LEGF
1.1.2.5.1|Alverjas, Lathyrus spp. (especies plurianuales)|Lathyrus spp.|1LTHG
1.1.2.5.2|Cuernecillos, Lotus spp.|=|1LOTG
1.1.2.5.3|Carretones, alfalfas, Medicago spp. (especies plurianuales)|Medicago spp.|1MEDG
1.1.2.5.4|Tréboles, Trifolium spp. (especies plurianuales)|Trifolium spp.|1TRFG
1.1.2.6|Malváceas plurianuales|Malvaceae|1MALF
1.1.2.6.1|Malvas, Malva spp. (especies plurianuales)|Malva spp.|1MALG
1.1.2.7|Oxalidáceas plurianuales|Oxalidaceae|1OXAF
1.1.2.7.1|Acederillas, aleluyas, Oxalis spp.|=|1OXAG
1.1.2.8|Plantagináceas plurianuales|Plantaginaceae|1PLAF
1.1.2.8.1|Llantén, Plantago spp. (especies plurianuales)|Plantago spp.|1PLAG
1.1.2.9|Poligonáceas plurianuales|Polygonaceae|1POLF
1.1.2.9.1|Romazas, acederas, Rumex spp. (especies plurianuales)|Rumex spp.|RUMCR
1.1.2.10|Rubiáceas plurianuales|Rubiaceae|1RBIG
1.1.2.10.1|Rubia, Rubia peregrina|=|RBIPE
1.1.2.11|Umbelíferas plurianuales|Umbelliferae|1UMBF
1.1.2.11.1|Cardo corredor, Eryngium campestre|=|ERXCA
1.1.2.12|Urticáceas plurianuales|Urticaceae|1URTF
1.1.2.12.1|Parietaria, Parietaria judaica|=|PAIDI
1.1.2.12.2|Ortiga, Urtica dioica|=|URTDI
1.2|Monocotiledóneas, malas hierbas de hoja estrecha||3MNCOT
1.2.1|Monocotiledóneas anuales||3ANMNT
1.2.1.1|Gramíneas anuales|Poaceae|1GRAF
1.2.1.1.1|Cola de zorro, Alopecurus myosuroides|=|ALOMY
1.2.1.1.2|Apera, Apera spp.|=|1APEG
1.2.1.1.3|Avenas locas, Avena spp.|=|1AVEG
1.2.1.1.4|Bromos, Bromus spp. (especies anuales)|Bromus spp.|1BROG
1.2.1.1.5|Digitaria, Digitaria sanguinalis|=|DIGSA
1.2.1.1.6|Pies de gallina, Echinochloa spp.|=|1ECHG
1.2.1.1.7|Cebadilla de ratón, Hordeum murinum|=|HORMU
1.2.1.1.8|Hierba peluda, Leersia oryzoides|=|LEROR
1.2.1.1.9|Hierba gitana, Leptochloa fusca|=|DPCFU
1.2.1.1.10|Vallico, Lolium rigidum|=|LOLRI
1.2.1.1.11|Milium vernale||MLISC
1.2.1.1.12|Arroz salvaje, Oryza sativa|=|NNNVO
1.2.1.1.13|Mijo fino, Panicum spp. (especies anuales)|Panicum spp.|1PANG
1.2.1.1.14|Alpistes, Phalaris spp. (especies anuales)|Phalaris spp.|1PHAG
1.2.1.1.15|Poa spp. (especies anuales)|Poa spp.|1POAG
1.2.1.1.16|Flecos de lana, Polypogon monspeliensis|=|POHMO
1.2.1.1.17|Setarias, almorejos, Setaria spp.|=|1SETG
1.2.1.1.18|Espiguillas, Vulpia spp.|=|1VLPG
1.2.1.1.19|Ricio de cereales, Poaceae|=|NNNGA
1.2.1.2|Ciperáceas anuales|Cyperaceae|1CYPF
1.2.1.2.1|Juncia, Cyperus difformis|=|CYPDI
1.2.1.2.2|Schoenoplectus spp. (especies anuales)|Schoenoplectus spp.|1SQWG
1.2.2|Monocotiledóneas plurianuales||3PEMNT
1.2.2.1|Gramíneas plurianuales|Poaceae|1GRAF
1.2.2.1.1|Agrostis stolonifera||AGSST
1.2.2.1.2|Caña común, Arundo donax|=|ABKDO
1.2.2.1.3|Bromos, Bromus spp. (especies plurianuales)|Bromus spp.|1BROG
1.2.2.1.4|Plumero de la Pampa, Cortaderia selloana|=|CDTSE
1.2.2.1.5|Grama, Cynodon dactylon|=|CYNDA
1.2.2.1.6|Hierba del maná, Glyceria fluitans|=|GLYFL
1.2.2.1.7|Vallicos, Lolium spp. (especies plurianuales)|Lolium spp.|LOLG
1.2.2.1.8|Gramas de agua, Paspalum spp.|=|1PASG
1.2.2.1.9|Alpistes, Phalaris spp. (especies plurianuales)|Phalaris spp.|1PHAG
1.2.2.1.10|Carrizo, Phragmites australis|=|PHRCO
1.2.2.1.11|Poa spp. (especies plurianuales)|Poa spp.|1POAG
1.2.2.1.12|Cañota, Sorghum halepense|=|SORHA
1.2.2.2|Ciperáceas plurianuales|Cyperaceae|1CYPF
1.2.2.2.1|Juncias, Cyperus spp. (especies plurianuales)|Cyperus spp.|1CYPG
1.2.2.2.2|Castañuela, Bolboschoenus spp.|=|SCPMA
1.2.2.2.3|Schoenoplectus spp. (especies plurianuales)|Schoenoplectus spp.|1SQWG
1.3|Malas hierbas leñosas||3WOOWT
1.3.1|Tocones de árboles y arbustos||3STUMO
1.4|Malas hierbas acuáticas||3AQUWT
1.4.1|Malas hierbas acuáticas anuales||3AQUWT
1.4.1.1|Llantén de agua, Alisma spp.|=|1ALSG
1.4.1.2|Saeta de agua, Sagittaria sagittifolia|=|SAGSA
1.4.1.3|Amania, Ammannia spp.|=|1AMMG
1.4.1.4|Bacopa rotundifolia||BAORO
1.4.1.5|Alfabegueta, Bergia capensis|=|BGACA
1.4.1.6|Eclipta prostrata||ECLAL
1.4.1.7|Ensalada de pato, Heteranthera spp.|=|1HETG
1.4.1.8|Lentejas de agua, Lemna spp.|=|1LEMG
1.4.1.9|Fábrega, Lindernia dubia|=|LIDDU
1.4.1.10|Ludwigia grandiflora||LUDUR
1.4.1.11|Espiga de agua, Potamogeton spp.|=|1PTMG
1.4.1.12|Azolla spp.||1AZOG
1.4.2|Malas hierbas acuáticas plurianuales||3AQUWT
1.4.2.1|Tifa, enea, espadaña, Typha spp.|=|1TYHG
1.5|Malas hierbas parásitas||QQQQQ
1.5.1|Erisimo, Sisymbrium officinale|Cuscuta spp.|1CVCG
1.5.2|Jopos, Orobanche spp.|=|1ORAG
2|Helechos y afines, Pteridophyta|=|1PTEP
2.1|Colas de caballo, Equisetum spp.|=|1EQUG
3|Algas|Algae|3ALGAT
4|Musgos|Bryophyta|1BRYP
5|Hepáticas|Marchantiophyta|1MHTP
6|Artrópodos|Arthropoda|1ARTHP
6.1|Ácaros|Acari|1ACARO
6.1.1|Ácaros acáridos, Acaridae|=|1ACARF
6.1.1.1|Ácaro de los bulbos, Rhizoglyphus echinopus|=|RHIGEC
6.1.2|Ácaros eriófidos, Eriophyidae|=|1ERIOF
6.1.2.1|Ácaro de las yemas, Acalitus phloeocoptes|=|ERPHPH
6.1.2.2|Acariosis del olivo, Aceria oleae|=|ACEIOL
6.1.2.3|Ácaro de las maravillas, Aceria sheldoni|=|ACEISH
6.1.2.4|Ácaro del bulbo, Aceria tulipae|=|ACEITU
6.1.2.5|Ácaro del bronceado, Aculops lycopersici|=|VASALY
6.1.2.6|Acariosis de la vid, Calepitrimerus vitis|=|PHYCVI
6.1.2.7|Erinosis de la vid, Colomerus vitis|=|ERPHVI
6.1.2.8|Ácaro blanco, Epitrimerus pyri|=|EPITPI
6.1.2.9|Erinosis del peral, Eriophyes pyri|=|ERPHPI
6.1.2.10|Erinosis del nogal, Eriophyes tristiatus, E.erineus|Eriophyes tristiatus, E.erineus|ACEITR
6.1.2.11|Badoc, Phytoptus avellanae|=|ERPHAV
6.1.3|Ácaros tetraníquidos, Tetranychidae|=|1TETRF
6.1.3.1|Araña amarilla, Eotetranychus carpini|=|EOTECA
6.1.3.2|Ácaro del plateado, Eutetranychus banksi|=|EUTEBA
6.1.3.3|Ácaro oriental, Eutetranychus orientalis|=|EUTEOR
6.1.3.4|Araña roja común, Tetranychus spp.|=|1TETRG
6.1.3.5|Tetranycopsis horridus||TTNYHO
6.1.3.6|Ácaros del aguacate, Oligonychus spp.|=|1OLIGG
6.1.3.7|Ácaro rojo de los cítricos, Panonychus citri|=|METTCI
6.1.3.8|Ácaro rojo de los frutales, Panonychus ulmi|=|METTUL
6.1.3.9|Ácaro del ajo, Petrobia latens|=|PETRLA
6.1.4|Ácaros tarsonémidos, Tarsonemidae|=|1TARSF
6.1.4.1|Araña blanca, Polyphagotarsonemus latus|=|HEMTLA
6.1.4.2|Araña blanca, Phytonemus pallidus|=|TARSPA
6.1.5|Ácaros tenuipálpidos, Tenuipalpidae|=|1TENUF
6.1.5.1|Araña de la roña, Brevipalpus lewisi|=|BRVPLE
6.2|Insectos|Insecta|1INSEC
6.2.1|Insectos de almacén|Insecta|1INSEC
6.2.2|Insectos chupadores, hemípteros|Hemiptera|1HEMIO
6.2.2.1|Chinches, heterópteros|Heteroptera|1HETER
6.2.2.1.1|Coreidos, Coreidae|=|1COREF
6.2.2.1.1.1|Chinche de los piñones, Leptoglossus occidentalis|=|LEPLOC
6.2.2.1.1.2|Chinche del avellano, Gonocerus acuteangulatus|=|GONRAC
6.2.2.1.2|Míridos, Miridae|=|1MIRIF
6.2.2.1.2.1|Calocoris trivialis||CLCRTR
6.2.2.1.2.2|Creontiades pallidus||CREOPA
6.2.2.1.2.3|Liocoris tripustulatus||LIOCTR
6.2.2.1.2.4|Lygocoris pabulinus||LYGUPA
6.2.2.1.2.5|Lygus gemellatus||LYGUGE
6.2.2.1.2.6|Oxycarenus spp.||1OXYAG
6.2.2.1.2.7|Pantilius tunicatus||PNTUTU
6.2.2.1.3|Pentatómidos, Pentatomidae|=|1PENTF
6.2.2.1.3.1|Garrapatillo del cereal, paulilla, Aelia rostrata|=|AELIRO
6.2.2.1.3.2|Chinche verde, pudenta, Nezara viridula|=|NEZAVI
6.2.2.1.3.3|Halyomorpha halys||HALYHA
6.2.2.1.3.4|Chinches de la col, Eurydema spp.|=|1EURDG
6.2.2.1.3.5|Pudenta del arroz, Eysarcoris spp.|=|1EUSAG
6.2.2.1.4|Escuteléridos, Scutelleridae|=|1SCURF
6.2.2.1.4.1|Sanpedrito, paulillón, Eurygaster austriaca|=|EURYAU
6.2.2.1.5|Tíngidos, Tingidae|=|1TINGF
6.2.2.1.5.1|Tigre del plátano de paseo, Corythucha ciliata|=|CRTHCI
6.2.2.1.5.2|Tigre del almendro, Monosteira unicostata|=|MONSUN
6.2.2.1.5.3|Tigre del peral, Stephanitis pyri|=|STEPPR
6.2.2.1.5.4|Tigre del laurel, Stephanitis lauri|=|STEPLA
6.2.2.2|Auquenorrincos|Auchenorrhyncha|1AUCHR
6.2.2.2.1|Afrofóridos, Aphrophoridae|=|1APHRF
6.2.2.2.1.1|Espumadora, Aphrophora salicina|=|APHRSL
6.2.2.2.1.2|Espumadora, Neophilaenus campestris|=|NEOPCA
6.2.2.2.1.3|Espumadora, Philaenus spumarius|=|PHILSU
6.2.2.2.2|Cercópidos, Cercopidae|=|1CERCF
6.2.2.2.3|Cicadélidos, Cicadellidae|=|1CICDF
6.2.2.2.3.1|Mosquito verde, Asymmetrasca decedens|=|EMPODC
6.2.2.2.3.2|Saltahojas, Cicadella spp.|=|1CICLG
6.2.2.2.3.3|Chicharrita de la remolacha, Circulifer tenellus|=|CIRCTE
6.2.2.2.3.4|Mosquitos verdes, Empoasca spp.|=|1EMPOG
6.2.2.2.3.5|Mosquito verde, Jacobiasca lybica|=|EMPOLI
6.2.2.2.3.6|Saltahojas, Macrosteles spp.|=|1MACTG
6.2.2.2.3.7|Saltahojas de la vid, Scaphoides titanus|=|SCAPLI
6.2.2.2.3.8|Saltahojas, Zyginidia spp.|=|1ZYGNG
6.2.2.2.3.9|Saltahojas americano, Erasmoneura vulnerata|=|ERYTVU
6.2.2.2.4|Cicádidos, Cicadidae|=|1CICAF
6.2.2.2.4.1|Cigarra, chicharra, Cicada barbara|=|CCDABA
6.2.2.2.5|Cíxidos, Cixiidae|=|1CIXIF
6.2.2.2.5.1|Hyalesthes obsoletus||HYAEOB
6.2.2.2.6|Delfácidos, Delphacidae|=|1DELPF
6.2.2.2.6.1|Laodelphax striatelus||CALGMA
6.2.2.2.7|Flátidos, Flatidae|=|1FLATF
6.2.2.2.7.1|Metcalfa pruinosa||METFPR
6.2.2.3|Esternorrincos|Sternorrhyncha|1STERR
6.2.2.3.1|Moscas blancas, Aleyrodidae|=|1ALEYF
6.2.2.3.1.1|Mosca blanca, Aleurodicus spp.|=|1ALEDG
6.2.2.3.1.2|Mosca blanca algodonosa, Aleurothrixus floccosus|=|ALTHFL
6.2.2.3.1.3|Mosca blanca, Aleyrodes proletella|=|ALEUPR
6.2.2.3.1.4|Mosca blanca, Bemisia tabaci|=|BEMITA
6.2.2.3.1.5|Mosca blanca, Trialeurodes vaporariorum|=|TRIAVA
6.2.2.3.1.6|Mosca blanca, Dialeurodes citri|=|DIALCI
6.2.2.3.2|Afaláridos, Aphalaridae|=|APHAF
6.2.2.3.2.1|Psílido del eucalipto, Blastopsylla occidentalis|=|BLSPOC
6.2.2.3.2.2|Psílido del eucalipto, Ctenarytaina spp.|=|1CTNRG
6.2.2.3.2.3|Psílido del eucalipto rojo, Glycaspis brimblecombei|=|GLYSBR
6.2.2.3.3|Áfidos, pulgones, Aphididae|=|1APHIF
6.2.2.3.3.1|Pulgón del guisante, Acyrthosiphon pisum|=|ACYRON
6.2.2.3.3.2|Pulgón negro de los cítricos, Aphis aurantii|=|TOXOAU
6.2.2.3.3.3|Pulgón negro de las leguminosas, Aphis craccivora|=|APHICR
6.2.2.3.3.4|Pulgón negro de las habas, Aphis fabae|=|APHIFA
6.2.2.3.3.5|Pulgón del algodón, Aphis gossypii|=|APHIGO
6.2.2.3.3.6|Pulgón verde del manzano, Aphis pomi|=|APHIPO
6.2.2.3.3.7|Pulgón de la fresa, Aphis ruborum|=|APHIRB
6.2.2.3.3.8|Pulgón verde de los cítricos, Aphis spiraecola|=|APHISI
6.2.2.3.3.9|Pulgón pardo del ciruelo, Appelia prunicola|=|APPEPR
6.2.2.3.3.10|Pulgón, Aulacorthum solani|=|AULASO
6.2.2.3.3.11|Pulgón del almendro, Brachycaudus amygdalinus|=|BRDSAM
6.2.2.3.3.12|Pulgón del cardo, Brachycaudus cardui|=|BRDSCA
6.2.2.3.3.13|Pulgón verde del ciruelo, Brachycaudus helichrysi|=|ANURHE
6.2.2.3.3.14|Pulgón negro del melocotonero, Brachycaudus persicae|=|ANURPN
6.2.2.3.3.15|Pulgón pardo del melocotonero, Brachycaudus schwartzi|=|APPESW
6.2.2.3.3.16|Pulgón del espárrago, Brachycorynella asparagi|=|BRAYAS
6.2.2.3.3.17|Pulgón ceroso de crucíferas, Brevicoryne brassicae|=|BRVCBR
6.2.2.3.3.18|Pulgón del nogal, Callaphis juglandis|=|CLLAJU
6.2.2.3.3.19|Pulgón, Capitophorus horni|=|CAPIHO
6.2.2.3.3.20|Pulgón de la fresa, Chaetosiphon fragaefolii|=|CHTSFR
6.2.2.3.3.21|Pulgón del nogal, Chromaphis juglandicola|=|CHRAJU
6.2.2.3.3.22|Pulgón del avellano, Corylobium avellanae|=|CRLOAV
6.2.2.3.3.23|Pulgón ruso del trigo, Diuraphis noxia|=|BRAYNO
6.2.2.3.3.24|Pulgón ceniciento, Dysaphis plantaginea|=|DYSAPL
6.2.2.3.3.25|Pulgón gris del peral, Dysaphis pyri|=|DYSAPY
6.2.2.3.3.26|Pulgón lanígero del manzano, Eriosoma lanigerum|=|ERISLA
6.2.2.3.3.27|Pulgón harinoso, Hyalopterus amygdali|=|HYALAM
6.2.2.3.3.28|Pulgón harinoso, Hyalopterus pruni|=|HYALPR
6.2.2.3.3.29|Pulgón de la lechuga, Hyperomyzus lactucae|=|HYPELA
6.2.2.3.3.30|Pulgón verde de la patata, Macrosiphum euphorbiae|=|MACSEU
6.2.2.3.3.31|Pulgón rojo del rosal, Macrosiphum rosae|=|MACSRO
6.2.2.3.3.32|Pulgón de las hojas de los cereales, Metopolophium dirhodum|=|METODR
6.2.2.3.3.33|Pulgón del avellano, Myzocallis coryli|=|MYZCCO
6.2.2.3.3.34|Pulgón negro, Myzus cerasi|=|MYZUCE
6.2.2.3.3.35|Pulgón del tabaco, Myzus nicotianae|=|MYZUNI
6.2.2.3.3.36|Myzus ornatus||MYZUPO
6.2.2.3.3.37|Pulgón verde, Myzus persicae|=|MYZUPE
6.2.2.3.3.38|Pulgón de la lechuga, Nasonovia ribisnigri|Nasonovia ribisnegri|NASORN
6.2.2.3.3.39|Pulgón de la raíz de la lechuga, Pemphigus bursarius|=|PEMPBU
6.2.2.3.3.40|Pulgón marrón del banano, Pentalonia nigronervosa|=|PENLNI
6.2.2.3.3.41|Pulgón lanígero del chopo, Phloeomyzus passerinii|=|PHLOPA
6.2.2.3.3.42|Pulgón del lúpulo, Phorodon humuli|=|PHODHU
6.2.2.3.3.43|Pulgón negro de la madera, Pterochloroides persicae|=|PTECPE
6.2.2.3.3.44|Pulgón verde del maíz, Rhopalosiphum maidis|=|RHOPMA
6.2.2.3.3.45|Pulgón del manzano, Rhopalosiphum oxyacanthae|=|RHOPIN
6.2.2.3.3.46|Pulgón de las hojas de los cereales, Rhopalosiphum padi|=|RHOPPA
6.2.2.3.3.47|Pulgón de las hojas de los cereales, Schizaphis graminum|=|TOXOGR
6.2.2.3.3.48|Pulgones de cereales, Sipha spp.|=|1SIPHG
6.2.2.3.3.49|Pulgón de la espiga, Sitobion avenae|=|MACSAV
6.2.2.3.3.50|Pulgón moteado, Therioaphis trifolii|=|THERTR
6.2.2.3.3.51|Pulgón de las umbelíferas, Cavariella aegopodii|=|CAVAAE
6.2.2.3.3.52|Pulgón de las zanahorias, Semiaphis dauci|=|SEMIDA
6.2.2.3.4|Asterolecánidos, Asterolecaniidae|=|1ASTEF
6.2.2.3.4.1|Cochinilla globosa del olivo, Pollinia pollini|=|POLNPO
6.2.2.3.5|Cochinillas, Coccidae|=|1COCCF
6.2.2.3.5.1|Cochinilla blanda de los cítricos, Coccus herperidum|=|COCCHE
6.2.2.3.5.2|Caparretas blancas, Ceroplastes spp.|=|1CERG
6.2.2.3.5.3|Cochinilla del avellano, Eulecanium tiliae|=|LECATI
6.2.2.3.5.4|Escama negra, Parasaissetia nigra|=|SAISNI
6.2.2.3.5.5|Cochinilla de la vid, Parthenolecanium corni|=|LECACO
6.2.2.3.5.6|Cochinilla piriforme, Protopulvinaria pyriformis|=|PROPPY
6.2.2.3.5.7|Cochinilla de escudo verde, Pulvinaria psidii|=|PULVPS
6.2.2.3.5.8|Caparreta negra, Saissetia oleae|=|SAISOL
6.2.2.3.6|Cochinillas harinosas, Pseudococcidae|=|1PSEUF
6.2.2.3.6.1|Cotonet africano, Delottococcus aberiae|=|DLTCAB
6.2.2.3.6.2|Cochinilla de la platanera, Dysmicoccus grassii|=|DYSMGR
6.2.2.3.6.3|Cochinilla espinosa del aguacate, Nipaecoccus nipae|=|NIPANI
6.2.2.3.6.4|Phenacoccus spp.||1PHENG
6.2.2.3.6.5|Cotonet, Planococcus citri|=|PSECCI
6.2.2.3.6.6|Melazo de la vid, Planococcus ficus|=|PLANFI
6.2.2.3.6.7|Cochinillas harinosas, Pseudococcus spp.|=|1PSECG
6.2.2.3.7|Piojos, Diaspididae|=|1DIASF
6.2.2.3.7.1|Piojo rojo de California, Aonidiella aurantii|=|AONDAU
6.2.2.3.7.2|Piojo blanco, Aspidiotus nerii|=|ASPDNE
6.2.2.3.7.3|Cochinilla de la nieve, Aulacaspis tubercularis|=|AULSTU
6.2.2.3.7.4|Serpeta gruesa de los cítricos, Lepidosaphes beckii|=|LEPSBE
6.2.2.3.7.5|Serpeta fina de los cítricos, Lepidosaphes gloverii|=|LEPSGL
6.2.2.3.7.6|Serpeta de frutales, Lepidosaphes ulmi|=|LEPSUL
6.2.2.3.7.7|Conchita violeta, Parlatoria oleae|=|PARLOL
6.2.2.3.7.8|Piojo gris, Parlatoria pergandei|=|PARLPE
6.2.2.3.7.9|Piojo de la morera, Pseudaulacaspis pentagona|=|PSEAPE
6.2.2.3.7.10|Piojo de San José, Quadraspidiotus perniciosus|=|QUADPE
6.2.2.3.7.11|Cochinilla del evónimo, Unaspis euonymi|=|UNASEU
6.2.2.3.8|Homotómidos, Homotomidae|=|1HOMTF
6.2.2.3.8.1|Psila de la higuera, Homotoma ficus|=|HMTFI
6.2.2.3.9|Quermésidos, Kermesidae|=|1KERMF
6.2.2.3.9.1|Kermes spp.||1KERMG
6.2.2.3.10|Lívidos, Liviidae|=|1LIVIF
6.2.2.3.10.1|Algodón del olivo, tramilla, Euphyllura olivina|=|EUPHOL
6.2.2.3.11|Margaródidos, Margarodidae|=|1MARGF
6.2.2.3.11.1|Cochinilla acanalada, Icerya purchasi|=|ICERPU
6.2.2.3.11.2|Cochinilla harinosa, Icerya seychellarum|=|ICERSE
6.2.2.3.12|Filoxeras, Phylloxeridae|=|1PHYXF
6.2.2.3.12.1|Filoxera del peral, Aphanostigma piri|=|APHSPI
6.2.2.3.12.2|Filoxera de la vid, Daktulosphaira vitifoliae|=|VITEVI
6.2.2.3.13|Psílidos, Psyllidae|=|1PSYLF
6.2.2.3.13.1|Psilas del pistacho, Agonoscena spp.|=|1AGONG
6.2.2.3.13.2|Psila del peral, Cacopsylla pyri|=|PSYLPI
6.2.2.3.13.3|Psila del aliso, Psylla alni|=|PSYLAL
6.2.2.3.13.4|Psila del manzano, Psylla mali|=|PSYLMA
6.2.2.3.14|Triócidos, Triozidae|=|1TRIZF
6.2.2.3.14.1|Trioza, Bactericera trigonica|=|BCTCSP
6.2.2.3.14.2|Psila africana, Trioza erytreae|=|TRIZER
6.2.2.3.14.3|Trioza, Trioza nigricornis|=|TRIZBR
6.2.2.3.15|Cochinillas del carmín, Dactylopiidae|=|1DACTF
6.2.2.3.15.1|Cochinilla mejicana de las chumberas, Dactylopius opuntiae|=|DACLOP
6.2.3|Trips|Thripidae|1THRIF
6.2.3.1|Trips de la vid, Drepanothrips reuteri|=|DRETE
6.2.3.2|Trips, Frankliniella occidentalis|=|FRANOC
6.2.3.3|Trips del trigo, Haplothrips tritici|=|HAPLTR
6.2.3.4|Trips, Heliothrips haemorrhoidalis|=|HELTHA
6.2.3.5|Trips del racimo, Hercinothrips spp.|=|1HERCG
6.2.3.6|Arañuelo del olivo, Liothrips oleae|=|LIOTOL
6.2.3.7|Trips de los cítricos, Pezothrips kellyanus|=|PEZTKE
6.2.3.8|Trips, Thrips spp.|=|1THRIG
6.2.3.9|Trips, Scirtothrips spp.|=|SCITAU
6.2.4|Lepidópteros|Lepidoptera|1LEPIO
6.2.4.1|Cástnidos, Castniidae|=|1CASTF
6.2.4.1.1|Barrenador de palmáceas, Paysandisia archon|=|PAYSAR
6.2.4.2|Choréutidos, Choreutidae|=|1CHORF
6.2.4.2.1|Polilla de la alcachofa, Tebenna spp.|=|1TEBEG
6.2.4.3|Cósidos, Cossidae|=|1COSSF
6.2.4.3.1|Taladro del tronco, Cossus cossus|=|COSSCO
6.2.4.3.2|Taladro del ajo, Dyspessa ulula|=|DYSPUL
6.2.4.3.3|Taladro del espárrago, Parahypopta caestrum|=|HYPTCA
6.2.4.3.4|Taladro del chopo y del sauce, Paranthrene tabaniformis|=|PARHTA
6.2.4.3.5|Sesias, Synanthedon spp.|=|1SYNAG
6.2.4.3.6|Taladro amarillo de los frutales, Zeuzera pyrina|=|ZEUZPY
6.2.4.4|Crámbidos, Crambidae|=|1CRAMF
6.2.4.4.1|Chilo, Chilo suppressalis|=|CHILSU
6.2.4.4.2|Polilla del boj, Cydalima perspectalis|=|DPHNPE
6.2.4.4.3|Piral de la col, Evergestis forficalis|=|EVERFO
6.2.4.4.4|Taladro del tallo, Hellula undalis|=|HLULUN
6.2.4.4.5|Palomilla de la remolacha, Loxostege sticticalis|=|LOXOST
6.2.4.4.6|Glifodes, Margaronia unionalis|=|PALPUN
6.2.4.5|Depresáridos, Depressariidae|=|1DEPRF
6.2.4.5.1|Depressaria spp.||1DEPRG
6.2.4.6|Erébidos, Erebidae|=|1EREBF
6.2.4.6.1|Catocala, Catocala nymphagoga|=|CATLNY
6.2.4.6.2|Oruga del zurrón, Euproctis chrysorrhoea|=|EUPRCH
6.2.4.6.3|Polilla blanca del chopo, Leucoma salicis|=|LEUOSA
6.2.4.6.4|Lagartas, Lymantria spp.|=|1LYMAG
6.2.4.6.5|Viejecita, Orgyia antiqua|=|ORGYAN
6.2.4.7|Geléchidos, Gelechiidae|=|1GELEF
6.2.4.7.1|Minadora de los brotes y frutos, Anarsia lineatella|=|ANARLI
6.2.4.7.2|Gusano rosado del algodón, Pectinophora gossypiella|=|PECTGO
6.2.4.7.3|Polilla de la patata, Phthorimaea operculella|=|PHTOOP
6.2.4.7.4|Polilla de la remolacha, Scrobipalpa ocellatella|=|PHTOOC
6.2.4.7.5|Polilla del maíz, Sitotroga cerealella|=|SITTCE
6.2.4.7.6|Polilla guatemalteca de la patata, Tecia solanivora|=|TESACO
6.2.4.7.7|Polilla del tomate, Tuta absoluta|=|GNORAB
6.2.4.8|Geométridos, Geometridae|=|1GEOMF
6.2.4.8.1|Defoliador del fresno, Abraxas pantaria|=|ABRXPA
6.2.4.8.2|Falena, Erannis defoliaria|=|HIBEDE
6.2.4.8.3|Falena invernal, Operophtera brumata|=|CHEIBR
6.2.4.9|Gracilláridos, Gracillariidae|=|1GRACF
6.2.4.9.1|Minador del castaño de Indias, Cameraria ohridella|=|LITHOD
6.2.4.9.2|Minador de las hojas de cítricos, Phyllocnistis citrella|=|PHYNCI
6.2.4.9.3|Minador americano de la vid, Phyllocnistis vitegenella|=|PHYNVI
6.2.4.9.4|Minador punteado, Phyllonorycter spp.|=|1PRYCG
6.2.4.10|Lasiocámpidos, Lasiocampidae|=|1LASIF
6.2.4.10.1|Polilla siberiana de la seda, Dendrolimus sibiricus|=|DENDSI
6.2.4.10.2|Oruga de librea, Malacosoma neustria|=|MALANE
6.2.4.11|Licénidos, Lycaenidae|=|1LYCAF
6.2.4.11.1|Taladro del geranio, Cacyreus marshalli|=|CACYMA
6.2.4.12|Lionétidos, Lyonetiidae|=|1LYONF
6.2.4.12.1|Cemiostoma, minador circular, Leucoptera malifoliella|=|LEUCSC
6.2.4.12.2|Minador sinuoso, Lyonetia clerkella|=|LYONCL
6.2.4.13|Nepticúlidos, Nepticulidae|=|1NEPTF
6.2.4.13.1|Minador, Stigmella malella|=|NEPTMA
6.2.4.14|Noctuidos, Noctuidae|=|1NOCTF
6.2.4.14.1|Agrochola lychnidis||AMATLY
6.2.4.14.2|Gusanos grises, rosquillas, Agrotis spp.|=|1AGROG
6.2.4.14.3|Amphipyra pyramidea||AMPYPY
6.2.4.14.4|Plusia, Autographa gamma|=|PYTOGA
6.2.4.14.5|Plusia, Chrysodeixis chalcites|=|PLUSCH
6.2.4.14.6|Barrenador de la alcachofa, Gortyna xanthenes|=|HYDOXA
6.2.4.14.7|Heliothis, Helicoverpa spp.|=|1HELIG
6.2.4.14.8|Nóctua de las huertas, Lacanobia oleracea|=|POLIOL
6.2.4.14.9|Nóctua de la col, Mamestra brassicae|=|BARABR
6.2.4.14.10|Mythimna unipunctata||PSEDUN
6.2.4.14.11|Gusano gris, Noctua pronuba|=|NOCTPR
6.2.4.14.12|Oruga verde del almendro, Orthosia cerasi|=|ORTOST
6.2.4.14.13|Orthosia incerta||ORTOIN
6.2.4.14.14|Gusano gris, Peridroma saucia|=|PERRSA
6.2.4.14.15|Phlogophora meticulosa||BROTME
6.2.4.14.16|Taladros del maíz, Sesamia spp.|=|1SESAG
6.2.4.14.17|Rosquilla verde, Spodoptera exigua|=|LAPHEG
6.2.4.14.18|Rosquilla negra, Spodoptera littoralis|=|SPODLI
6.2.4.14.19|Oruga verde del lúpulo, Xylena exsoleta|=|XYLIEX
6.2.4.15|Nólidos, Nolidae|=|1NOLIF
6.2.4.15.1|Oruga del algodonero, Earias insulana|=|EARIIN
6.2.4.16|Notodóntidos, Notodontidae|=|1NOTOF
6.2.4.16.1|Procesionaria, Thaumetopoea spp.|=|1THAUG
6.2.4.17|Nimfálidos, Nymphalidae|=|1NYMPF
6.2.4.17.1|Vanesa de la alcachofa, Cynthia cardui|=|VANSCA
6.2.4.17.2|Pavo real, Inachis io|=|VANSIO
6.2.4.17.3|C-blanca, Polygonia c-album|=|POLACA
6.2.4.18|Piéridos, Pieridae|=|1PIERF
6.2.4.18.1|Mariposas de la col, Pieris spp.|=|1PIERG
6.2.4.19|Plutélidos, Plutellidae|=|1PLULF
6.2.4.19.1|Polilla del puerro, Acrolepiopsis assectella|=|ACROAS
6.2.4.19.2|Polilla de las crucíferas, Plutella xylostella|=|PLUTMA
6.2.4.20|Pirálidos, Pyralidae|=|1PYRAF
6.2.4.20.1|Barreneta de los cítricos, Apomyelois ceratoniae|=|MYELCE
6.2.4.20.2|Barreneta de la melaza, Cryptoblabbes gnidiella|=|CRYBGN
6.2.4.20.3|Oruga de las piñas, Dioryctria mendacella|=|DIORSP
6.2.4.20.4|Polillas de almacén, Ephestia spp.|=|1EPHEG
6.2.4.20.5|Polilla del membrillo, Euzophera bigella|=|EUZOBI
6.2.4.20.6|Abichado, Euzophera pinguis|=|EUZOPI
6.2.4.20.7|Piral del girasol, Homoeosoma nebulellum|=|HMOENE
6.2.4.20.8|Piral del maíz, O.nubilalis|Ostrinia nubilalis|PYRUNU
6.2.4.20.9|Piral de la semilla, Plodia interpunctella|=|PLODIN
6.2.4.21|Tineidos, Tineidae|=|1TINEF
6.2.4.21.1|Taladro de la platanera, Opogona sacchari|=|OPOGSC
6.2.4.22|Tortrícidos, Tortricidae|=|1TORTF
6.2.4.22.1|Capua, Adoxophyes orana|=|CAPURE
6.2.4.22.2|Arrollador, cigarrero, Archips spp.|=|1ARCHG
6.2.4.22.3|Polilla arrolladora, Argyrotaenia ljungiana|=|ARGTPU
6.2.4.22.4|Cacoecia, oruga del clavel, Cacoecimorpha pronubana|=|TORTPR
6.2.4.22.5|Nefasia, Cnephasia pumicana|=|CNEPPU
6.2.4.22.6|Polilla americana de las avellanas, Cydia latiferreana|=|MELSLA
6.2.4.22.7|Polilla del guisante, Cydia nigricana|=|LASPNI
6.2.4.22.8|Carpocapsa de manzanas y peras, Cydia pomonella|=|CARPPO
6.2.4.22.9|Agusanado del castaño, Cydia splendana, C.fagiglandana|Cydia splendana, C.fagiglandana|LASPSL
6.2.4.22.10|Polilla de la vid, Eupoecilia ambiguella|=|CLYSAM
6.2.4.22.11|Carpocapsa de las ciruelas, Grapholita funebrana|=|LASPFU
6.2.4.22.12|Polilla oriental, Grapholita molesta|=|LASPMO
6.2.4.22.13|Barrenador de los brotes del álamo, Gypsonoma aceriana|=|GYPSAC
6.2.4.22.14|Polilla del racimo, Lobesia botrana|=|POLYBO
6.2.4.22.15|Oruga de las castañas, Pammene fasciana|=|PAMMFA
6.2.4.22.16|Orugas de la piel, Pandemis spp.|=|1PANDG
6.2.4.22.17|Polilla de los brotes del pino, Rhyacionia buoliana|=|EVETBU
6.2.4.22.18|Piral de la vid, Sparganothis pilleriana|=|SPARPI
6.2.4.22.19|Palomilla de la naranja, Thaumetotibia leucotreta|=|ARGPLE
6.2.4.22.20|Piral del roble y de la encina, Tortrix viridana|=|TORTVI
6.2.4.23|Iponoméutidos, Yponomeutidae|=|1YPONF
6.2.4.23.1|Prays, polilla de los cítricos, Prays citri|=|PRAYCI
6.2.4.23.2|Prays, polilla del olivo, Prays oleae|=|PRAYOL
6.2.4.23.3|Arañuelo, oruga hilandera, Yponomeuta spp.|=|1HYPNG
6.2.4.24|Cigaénidos, Zygaenidae|=|ZYGAF
6.2.4.24.1|Orugueta, Aglaope infausta|=|AGLPIN
6.2.5|Coleópteros|Coleoptera|1COLEO
6.2.5.1|Apiónidos, Apionidae|=|1APIOF
6.2.5.1.1|Apion, Apion spp.|=|1APIOG
6.2.5.1.2|Apion del guisante, Holotrichapion pisi|=|APIOPI
6.2.5.2|Atelábidos, Attelabidae|=|1ATTLF
6.2.5.2.1|Cigarrero de la vid, Byctiscus betulae|=|BYCTBE
6.2.5.3|Bostriquidae, Bostrichidae|=|1BOSTF
6.2.5.3.1|Barrenador negro, Apate monachus|=|APATMO
6.2.5.3.2|Gorgojo de los cereales, Rhyzopertha dominica|=|RHITDO
6.2.5.3.3|Taladro de madera, Schistoceros bimaculatus|=|AMPIBM
6.2.5.3.4|Carcoma de la vid, Sinoxylon sexdentatum|=|SINOSX
6.2.5.4|Bupréstidos, Buprestidae|=|1BUPRF
6.2.5.4.1|Bupréstidos, Agrilus spp.|Agrilus anxius, B.planipennis|VESEXA
6.2.5.4.2|Gusano cabezudo, Capnodis tenebrionis|=|CAPNTE
6.2.5.4.3|Bupréstidos del alcornoque, Coraebus spp.|=|1CORUG
6.2.5.5|Braquicéridos, Brachyceridae|=|1BRCHF
6.2.5.5.1|Gorgojo acuático del arroz, Lissorhoptrus oryzophilus|=|LISSOR
6.2.5.6|Brúchidos, Bruchidae|=|1BRUCF
6.2.5.6.1|Gorgojos, Bruchus spp.|=|1BRCHG
6.2.5.6.2|Gorgojo del garbanzo, Callosobruchus ornatus|=|CALSOR
6.2.5.7|Carábidos, Carabidae|=|1CARAF
6.2.5.7.1|Zabro de los cereales, Zabrus tenebrioides|=|ZABUTE
6.2.5.8|Cerambícidos, Cerambycidae|=|1CERAF
6.2.5.8.1|Escarabajos asiáticos de cuernos largos, Anoplophora spp.|Anoplophora chinensis, A.glabripennis|ANOLGL
6.2.5.8.2|Aromia bungii||AROMBU
6.2.5.8.3|Tronchaespigas, aguijonero, Calamobius filum|=|CALBFI
6.2.5.8.4|Capricornios, Cerambyx spp.|=|1CERBG
6.2.5.8.5|Taladros del eucalipto, Phoracantha spp.|=|1PHOAG
6.2.5.8.6|Saperdas del chopo, Saperda spp.|=|1SAPEG
6.2.5.8.7|Taladro de las cupresáceas, Semanotus laurasi|=|SEMALA
6.2.5.8.8|Castañeta de la vid, Vesperus xatarti|=|VESEXA
6.2.5.8.9|Tornillo de la vid, Xylotrechus arvicola|=|XYLOAR
6.2.5.8.10|Escarabajo avispa, Xylotrechus chinensis|=|XYLOCH
6.2.5.9|Crisomélidos, Chrysomelidae|=|1CHRYF
6.2.5.9.1|Gorgojo de la judía, Acanthoscelides obtectus|=|ACANOB
6.2.5.9.2|Altica, pulguilla de la vid, Altica ampelophaga|=|HALTAM
6.2.5.9.3|Altica de los robles, Altica quercetorum|=|HALTQU
6.2.5.9.4|Galeruca del melón, Aulacophora foveicollis|=|AUACFO
6.2.5.9.5|Cásida de la alcachofa, Cassida deflorata|=|CASSDE
6.2.5.9.6|Cásida de la remolacha, Cassida vittata|=|CASSVT
6.2.5.9.7|Pulguilla de la remolacha, Chaetocnema tibialis|=|CHAETI
6.2.5.9.8|Cuca de la alfalfa, Colaspidema atrum|=|COAPAT
6.2.5.9.9|Crioceros del espárrago, Crioceris asparagi, C. duodecimpunctata|Crioceris asparagi, C. duodecimpunctata|CRIEAS
6.2.5.9.10|Crisomela del chopo, Chrysomela populi|=|CHRSPO
6.2.5.9.11|Diabrótica del maíz, Diabrotica virgifera|=|DIABVI
6.2.5.9.12|Pulguillas, Epitrix spp.|=|1EPIXG
6.2.5.9.13|Galeruca del sauce, Galerucella lineola|=|GALELI
6.2.5.9.14|Escarabajillo del pistachero, Labidostomis lusitanica|=|LABDSP
6.2.5.9.15|Criocero de la cebolla, Lilioceris merdigera|=|CRIEME
6.2.5.9.16|Escarabajo de la patata, Leptinotarsa decemlineata|=|LPTNDE
6.2.5.9.17|Lema, babosilla, Oulema melanopus|=|LEMAME
6.2.5.9.18|Pulguilla de la col, Phyllotreta spp.|=|1PHYEG
6.2.5.9.19|Pulguilla del lúpulo, Psylliodes attenuata|=|PSYIAT
6.2.5.9.20|Pulguilla de la col, Psylliodes chrysocephala|=|PSYICH
6.2.5.9.21|Pulguilla de la alcachofa, Sphaeroderma rubidum|=|SPHDRU
6.2.5.9.22|Galeruca del olmo, Xanthogaleruca luteola|=|GALELU
6.2.5.10|Coccinélidos, Coccinellidae|=|1COCNF
6.2.5.10.1|Vacanita del melonar, Epilachna chrysomelina|=|EPILCH
6.2.5.11|Criptofágidos, Cryptophagidae|=|1CRYGF
6.2.5.11.1|Atomaria de la remolacha, Atomaria linearis|=|ATOMLI
6.2.5.12|Curculiónidos, Curculionidae|=|1CURCF
6.2.5.12.1|Gorgojo de la flor del manzano, Anthonomus pomorum|=|ANTHPO
6.2.5.12.2|Maripaca de la remolacha, Aubeonymus mariaefranciscae|=|AUBEMA
6.2.5.12.3|Gorgojos de las coles, Ceutorhynchus spp.|=|1CEUTG
6.2.5.12.4|Cleonus, Conorhynchus mendicus|=|CLEOMN
6.2.5.12.5|Gorgojo defoliador del chopo, Cryptorhynchus lapathi|=|CRYPLA
6.2.5.12.6|Gorgojo del castaño, Curculio elephas|=|CURCEL
6.2.5.12.7|Diabló del avellano, Curculio nucum|=|CURCNU
6.2.5.12.8|Gorgojo defoliador del eucalipto, Gonipterus scutellatus|=|GONPSC
6.2.5.12.9|Gusano verde de la alfalfa, Hypera postica|=|HYPRPO
6.2.5.12.10|Lixus, Lixus spp.|=|1LIXUG
6.2.5.12.11|Otiorrinco, escarabajuelo picudo, Otiorhynchus cribricollis|=|OTIOCR
6.2.5.12.12|Phyllobius pyri||PLLBPI
6.2.5.12.13|Gorgojos del pino, Pissodes spp.|=|1PISOG
6.2.5.12.14|Taladro del alcornoque, Platypus cylindrus|=|PLTPCS
6.2.5.12.15|Gorgojo del haya, Rhynchaenus fagi|=|RHYHFA
6.2.5.12.16|Sitonas, Sitona spp.|=|1SITNG
6.2.5.12.17|Gorgojo de la rosa, Naupactus godmanni|=|PANMGO
6.2.5.13|Drioftóridos, Dryophthoridae|=|1DRYOF
6.2.5.13.1|Picudo negro de la platanera, Cosmopolites sordidus|=|COSMSO
6.2.5.13.2|Picudo de las cuatro manchas, Diocalandra frumenti|=|DIOCFR
6.2.5.13.3|Picudo de las palmeras, Rhynchophorus ferrugineus|=|RHYCFE
6.2.5.13.4|Picudo del ágave, Scyphophorus acupunctatus|=|SCYPIN
6.2.5.14|Elatéridos, Elateridae|=|1ELATF
6.2.5.14.1|Gusanos del alambre, Agriotes spp.|=|1AGRIG
6.2.5.15|Nitidúlidos, Nitidulidae|=|1NITIF
6.2.15.1|Meligethes, Brassicogethes aeneus|=|MELIAE
6.2.5.16|Escarabeidos, Scarabaeidae|=|1SCARF
6.2.5.16.1|Gusano blanco, Amphimallon spp.|=|1AMHIG
6.2.5.16.2|Escarabajo bronceado, Anomala vitis|=|ANMLVT
6.2.5.16.3|Gusano blanco, Anoxia villosa|=|ANOXVI
6.2.5.16.4|Cetonia, Cetonia spp.|=|1CETOG
6.2.5.16.5|Escarabajo sanjuanero , Melolontha spp.|=|1MELOG
6.2.5.16.6|Escarabajo del sudario,Oxythyrea funesta|=|OXYEFU
6.2.5.16.7|Gusano blanco, Peontodon spp.|Pentodon spp.|1PENG
6.2.5.16.8|Escarabajo japonés, Popillia japonica|=|POPIJA
6.2.5.16.9|Gusano blanco, Rhizotrogus spp.|=|1RHZTG
6.2.5.16.10|Escarabajo, Tropinota squalida|=|TRONSQ
6.2.5.17|Escolítidos, Scolytidae|=|1SCOLF
6.2.5.17.1|Barrenillo negro, Hylesinus oleiperda|=|HYESOL
6.2.5.17.2|Escarabajos de la corteza, Ips spp.|=|1IPSXG
6.2.5.17.3|Barrenillo del olivo, Phloeotribus scarabeoides|=|PHLBOL
6.2.5.17.4|Barrenillo del almendro, Scolytus amygdali|=|SCOLAM
6.2.5.17.5|Barrenillos, Scolytus spp.|Scolytus spp. (except. S.amygdali)|1SCOLG
6.2.5.17.6|Perforadores del pino, Tomicus spp.|=|1TOMSG
6.2.5.17.7|Barrenillo el peral, Xyleborus dispar|=|XYLBDI
6.2.5.17.8|Escolítidos de ambrosía, Xylosandrus spp.|=|1XYLSG
6.2.5.18|Leiódidos, Leiodidae|=|
6.2.5.18.1|Escarabajo de la trufa, Leiodes cinnamomeus|=|
6.2.6|Ortópteros|Orthoptera|1ORTHO
6.2.6.1|Langostas, saltamontes, Acrididae|=|1ACRIF
6.2.6.1.1|Saltamontes de campo, langosta italiana, Calliptamus italicus|=|CALUIT
6.2.7|Himenópteros|Hymenoptera|1HYMEO
6.2.7.1|Céfidos, Cephidae|=|1CEPHF
6.2.7.1.1|Céfido del trigo, Cephus pygmaeus|=|CEPHPY
6.2.7.1.2|Picabrotes del peral, Janus compressus|=|JANUCO
6.2.7.2|Cnípididos, Cnypidae|=|1CYNIF
6.2.7.2.1|Avispilla del castaño, Dryocosmus kuriphilus|=|DRYCKU
6.2.7.3|Dipriónidos, Diprionidae|=|1DIPRG
6.2.7.3.1|Falsa oruga del pino, Diprion pini|=|DIPRPI
6.2.7.4|Euritómidos, Eurytomidae|=|1EURYF
6.2.7.4.1|Avispilla del almendro, Eurytoma amygdali|=|EURTAM
6.2.7.5|Hormigas, Formicidae|=|1FORMF
6.2.7.5.1|Hormigas, Lasius grandis|=|LASIGR
6.2.7.5.2|Hormigas, Linepithema humile|=|IRIDHU
6.2.7.5.3|Hormigas, Pheidole pallidula|=|PHEIPA
6.2.7.6|Tentredínidos, Tenthredinidae|=|1TENTF
6.2.7.6.1|Tentredínido del tallo del rosal, Ardis sulcata|=|ARDSSU
6.2.7.6.2|Falsa oruga del rosal, Arge pagana|=|ARGEPL
6.2.7.6.3|Falsa oruga de la col, Athalia rosae|=|ATALCO
6.2.7.6.4|Hoplocampa, Hoplocampa spp.|=|1HOPLG
6.2.7.7|Avispas, Vespidae|=|1VESPF
6.2.8|Dípteros|Diptera|1DIPTO
6.2.8.1|Agromícidos, Agromyzidae|=|1AGROF
6.2.8.1.1|Chromatomyia horticola||PHYYHO
6.2.8.1.2|Liriomiza, Liriomyza spp.|=|1LIRIG
6.2.8.2|Antómidos, Antomyiidae|=|1ANTMF
6.2.8.2.1|Mosca de la cebolla, Delia antiqua|=|HYLEAN
6.2.8.2.2|Mosca de los sembrados, Delia platura|=|HYLEPL
6.2.8.2.3|Mosca de la col, Delia radicum|=|HYLERA
6.2.8.2.4|Mosca de la remolacha, Pegomya betae|=|PEGOHY
6.2.8.3|Bibiónidos, Bibionidae|=|1BIBIF
6.2.8.3.1|Bibión, Bibio spp.|=|1BIBIG
6.2.8.4|Cecidómidos, Cecidomyiidae|=|1CECIF
6.2.8.4.1|Mosquita de la col, Contarinia nasturtii|=|CONTNA
6.2.8.4.2|Perrisia, cigarrero del manzano, Dasineura mali|=|DASYMA
6.2.8.4.3|Cecidómido del olivo, Dasineura oleae|=|DASYOL
6.2.8.4.4|Perrisia, cigarrero del peral, Dasineura pyri|=|DASYPY
6.2.8.4.5|Mosquitos del cereal, Mayetiola spp.|Mayetiola avenae, M.destructor|1MAYEG
6.2.8.4.6|Mosquito de las agallas del haya, Mikiola fagi|=|MIKIFA
6.2.8.4.7|Cécido del champiñón, Mycophila speyeri|=|MYCPSE
6.2.8.4.8|Mosquito de la corteza del olivo, Resseliella oleisuga|=|CLINOL
6.2.8.5|Quironómidos, Chironomidae|=|1CHIRF
6.2.8.6|Drosofílidos, Drosophilidae|=|1DROSF
6.2.8.6.1|Mosca del vinagre de alas manchadas, Drosophila suzukii|=|DROSU
6.2.8.7|Efídridos, Ephydridae|=|1EPHYF
6.2.8.7.1|Tijereta, Ephydra riparia|=|EPDRSP
6.2.8.8|Fóridos, Phoridae|=|1PHORF
6.2.8.8.1|Fórido del champiñón, Megaselia halterata|=|MGASHA
6.2.8.9|Psílidos, Psilidae|=|1PSILF
6.2.8.9.1|Mosca de la zanahoria, Chamaepsila rosae|=|PSILRO
6.2.8.10|Esciáridos, Sciaridae|Psilidae|1SCIAF
6.2.8.10.1|Esciárido del champiñón, Lycoriella auripila|=|SCIAAU
6.2.8.11|Tefrítidos, Tephritidae|=|1TEPHF
6.2.8.11.1|Mosca oriental de la fruta, Bactrocera dorsalis|=|DACUDO
6.2.8.11.2|Mosca del olivo, Bactrocera oleae|=|DACUOL
6.2.8.11.3|Mosca de la fruta, Ceratitis capitata|=|CERTCA
6.2.8.11.4|Mosca de la calabaza, Dacus frontalis|=|DACUFR
6.2.8.11.5|Mosca del apio, Euleia heraclei|=|ACIDHE
6.2.8.11.6|Mosca del espárrago, Platyparea poeciloptera|=|PLPRPO
6.2.8.11.7|Mosca de la cereza, Rhagoletis cerasi|=|RHAGCE
6.2.8.11.8|Mosca del nogal, Rhagoletis completa|=|RHAGCO
6.2.8.12|Típulas, Tipulidae|=|1TIPUF
6.2.8.13|Heleomícidos, Heleomycidae|=|HELEF
6.2.8.13.1|Mosca de la trufa, Helomyza tuberiperda|=|HELETU
6.2.8.14|Lonchaéidos, Lonchaeidae|=|1LONHF
6.2.8.14.1|Mosca negra de los higos, Silba adipata|=|CAROAR
6.2.9|Dermápteros, Dermaptera|=|1DERMO
6.2.9.1|Tijereta común, Forficula auricularia|=|FORFAU
6.3|Colémbolos|Collembola|1COLLO
6.3.1|Onychiurus armatus||ONICAR
6.3.2|Pulguilla de la alfalfa, Sminthurus viridis|=|SMINVI
6.4|Miriápodos|Myriapoda|1MYRIQ
6.4.1|Milpiés, Blaniulus guttulatus|=|BLANGU
6.4.2|Ciempies, Scutigerella inmaculata|=|SCUTIM
7|Gasterópodos|Gastropoda|1GASTC
7.1|Babosas, limacos|Gastropoda|1GASTC
7.1.1|Babosa, Deroceras spp.|=|1DEROG
7.1.2|Babosa, Limax spp.|=|1LIMXG
7.2|Caracoles|Gastropoda|1GASTC
7.2.1|Caracol, Cernuella virgata|=|CERNVI
7.2.2|Caracol, Cryptomphalus aspersus|=|HELXAS
7.2.3|Caracol, Helix spp.|=|1HELXG
7.2.4|Caracol, Otala lactea|=|OTALLA
7.2.5|Caracol, Pomacea insularum|=|POMAIN
7.2.6|Caracol, Theba pisana|=|THEBPI
8|Enfermedades fúngicas|Fungi|1FUNGK
8.1|Hongos del suelo|Fungi|1FUNGK
8.2|Desinfección de sustratos (hongos)|Fungi|1FUNGK
8.3|Hongos de la madera|Fungi|1FUNGK
8.4|Enfermedades post-cosecha (hongos)|Fungi|1FUNGK
8.5|Albuginaceae||1ALBUF
8.5.1|Albugo spp.||1ALBUG
8.5.1.1|Roya blanca de las crucíferas, Albugo candida|=|ALBUCA
8.5.1.2|Roya blanca de las compuestas, Albugo tragopogonis|=|ALBUTR
8.6|Amphisphaeriaceae||1AMPSF
8.6.1|Pestalotiopsis spp.||1PESPG
8.6.1.1|Mancha foliar de las palmáceas, Pestalotiopsis palmarum|=|PESPPA
8.6.2|Seiridium spp.||1SEIRG
8.6.2.1|Chancro del ciprés, Seiridium cardinale|=|SEIRCA
8.7|Atheliaceae||1ATHLF
8.7.1|Athelia spp.||1ATHLG
8.7.1.1|Podredumbre blanca de la remolacha, mal del esclerocio, Athelia rolfsii|=|SCLORO
8.8|Bondarzewiaceae||1BONDF
8.8.1|Heterobasidion spp.||1HETEG
8.8.1.1|Podredumbre de los árboles resinosos, Heterobasidion annosum|=|HETEAN
8.9|Botryosphaeriaceae||1BOTSF
8.9.1|Botryosphaeria spp.||1BOTSG
8.9.1.1|Escudete del olivo, Botryosphaeria dothidea|=|BOTSDO
8.9.1.2|Botryosphaeria quercuum||BOTSQU
8.9.2|Diplodia spp.||1DIPDG
8.9.2.1|Diplodia corticola||DIPDCT
8.9.2.2|Black dead arm (BDA), Diplodia mutila|=|BOTSST
8.9.2.3|Muerte progresiva del pino, Diplodia sapinea|=|DIPDPI
8.9.2.4|Chancro de las pomáceas, Diplodia seriata|=|BOTSOB
8.9.3|Dothiorella spp.||1DOTRG
8.9.3.1|Dothiorella dominicana||DOTRDO
8.9.4|Lasiodiplodia spp.||1LSDPG
8.9.4.1|Chancro de los agrios, Lasiodiplodia theobromae|=|PHYORH
8.9.5|Macrophomina spp.||1MCPHG
8.9.5.1|Podredumbre carbonosa, Macrophomina phaseolina|=|MCPHPH
8.9.6|Chancros, Neofusicoccum spp.|=|1NEOFG
8.9.6.1|Chancro, Neofusicoccum australe|=|NEOFAU
8.9.6.2|Neofusicoccum mangiferae||NEOFMA
8.9.6.3|Neofusicoccum parvum||BOTSPA
8.10|Capnodiaceae||1CAPDF
8.10.1|Negrillas, Capnodium spp.|=|1CAPDG
8.10.1.1|Negrilla, fumagina, Capnodium citri|=|CAPDCI
8.10.1.2|Negrilla, fumagina, Capnodium elaeophilum|=|CAPDEL
8.11|Ceratobasidiaceae||1CRTBF
8.11.1|Rhizoctonia spp.|Rhizoctonia spp. (género anamórfico)|1RHIZG
8.11.1.1|Viruela, sarna de la patata, Rhizoctonia solani|=|RHIZSO
8.12|Ceratocystidaceae||1CERKF
8.12.1|Berkeleyomyces spp.||1BERKG
8.12.1.1|Podredumbre negra de la raíz del tabaco, Berkeleyomyces basicola|=|THIEBA
8.12.2|Ceratocystis spp.||1CERAG
8.12.2.1|Cancro rojo del plátano, Ceratocystis platani|=|CERAFP
8.12.3|Thielaviopsis spp.||1THIEG
8.12.3.1|Pudrición de la corona, Thielaviopsis paradoxa|=|CERAPA
8.13|Chaetomiaceae||1CHATF
8.13.1|Papulaspora spp.|Papulaspora spp. (género anamórfico)|1PAPLG
8.13.1.1|Yeso pardo del champiñón, Papulaspora byssina|=|PAPLBY
8.14|Cladosporiaceae||1CLADF
8.14.1|Cladosporiosis, Cladosporium spp.|=|1CLADG
8.14.1.1|Cladosporiosis de la cebolla, Cladosporium allii-cepae|=|CLADAC
8.14.1.2|Cladosporiosis del pepino, Cladosporium cucumerinum|=|CLADCU
8.14.1.3|Cladosporiosis de la espinaca, Cladosporium variabile|=|CLADVA
8.15|Cordycipitaceae||1CODYF
8.15.1|Lecanicillium spp.||1LCNCG
8.15.1.1|Mole seca, Lecanicillium fungicola var. fungicola|Lecanicillium fungicola var.fungicola|VERTFU
8.16|Cronartiaceae||1CRONF
8.16.1|Cronartium spp.||1CRONG
8.16.1.1|Roya vesiculosa del pino, Cronartium flaccidum|=|CRONFL
8.17|Cryphonectriaceae||1CRYNF
8.17.1|Cryphonectria spp.||1CRYNG
8.17.1.1|Chancro del castaño, Cryphonectria parasitica|=|ENDOPA
8.18|Cytosporaceae||1CYTSF
8.18.1|Cytospora spp.||1CYTOG
8.18.1.1|Chancro de los frutales de hueso, Cytospora cincta|=|VALSCI
8.18.1.2|Mal del desgarro, chancro del avellano, Cytospora corylicola|=|CYTOCO
8.19|Dermateaceae||1DERMO
8.19.1|Cryptosporiopsis spp.||1CYPTG
8.19.1.1|Borró sec, yema seca, Cryptosporiopsis coryli|=|CYPTCO
8.19.2|Gloeosporium, Gloeosporium spp.|=|1GLOEG
8.19.3|Neofabraea spp.||1NFABG
8.19.3.1|Gloeosporiosis, antracnosis de las manzanas, Neofabraea vagabunda|=|PEZIAL
8.19.4|Pezicula spp.||1PEZIG
8.20|Diaporthaceae||1DIAPF
8.20.1|Diaporthe spp.||1DIAPG
8.20.1.1|Diaporthe actinidiae||DIAPAC
8.20.1.2|Chancro del almendro, Diaporthe amygdali|=|FUSCAM
8.20.1.3|Melanosis de los cítricos, Diaporthe citri|=|DIAPCI
8.20.1.4|Excoriosis de la vid, Diaporthe neoviticola|=|PHOPVI
8.20.1.5|Chancro del manzano, Diaporthe perniciosa|=|DIAPPE
8.20.2|Stenocarpella spp.|Stenocarpella spp. (género anamórfico)|1STCAG
8.20.2.1|Pudrición del tallo del maíz, Stenocarpella maydis|=|DIPDMA
8.21|Diatrypaceae||1DIATF
8.21.1|Eutypa spp.||1EUTYG
8.21.1.1|Eutipiosis de la vid, Eutypa lata|=|EUTYLA
8.22|Didymellaceae||1DIDYF
8.22.1|Ascoquitosis, Ascochyta sp.|=|ASCOSP
8.22.1.1|Rabia de la lenteja, Ascochyta lentis|=|DIDYLE
8.22.1.2|Rabia del haba, Ascochyta fabae|=|ASCOFA
8.22.1.3|Marchitez del tallo de la alfalfa, Ascochyta medicaginicola var. medicaginicola|=|PHOMME
8.22.1.4|Rabia del guisante, Ascochyta pisi|=|ASCOPI
8.22.1.5|Rabia del garbanzo, Ascochyta rabiei|=|MYCORA
8.22.2|Boeremia spp.||1BOERG
8.22.2.1|Ascoquitosis de la alcachofa, Boeremia exigua var.exigua|=|PHOMEX
8.22.2.2|Gangrena de la patata, Boeremia foveata|=|PHOMEF
8.22.2.3|Pudrición del tallo del tomate, Boeremia lycopersici|=|DIDYLY
8.22.3|Didymella spp.||DIDYG
8.22.3.1|Mancha amarilla de las hojas del maíz, Didymella maydis|=|MYCOZM
8.22.3.2|Ascoquitosis del guisante, Didymella pinodes|=|MYCOPI
8.22.4|Phoma spp.||1PHOMG
8.22.5|Stagonosporopsis spp.||1STGSG
8.22.5.1|Chancro gomoso del tallo de las cucurbitáceas, Stagonosporopsis cucurbitacearum|=|DIDYBR
8.22.5.2|Stagonosporopsis hortensis||ASCOBL
8.22.6|Xenodidymella spp.||1XDIDG
8.22.6.1|Chancro del tallo del frambueso, Xenodidymella applanata|=|DIDYAP
8.23|Didymosphaeriaceae||1DIDPF
8.23.1|Paraconiothyrium spp.||1PRCNG
8.23.1.1|Chancro, necrosis de las heridas de frambuesa, Paraconiothyrium fuckelii|=|LEPTCO
8.24|Dipodascaceae||1DIPOF
8.24.1|Pudrición, Geotrichum spp.|=|1GEOTG
8.25|Dothidotthiaceae||1DOTTF
8.25.1|Wilsonomyces spp.||1WILSG
8.25.1.1|Cribado, perdigonado, Wilsonomyces carpophilus|=|STIGCA
8.26|Dothioraceae||1DOTRF
8.26.1|Discosphaerina spp.||1DSCSG
8.26.1.1|Fuego del lino, Discosphaerina fulvida|=|AUREPL
8.26.2|Kabatina spp.||1KABTG
8.26.2.1|Chancro común de los enebros, Kabatina spp.|Kabatina juniperi, K.thujae|KABTJU
8.27|Drepanopezizaceae||1DRPPF
8.27.1|Blumeriella spp.||1BLUMG
8.27.1.1|Cilindrosporiosis, antracnosis del cerezo, Blumeriella jaapii|=|BLUMJA
8.27.2|Diplocarpon spp.||1DIPCG
8.27.2.1|Entomosporiosis, Diplocarpon mespili|=|DIPCMA
8.27.2.2|Mancha negra, marsonina del rosal, Diplocarpon rosae|=|DIPCRO
8.27.3|Drepanopeziza spp.||1DREPG
8.27.3.1|Marchitamiento foliar del chopo, Drepanopeziza brunnea|=|DREPPU
8.27.3.2|Marsonina del álamo negro, Drepanopeziza populi|=|DREPPO
8.27.3.3|Antracnosis de los sauces, Drepanopeziza salicis|=|DREPSA
8.27.4|Pseudopeziza spp.||1PSPZG
8.27.4.1|Viruela de la alfalfa, Pseudopeziza medicaginis|=|PSPZME
8.27.4.2|Enfermedad de Brenner, enrojecimiento parasitario, Pseudopeziza tracheiphila|=|PSPZTR
8.28|Elsinoaceae||1ELSIF
8.28.1|Elsinoë spp.||1ELSIG
8.28.1.1|Antracnosis de la vid, Elsinoë ampelina|=|ELSIAM
8.28.1.2|Roña o sarna del aguacate, Elsinoë perseae|=|SPHAPE
8.28.1.3|Antracnosis del rosal, Elsinoë rosarum|=|SPHARO
8.29|Entylomataceae||1ENTYF
8.29.1|Entyloma spp.||1ENTYG
8.29.1.1|Carbón de la borraja, Entyloma serotinum|=|ENTYSE
8.30|Oídios, Erysiphaceae|=|1ERYSF
8.30.1|Blumeria spp.||1BLMEG
8.30.1.1|Oídio de los cereales, Blumeria graminis|=|ERYSGR
8.30.2|Erysiphe spp.||1ERYSG
8.30.2.1|Oídio de la remolacha, Erysiphe betae|=|ERYSBE
8.30.2.2|Oídio del olmo, Erysiphe clandestina|=|UNCICL
8.30.2.3|Oídio de la soja, Erysiphe diffusa|=|MCRSDI
8.30.2.4|Oídio de las crucíferas, Erysiphe cruciferarum|=|ERYSCR
8.30.2.5|Oídio de la zanahoria, Erysiphe heraclei|=|ERYSHE
8.30.2.6|Oídio de la vid, Erysiphe necator|=|UNCINE
8.30.2.7|Oídio de la alfalfa, Erysiphe pisi|=|ERYSPI
8.30.2.8|Oídio del plátano de paseo, Erysiphe platani|=|ERYSPT
8.30.3|Golovinomyces spp.||1GOLOG
8.30.3.1|Oídio, Golovinomyces cichoracearum|=|ERYSCI
8.30.4|Leveillula spp.||1LEVEG
8.30.4.1|Oídio, oidiopsis, Leveillula taurica|=|LEVETA
8.30.5|Microsphaera spp.||1MCRSG
8.30.5.1|Oídio del roble, Microsphaera alphitoides|=|MCRSAL
8.30.5.2|Oídio del grosellero, Microsphaera grossulariae|=|MCRSGR
8.30.5.3|Oídio, Microsphaera penicillata|=|MCRSPE
8.30.6|Oidium spp.|Oidium spp. (género anamórfico)|1OIDIG
8.30.6.1|Oídio de la papaya, Oidium caricae-papayae|=|OIDICP
8.30.6.2|Oídio del mango, Oidium mangiferae|=|OIDIMA
8.30.6.3|Oídio del tomate, Oidium neolycopersici|=|OIDINL
8.30.7|Phyllactinia spp.||1PHYLG
8.30.7.1|Oídio del avellano, Phyllactinia guttata|=|PHYLGU
8.30.8|Podosphaera spp.||1PODOG
8.30.8.1|Oídio de la fresa, Podosphaera aphanis|=|PODOAP
8.30.8.2|Oídio, Podosphaera fuliginea|=|SPHRFU
8.30.8.3|Oídio del manzano, Podosphaera leucotricha|=|PODOLE
8.30.8.4|Oídio del lúpulo, Podosphaera macularis|=|SPHRMA
8.30.8.5|Oídio del grosellero, Podosphaera mors-uvae|=|SPHRMU
8.30.8.6|Oídio del rosal, Podosphaera pannosa|=|SPHRPA
8.30.8.7|Oídio del albaricoquero, Podosphaera tridactyla|=|PODOTR
8.30.8.8|Oídio de las cucurbitáceas, Podosphaera xanthii|=|PODOXA
8.31|Glomerellaceae||1GLOMF
8.31.1|Colletotrichum spp.||1COLLG
8.31.1.1|Antracnosis del fresón, Colletotrichum acutatum|=|COLLAC
8.31.1.2|Antracnosis de la cebolla, Colletotrichum circinans|=|COLLCI
8.31.1.3|Antracnosis del tomate, Colletotrichum coccodes|=|COLLCC
8.31.1.4|Antracnosis, Colletotrichum gloeosporioides|=|COLLGL
8.31.1.5|Antracnosis de los céspedes, Colletotrichum graminicola|=|COLLGR
8.31.1.6|Antracnosis del haba, Colletotrichum lindemuthianum|=|COLLLD
8.31.1.7|Pudrición de la corona, Colletotrichum musae|=|COLLMU
8.31.1.8|Antracnosis, niebla del melón, Colletotrichum orbiculare|=|COLLLA
8.31.2|Glomerella spp.||1GLOMG
8.31.2.1|Aceituna jabonosa, antracnosis, Glomerella cingulata|=|GLOMCI
8.32|Gnomoniaceae||1GNOMF
8.32.1|Gnomoniopsis spp.||1GNMPG
8.32.1.1|Mancha zonal de la fresa, Gnomoniopsis comari|=|GNMPCO
8.33|Graphiolaceae||1GRAPF
8.33.1|Graphiola spp.||1GRAPG
8.33.1.1|Falso tizón, falsa roya de las palmeras, Graphiola phoenicis|=|GRAPPH
8.34|Helotiaceae||1HELOF
8.34.1|Gremmeniella spp.||1GREMG
8.34.1.1|Puntisecado del pino carrasco, Gremmeniella abietina|=|GREMAB
8.35|Herpotrichiellaceae||1HERLF
8.35.1|Fialofora, Phialophora spp.|Phialophora spp. (género anamórfico)|1PHIAG
8.36|Hymenochaetaceae||1HYMCF
8.36.1|Yesca de la vid, Fomitiporia mediterranea|=|FOMPME
8.37|Hypocreaceae||1HYPRF
8.37.1|Hypomyces spp.||1HYPMG
8.37.1.1|Telaraña u oídio del champiñón, Hypomyces rosellus|=|DACYDE
8.37.2|Gliocladium spp.|Gliocladium spp. (género anamórfico)|1GLIOG
8.37.2.1|Podredumbre rosa de la palmera, Gliocladium vermoeseni|=|GLIOVE
8.37.3|Mycogone spp.|Mycogone spp. (género anamórfico)|1MYCGG
8.37.3.1|Mole húmeda, Mycogone perniciosa|=|MYCGPE
8.37.4|Trichoderma spp.||TRCDSP
8.38|Leptosphaeriaceae||1LPTSF
8.38.1|Plenodomus spp.||1PLENG
8.38.1.1|Manchado negro del tallo del girasol, Plenodomus lindquistii|=|LEPTLI
8.38.1.2|Pie negro, necrosis del cuello de las crucíferas, Plenodomus lingam|=|LEPTMA
8.38.1.3|Mal seco de los cítricos, Plenodomus tracheiphilus|=|DEUTTR
8.39|Magnaporthaceae||1MAGNF
8.39.1|Gaeumannomyces spp.||1GAEUG
8.39.1.1|Mal del pie, pie negro, Gaeumannomyces graminis|=|GAEUGR
8.40|Melampsoraceae||1MELMF
8.40.1|Melampsora spp.||1MELMG
8.40.1.1|Roya del chopo, Melampsora spp.|Melampsora allii-populina, M. laricis-populina|MELMAP
8.40.1.2|Roya del curvado de los pinos, Melampsora pinitorqua|=|MELMPP
8.41|Microascaceae||1MICRF
8.41.1|Scopulariopsis spp.||1SCPLG
8.41.1.1|Yeso blanco del champiñón, Scopulariopsis fimicola|=|SCPLFI
8.42|Microdochiaceae||1MCDOF
8.42.1|Microdochium spp.||1MICDG
8.42.1.1|Fusariosis de los cereales, moho, Microdochium nivale|=|MONGNI
8.42.1.2|Antracnosis, Microdochium panattonianum|=|MARSPA
8.43|Mucoraceae||1MUCOF
8.43.1|Rizopus, Rhizopus spp.|=|1RIZPG
8.44|Mycosphaerellaceae||1MYCOF
8.44.1|Cercosporiosis, Cercospora spp.|=|1CERCG
8.44.1.1|Cercosporiosis del apio, Cercospora apii|=|CERCAP
8.44.1.2|Cercosporiosis de la remolacha, Cercospora beticola|=|CERCBE
8.44.2|Dothistroma spp.||1DOTSG
8.44.2.1|Banda roja del pino, Dothistroma spp.|Dothistroma septosporum, D.pini|SCIRPI
8.44.3|Fulvia spp.||1FULVG
8.44.3.1|Cladosporiosis del tomate, Fulvia fulva|=|FULVFU
8.44.4|Lecanosticta spp.||1LCSTG
8.44.4.1|Banda marrón, mancha parda de las acículas del pino, Lecanosticta acicola|=|SCIRAC
8.44.5|Mycosphaerella spp.||1MYCOG
8.44.5.1|Socarrina, mancha foliar del castaño, Mycosphaerella maculiformis|=|MYCOMC
8.44.6|Neopseudocercosporella spp.||1NPSDG
8.44.6.1|Mancha anular de la col, Neopseudocercosporella brassicae|=|MYCOBR
8.44.6.2|Mancha blanca de la hoja, Neopseudocercosporella capsellae|=|PSDCCA
8.44.7|Plurivorosphaerella spp.||1PLVOG
8.44.7.1|Manchas circulares del caqui, Plurivorosphaerella nawae|=|MYCONA
8.44.8|Pseudocercospora spp.||1PSCSG
8.44.8.1|Emplomado, repilo plomizo del olivo, Pseudocercospora cladosporioides|=|CERCCL
8.44.8.2|Sigatoka negra del banano, Pseudocercospora fijiensis|=|MYCOFI
8.44.8.3|Mancha angular de la judía, Pseudocercospora griseola|=|PHAIGR
8.44.8.4|Sigatoka común o amarilla del banano, Pseudocercospora musae|=|MYCOMU
8.44.8.5|Mancha de la hoja del pistacho, Pseudocercospora pistacina|=|MYCOPT
8.44.9|Ramularia spp.||1RAMUG
8.44.9.1|Ramularia o viruela de las hojas de la remolacha, Ramularia beticola|=|RAMUBE
8.44.9.2|Ramularia o salpicado necrótico, Ramularia collo-cygni|=|RAMUCC
8.44.9.3|Mancha púrpura, viruela de la fresa, Ramularia grevilleana|=|MYCOFR
8.44.10|Septoriosis, Septoria spp.|=|1SEPTG
8.44.10.1|Septoriosis del apio, Septoria apiicola|=|SEPTAP
8.44.10.2|Septoriosis de la zanahoria, Septoria dauci|=|SEPTDA
8.44.10.3|Septoriosis del tomate, Septoria lycopersici|=|SEPTLY
8.44.10.4|Septoriosis del pistacho, Septoria spp.|S.pistaciarum, S.pistaciae|SEPTPT
8.44.10.5|Septoriosis del peral, Septoria pyricola|=|MYCOPY
8.44.11|Septoriosis, Sphaerulina spp.|=|1SPHNG
8.44.11.1|Septoriosis de la zarzamora, Sphaerulina rubi|=|SPHNRU
8.44.12|Septoriosis, Zymoseptoria spp.|=|1ZYMSG
8.44.12.1|Septoriosis del trigo, Zymoseptoria tritici|=|SEPTTR
8.45|Nectriaceae||1NECTF
8.45.1|Fusariosis, Fusarium spp.|=|1FUSAG
8.45.1.1|Chancro resinoso del pino, Fusarium circinatum|=|GIBBCI
8.45.1.2|Fusariosis del maíz, Fusarium graminearum|=|GIBBZE
8.45.1.3|Fusariosis vascular, Fusarium oxysporum|=|FUSAOX
8.45.1.4|Malformación del mango, Fusarium mangiferae|=|FUSAMG
8.45.1.5|Fusarium sambucinum||GIBBPU
8.45.2|Neonectria spp.||1NNECG
8.45.2.1|Chancro europeo, Neonectria ditissima|=|NECTGA
8.46|Neocamarosporiaceae||1NCAMF
8.46.1|Neocamarosporium spp.||1NCAMG
8.46.1.1|Foma, pie negro de la remolacha, Neocamarosporium betae|=|PLEOBJ
8.47|Ophiostomataceae||1OPHIF
8.47.1|Ophiostoma spp.||1OPHSG
8.47.1.1|Grafiosis del olmo, Ophiostoma spp.|Ophiostoma novo-ulmi, O. ulmi|OPHSNU
8.48|Peronosporaceae||1PEROF
8.48.1|Bremia spp.||1BREMG
8.48.1.1|Mildiu de la lechuga, Bremia lactucae|=|BREMLA
8.48.2|Hyaloperonospora spp.||1HPERG
8.48.2.1|Mildiu de las crucíferas, Hyaloperonospora parasitica|=|PEROPA
8.48.3|Peronospora spp.||1PEROG
8.48.3.1|Mildiu de la albahaca, Peronospora belbahrii|=|PEROBE
8.48.3.2|Mildiu de la cebolla, Peronospora destructor|=|PERODE
8.48.3.3|Mildiu de la acelga, Peronospora farinosa|=|PEROFA
8.48.3.4|Moho azul, mildiu del tabaco, Peronospora hyoscyami|=|PEROTA
8.48.3.5|Mildiu de la soja, Peronospora manshurica|=|PEROMA
8.48.3.6|Mildiu del rosal, Peronospora sparsa|=|PSPESR
8.48.3.7|Mildiu de la alfalfa, Peronospora trifoliorum|=|PEROTR
8.48.3.8|Mildiu del guisante, Peronospora viciae|=|PEROVI
8.48.4|Phytophthora spp.||1PHYTG
8.48.4.1|Podredumbre del tronco, corona y fruto, Phytophthora cactorum|=|PHYTCC
8.48.4.2|Mildiu del pimiento, Phytophthora capsici|=|PHYTCP
8.48.4.3|Podredumbre de cuello y raíz, Phytophthora cinnamomi|=|PHYTCN
8.48.4.4|Aguado, gomosis de los cítricos, Phytophthora citrophthora|=|PHYTCO
8.48.4.5|Mildiu de la patata y el tomate, Phytophthora infestans|=|PHYTIN
8.48.4.6|Gomosis de la alfalfa, Phytophthora medicaginis|=|PHYTMC
8.48.4.7|Mildiu terrestre del tomate, Phytophthora nicotianae var. parasitica|=|PHYTNP
8.48.4.8|Mildiu de la judía, Phytophthora phaseoli|=|PHYTPH
8.48.4.9|Punta blanca, mildiu del puerro, Phytophthora porri|=|PHYTPO
8.48.5|Plasmopara spp.||1PLASG
8.48.5.1|Mildiu de las umbelíferas, Plasmopara crustosa|=|PLASCR
8.48.5.2|Mildiu del girasol, Plasmopara halstedii|=|PLASHA
8.48.5.3|Mildiu de la vid, Plasmopara viticola|=|PLASVI
8.48.6|Pseudoperonospora spp.||1PSPEG
8.48.6.1|Mildiu de las cucurbitáceas, Pseudoperonospora cubensis|=|PSPECU
8.48.6.2|Mildiu del lúpulo, Pseudoperonospora humuli|=|PSPEHU
8.49|Phaeomoniellaceae||1PHAOF
8.49.1|Enfermedad de Petri, Phaeomoniella chlamydospora|=|PHMOCH
8.50|Phaeosphaeriaceae||1PHSPF
8.50.1|Parastagonospora spp.||1PSTGG
8.50.1.1|Septoriosis de las espigas del trigo, Parastagonospora nodorum|=|LEPTNO
8.50.2|Setophoma spp.||1SEPHG
8.50.2.1|Raíz rosada de la cebolla, Setophoma terrestris|=|PYRETE
8.51|Phragmidiaceae||1PHRAF
8.51.1|Phragmidium spp.||1PHRAG
8.51.1.1|Roya del rosal, Phragmidium mucronatum|=|PHRAMU
8.51.1.2|Roya de la zarzamora, Phragmidium violaceum|=|PHRAVI
8.52|Phyllachoraceae||1PHYRF
8.52.1|Polystigma spp.||1POLTG
8.52.1.1|Mancha ocre del almendro, Polystigma ochraceum|=|POLTOC
8.53|Phyllostictaceae||1PHYCF
8.53.1|Phyllosticta spp.||1PHYSG
8.53.1.1|Black rot, podredumbre negra de la vid, Phyllosticta ampelicida|=|GUIGBI
8.53.1.2|Mancha negra de los cítricos, Phyllosticta citricarpa|=|GUIGCI
8.54|Physalacriaceae||1PHSLF
8.54.1|Armillaria spp.||1ARMLG
8.54.1.1|Armilaria, podredumbre de la raíz, Armillaria mellea|=|ARMIME
8.55|Pileolariaceae||1PILEF
8.55.1|Pileolaria spp.||1PILEG
8.55.1.1|Roya el pistacho, Pileolaria terebinthi|=|UROMTE
8.56|Plasmodiophoraceae||1PLADF
8.56.1|Plasmodiophora spp.||1PLADG
8.56.1.1|Hernia de la col, Plasmodiophora brassicae|=|PLADBR
8.57|Platygloeaceae||1PLAGF
8.57.1|Helicobasidium spp.||1HLCBG
8.57.1.1|Mal vinoso de la alfalfa, Helicobasidium brebissonii|=|HLCBBR
8.58|Plectosphaerellaceae||1PLECF
8.58.1|Musicillium spp.||1MSICG
8.58.1.1|Pudrición de la corona del plátano, Musicillium theobromae|=|VERTTH
8.58.2|Verticillium spp.||1VERTG
8.58.2.1|Verticilosis, Verticillium albo-atrum|=|VERTAA
8.58.2.2|Verticilosis, Verticillium dahliae|=|VERTDA
8.59|Pleosporaceae||1PLEOF
8.59.1|Alternaria spp.||1ALTEG
8.59.1.1|Alternariosis de la remolacha, Alternaria alternata|=|ALTEAL
8.59.1.2|Mancha marrón de las mandarinas, Alternaria alternata f.sp. citri|=|ALTEAC
8.59.1.3|Mancha negra, tizón de las crucíferas, Alternaria brassicae|=|ALTEBA
8.59.1.4|Tizón de las hojas de las cucurbitáceas, Alternaria cucumerina|=|ALTECU
8.59.1.5|Alternariosis de la alcachofa, Alternaria cinerariae|=|ALTECN
8.59.1.6|Alternaria, mancha de la hoja de la zanahoria, Alternaria dauci|=|ALTEDA
8.59.1.7|Helmintosporiosis del ajo, Alternaria embellisia|=|HELMAL
8.59.1.8|Necrosis, helmintosporiosis de la adormidera, Alternaria penicillata|=|PLEOPA
8.59.1.9|Alternaria del pepino, Alternaria pluriseptata|=|ALTEPL
8.59.1.10|Mancha púrpura de la hoja de la cebolla, Alternaria porri|=|ALTEPO
8.59.1.11|Alternaria de las solanáceas, Alternaria solani|=|ALTESO
8.59.1.12|Alternariosis del trigo, Alternaria triticina|=|ALTETR
8.59.2|Bipolaris spp.||1BIPOG
8.59.2.1|Helmintosporiosis o mancha marrón del arroz, Bipolaris oryzae|=|COCHMI
8.59.2.2|Helmintosporiosis o podredumbre de raíz de cereales, Bipolaris sorokiniana|=|COCHSA
8.59.3|Exserohilum spp.||1EXSEG
8.59.3.1|Tizón del maíz, niebla, Exserohilum turcicum|=|SETOTU
8.59.4|Helminthosporium spp.||1HELMG
8.59.4.1|Sarna plateada de la patata, Helminthosporium solani|=|HELMSO
8.59.5|Helmintosporiosis de cereales, Pyrenophora spp.|=|1PYRNG
8.59.5.1|Helmintosporiosis de la avena, Pyrenophora avenae|=|PYRNAV
8.59.5.2|Helmintosporiosis rayada de la cebada, Pyrenophora graminea|=|PYRNGR
8.59.5.3|Helmintosporiosis reticular de la cebada, Pyrenophora teres|=|PYRNTE
8.59.5.4|Helmintosporiosis del trigo, Pyrenophora tritici-repentis|=|PYRNTR
8.59.6|Estemfilosis, Stemphylium spp.|=|1STEMG
8.59.6.1|Estemfilosis, mancha foliar de la alfalfa, Stemphylium botryosum|=|STEMBO
8.59.6.2|Mancha foliar gris del tomate, Stemphylium lycopersici|=|STEMLY
8.59.6.3|Mancha gris de las solanáceas, Stemphylium solani|=|STEMSO
8.59.6.4|Estemfilosis, mancha negra, Stemphylium vesicarium|=|PLEOAL
8.60|Ploettnerulaceae||1POETF
8.60.1|Oculimacula spp.||1OLIMG
8.60.1.1|Encamado parasitario de los cereales, Oculimacula acuformis|=|PSDCHA
8.60.1.2|Mancha oval del pie del trigo, Oculimacula yallundae|=|PSDCHE
8.60.2|Pyrenopeziza spp.||1PYRPG
8.60.2.1|Cilindrosporiosis de la colza, Pyrenopeziza brassicae|=|PYRPBR
8.60.3|Rhynchosporium spp.||1RHYNG
8.60.3.1|Rincosporiosis de la cebada, Rhynchosporium graminicola|=|RHYNGR
8.60.3.2|Rincosporiosis, escaldado de cereales, Rhynchosporium secalis|=|RHYNSE
8.61|Polyscytalum spp.|Polyscytalum spp. (género anamórfico)|1PLSCG
8.61.1|Caída de hojas en castaño, Polyscytalum fecundissimum|=|PLSCFE
8.61.2|Mancha de la piel, oospora de la patata, Polyscytalum pustulans|=|PLSCPU
8.62|Royas, Pucciniaceae|=|1PUCCF
8.62.1|Roya, Gymnosporangium spp.|=|1GYMNG
8.62.1.1|Roya del peral japonés, Gymnosporangium asiaticum|=|GYMNAS
8.62.1.2|Roya del membrillero, Gymnosporangium clavipes|=|GYMNCL
8.62.1.3|Roya reticular o europea del manzano, Gymnosporangium juniperinum|=|GYMNJU
8.62.1.4|Roya del manzano, Gymnosporangium juniperi-virginianae|=|GYMNJV
8.62.1.5|Roya del peral, Gymnosporangium sabinae|=|GYMNFU
8.62.1.6|Roya reticulada o europea del manzano, Gymnosporangium tremelloides|=|GYMNTR
8.62.1.7|Roya japonesa del manzano, Gymnosporangium yamadae|=|GYMNYA
8.62.2|Roya, Puccinia spp.|=|1PUCCG
8.62.2.1|Roya del ajo, Puccinia allii|=|PUCCAL
8.62.2.2|Roya del apio, Puccinia apii|=|PUCCAP
8.62.2.3|Roya del esqueje del clavel, Puccinia arenariae|=|PUCCAE
8.62.2.4|Roya del espárrago, Puccinia asparagi|=|PUCCAS
8.62.2.5|Roya del comino, Puccinia cari-bistortae|=|PUCCCB
8.62.2.6|Roya del cártamo, Puccinia carthami|=|PUCCCR
8.62.2.7|Roya parda del crisantemo, Puccinia chrysanthemi|=|PUCCCH
8.62.2.8|Roya coronada de la avena, Puccinia coronata|=|PUCCCO
8.62.2.9|Roya negra de los cereales, Puccinia graminis|=|PUCCGR
8.62.2.10|Roya negra del girasol, Puccinia helianthi|=|PUCCHE
8.62.2.11|Roya de las achicorias, Puccinia hieracii|=|PUCCHI
8.62.2.12|Roya parda o enana de la cebada, Puccinia hordei|=|PUCCHD
8.62.2.13|Roya blanca del crisantemo, Puccinia horiana|=|PUCCHN
8.62.2.14|Roya del perejil, Puccinia nitida|=|PUCCNI
8.62.2.15|Roya del geranio, Puccinia pelargonii-zonalis|=|PUCCPZ
8.62.2.16|Roya del maíz, Puccinia polysora|=|PUCCPY
8.62.2.17|Roya de la cebolla, Puccinia porri|=|PUCCPO
8.62.2.18|Roya del tulipán, Puccinia prostii|=|PUCCPQ
8.62.2.19|Roya del perejil, Puccinia rubiginosa|=|PUCCRU
8.62.2.20|Roya negra del grosellero, Puccinia ribis|=|PUCCRI
8.62.2.21|Roya común del maíz, Puccinia sorghi|=|PUCCSO
8.62.2.22|Roya amarilla del trigo, Puccinia striiformis|=|PUCCST
8.62.2.23|Roya parda del trigo, Puccinia triticina|=|PUCCRT
8.62.2.24|Roya del tulipán, Puccinia tulipae|=|PUCCTU
8.62.3|Roya, Uromyces spp.|=|1UROMG
8.62.3.1|Roya de la judía, Uromyces appendiculatus|=|UROMAP
8.62.3.2|Roya de la remolacha, Uromyces betae|=|UROMBE
8.62.3.3|Roya del garbanzo, Uromyces ciceris-arietini|=|UROMCA
8.62.3.4|Roya del clavel, Uromyces dianthi|=|UROMDI
8.62.3.5|Roya del geranio, Uromyces geranii|=|UROMGE
8.62.3.6|Roya del guisante, Uromyces pisi|=|UROMPS
8.62.3.7|Roya de la alfalfa, Uromyces striatus|=|UROMST
8.62.3.8|Roya del trébol, Uromyces trifolii|=|UROMTR
8.62.3.9|Roya de la valeriana, Uromyces valerianae|=|UROMVA
8.62.3.10|Roya del haba, Uromyces viciae-fabae|=|UROMVF
8.63|Pucciniastraceae||1PUCIF
8.63.1|Naohidemyces spp.||1NAOHG
8.63.1.1|Roya del arándano, Naohidemyces vaccinii|=|NAHOVA
8.63.2|Pucciniastrum spp.||1PUCIG
8.63.2.1|Roya del frambueso, Pucciniastrum americanum|=|PUCIAM
8.63.2.2|Roya del cerezo, Pucciniastrum areolatum|=|PUCIAR
8.63.2.3|Roya de la hortensia, Pucciniastrum hydrangeae|=|PUCIHY
8.64|Pyriculariaceae||1PYRIF
8.64.1|Pyricularia spp.|Pyricularia spp. (género anamórfico)|1PYRIG
8.64.1.1|Piricularia del arroz, Pyricularia grisea|=|PYRIGR
8.64.1.2|Piricularia del arroz, Pyricularia oryzae|=|PYRIOR
8.65|Pythiaceae||1PYTHF
8.65.1|Pythium spp.||1PYTHG
8.65.1.1|Pitium, marchitez de la judía, Pythium aphanidermatum|=|PYTHAP
8.65.1.2|Pitium, mal de pie de la remolacha, Pythium betae|=|PYTHBE
8.65.1.3|Pitium, picado de la zanahoria, Pythium coloratum|=|PYTHCO
8.65.1.4|Pitium, pie pardo del trigo, Pythium graminicola|=|PYTHGR
8.65.1.5|Pitium, Pythium irregulare|=|PYTHIR
8.65.1.6|Pitium, podedumbre parda del cacahuete, Pythium myriotylum|=|PYTHMY
8.65.1.7|Pitium, podedumbre radicular de la col y la lechuga, Pythium polymastum|=|PYTPHM
8.65.1.8|Pitium, podedumbre radicular y del hipocótilo de las alubias, Pythium solare|=|PYTHSO
8.65.1.9|Pitium, traqueopitiosis de la lechuga, Pythium tracheiphilum|=|PYTHTR
8.66|Uropyxidaceae||1URPXF
8.66.1|Leucotelium spp.||1LCTLG
8.66.1.1|Roya del cerezo, Leucotelium cerasi|=|PUCCCE
8.66.2|Tranzschelia spp.||1TRANG
8.66.2.1|Roya del melocotón, Tranzschelia discolor|=|TRANDI
8.66.2.2|Roya del ciruelo, Tranzschelia pruni-spinosae|=|TRANPS
8.67|Rhytismataceae||1RHYTF
8.67.1|Lophodermium spp.||1LOPHG
8.67.1.1|Caída prematura de acículas del pino, Lophodermium seditiosum|=|LOPHSE
8.68|Rutstroemiaceae||1RUTSF
8.68.1|Mancha de dólar o esclerotinia del césped, Clarireedia homoeocarpa|=|SCLEHO
8.69|Saccotheciaceae||1SACTF
8.69.1|Aureobasidium spp.||1AUREG
8.69.1.1|Mancha foliar, antracnosis del maíz, Aureobasidium zeae|=|KABAZE
8.70|Saprolegniaceae||1SAPRF
8.70.1|Aphanomyces spp.||1APHAG
8.70.1.1|Pie negro, podredumbre negra de la remolacha, Aphanomyces cochlioides|=|APHACO
8.71|Sclerotiniaceae||1SCLEF
8.71.1|Botrytis spp.||1BOTRG
8.71.1.1|Podredumbre gris, Botrytis cinerea|=|BOTRCI
8.71.1.2|Mancha de chocolate de las habas, Botrytis fabae|=|BOTRFA
8.71.1.3|Podredumbre de la cebolla, Botryotinia squamosa|=|SCLESQ
8.71.2|Monilia, Monilinia spp.|=|1MONIG
8.71.3|Sclerotinia spp.||1SCLEG
8.71.3.1|Podredumbre de la lechuga, Sclerotinia minor|=|SCLEMI
8.71.3.2|Podredumbre blanca, Sclerotinia sclerotiorum|=|SCLESC
8.71.3.3|Mal del cuello de la alfalfa, Sclerotinia trifoliorum|=|SCLETR
8.71.4|Stromatinia spp.||1STMTG
8.71.4.1|Podredumbre blanca del ajo, Stromatinia cepivora|=|SCLOCE
8.72|Stereaceae||1STERF
8.72.1|Stereum spp.||1STERG
8.72.1.1|Yesca de la vid, Stereum hirsutum|=|STERHI
8.73|Streptomycetaceae||1STRMF
8.73.1|Streptomyces spp.||1STREG
8.74|Taphrinaceae||1TAPHF
8.74.1|Abolladura, lepra, Taphrina spp.|=|1TAPHG
8.74.1.1|Abolladura, lepra del melocotonero, Taphrina deformans|=|TAPHDE
8.74.1.2|Escoba de brujas de la encina, Taphrina kruchii|=|TAPHSP
8.74.1.3|Ciruelas del diablo, lepra del ciruelo, Taphrina pruni|=|TAPHPR
8.74.1.4|Lepra del cerezo, Taphrina wiesneri|=|TAPHWI
8.75|Tilletiaceae||1TILLF
8.75.1|Caries, Tilletia spp.|=|1TILLG
8.75.1.1|Caries, Tilletia caries|=|TILLCA
8.75.1.2|Caries, Tilletia controversa|=|TILLCO
8.75.1.3|Caries, Tilletia laevis|=|TILLFO
8.76|Togniniaceae||1TOGNF
8.76.1|Enfermedad de Petri, Phaeoacremonium minimum|=|TOGNMI
8.77|Trichocomaceae||1TRCMF
8.77.1|Aspergilus, Aspergillus spp.|=|1ASPEG
8.77.2|Penicilium, Penicillium spp.|=|1PENIG
8.78|Typhulaceae||1TYPHF
8.78.1|Typhula spp.||1TYPHG
8.78.1.1|Moho, tífula de los cereales, Typhula incarnata|=|TYPHIN
8.79|Urocystidaceae||1URCYF
8.79.1|Urocystis spp.||1UROCG
8.79.1.1|Tizón del puerro, Urocystis magica|=|UROCCE
8.79.1.2|Carbón del tallo del centeno, Urocystis occulta|=|UROCOC
8.80|Urophlyctidaceae||1UROPF
8.80.1|Urophlyctis spp.||1UROPG
8.80.1.1|Lepra de la remolacha, Urophlyctis leproides|=|UROPLE
8.81|Ustilaginaceae||1USTIF
8.81.1|Carbón, Ustilago spp.|=|1USTIG
8.81.1.1|Carbón desnudo de la avena, Ustilago avenae|=|USTIAV
8.81.1.2|Carbón vestido de la cebada, Ustilago hordei|=|USTIHO
8.81.1.3|Carbón común del maíz, Ustilago maydis|=|USTIMA
8.81.1.4|Carbón desnudo, Ustilago nuda|=|USTINH
8.81.1.5|Carbón desnudo, Ustilago tritici|=|USTINT
8.81.2|Sporisorium spp.||1SPSRG
8.81.2.1|Carbón de la espiga del maíz, Sporisorium reilianum|=|SPHTRE
8.82|Valsaceae||1VALSF
8.82.1|Apiognomonia spp.||1APIGG
8.82.1.1|Gnomonia del cerezo, Apiognomonia erythrostoma|=|GNOMER
8.82.1.2|Antracnosis del plátano de paseo, Apiognomonia platani|=|APIGVE
8.82.2|Ophiognomonia spp.||1OPHGG
8.82.2.1|Antracnosis del nogal, Ophiognomonia leptostyla|=|GNOMLE
8.83|Venturiaceae||1VENTF
8.83.1|Venturia spp.||1VENTG
8.83.1.1|Moteado del melocotonero, Venturia carpophila|=|VENTCA
8.83.1.2|Moteado, cribado del cerezo,Venturia cerasi|=|VENTCE
8.83.1.3|Moteado o roña del manzano, Venturia inaequalis|=|VENTIN
8.83.1.4|Repilo del olivo, Venturia oleaginea|=|CYCLOL
8.83.1.5|Moteado o roña del peral, Venturia pyrina|=|VENTPI
8.84|Xylariaceae||1XYLAF
8.84.1|Biscogniauxia spp.||1BISCG
8.84.1.1|Placa carbonosa del alcornoque, Biscogniauxia mediterranea|=|HYPOME
8.84.2|Rosellinia spp.||1ROSLG
8.84.2.1|Podredumbre de raíz, Rosellinia necatrix|=|ROSLNE
9|Bacteriosis|Bacteria|1BACTK
9.1|Desinfección de sustratos (bacteriosis)|Bacteria|1BACTK
9.2|Enfermedades post-cosecha (bacteriosis)|Bacteria|1BACTK
9.3|Agrobacterium spp.||1AGRBG
9.3.1|Tumor del cuello, Agrobacterium tumefaciens|=|AGRBTU
9.4|Clavibacter spp.||1CLAVG
9.4.1|Chancro bacteriano del tomate, Clavibacter michiganensis subsp.michiganensis|=|CORBMI
9.4.2|Podredumbre anular de la patata, Clavibacter sepedonicus|=|CORBSE
9.5|Marchitez bacteriana de la judía, Curtobacterium flaccumfaciens pv. flaccumfaciens|=|CORBFL
9.6|Dickeya spp.||1DICKG
9.6.1|Podredumbre bacteriana del tallo del maíz, Dickeya zeae|=|ERWIZE
9.7|Erwinia spp.||1ERWIG
9.7.1|Fuego bacteriano de las rosáceas, Erwinia amylovora|=|ERWIAM
9.7.2|Erwinia persicina||ERWIPE
9.8|Podredumbre blanda, Pectobacterium carotovorum|=|ERWICA
9.9|Pseudomonas spp.||1PSDMG
9.9.1|Bacteria marginal, corazón negro de la endibia, Pseudomonas cichorii|=|PSDMCI
9.9.2|Tuberculosis del olivo, Pseudomonas savastanoi pv. savastanoi|=|PSDMSA
9.9.3|Pseudomonas syringae||PSDMSX
9.9.4|Mancha bacteriana de las setas, Pseudomonas tolaasii|=|PSDMTL
9.9.5|Pseudomonas viridiflava||PSDMVF
9.10|Ralstonia spp.||1RALSG
9.10.1|Podredumbre parda de la patata, Ralstonia solanacearum|=|RALSSO
9.11|Xanthomonas spp.||1XANTG
9.11.1|Podredumbre bacteriana del avellano, Xanthomonas arboricola pv. corylina|=|XANTCY
9.11.2|Podredumbre bacteriana del nogal, Xanthomonas arboricola pv. juglandis|=|XANTJU
9.11.3|Mancha bacteriana de los frutales de hueso y del almendro, Xanthomonas arboricola pv. pruni|=|XANTPR
9.11.4|Podredumbre negra de las crucíferas, Xanthomonas campestris pv. campestris|=|XANTCA
9.11.5|Quema bacteriana de la judía, Xanthomonas phaseoli pv. phaseoli|=|XANTPH
9.11.6|Mancha aceitosa del fresal, Xanthomonas fragariae|=|XANTFR
9.11.7|Mancha bacteriana del tomate, Xanthomonas vesicatoria|=|XANTKM
9.12|Xylella spp.||1XYLEG
9.12.1|Xylella fastidiosa||XYLEFA
9.13|Xylophilus spp.||1XLPHG
9.13.1|Necrosis bacteriana de la vid, Xylophilus ampelinus|=|XANTAM
10|Virus y fitoplasmas|Viruses and phyoplasmas|1VIUUD
10.1|Virus del mosaico del pepino|Cucumber mosaic virus (CMV)|CMV000
11|Nematodos|Nematoda|1NEMAP
11.1|Aphelenchoides spp.||1APLOG
11.2|Nematodos del quiste de la patata, Globodera spp.|=|1GLOBG
11.3|Nematodo de la madera del pino, Bursaphelenchus xylophilus|=|BURSXY
11.4|Ditylenchus spp.||1DITYG
11.5|Helicotylenchus spp.||1HELIG
11.6|Nematodos del quiste, Heterodera spp.|=|1HETDG
11.7|Nematodos de los nódulos, Meloidogyne spp.|=|1MELGG
11.8|Pratylenchus spp.||1PRATG
11.9|Rhabditis spp.||1RHATG
11.10|Nematodo de los cítricos, Tylenchulus semipenetrans|=|TYLESE
11.11|Xiphinema spp.||1XIPHG
12|Reguladores de crecimiento|Plant growth regulator|3PGRST
12.1|Estimulación actividad vegetativa|PGR growth stimulation|3PGWST
12.2|Disminución crecimiento vegetativo|PGR growth reduction|3PGWRT
12.3|Incremento producción|Increase of yield|YERTR
12.4|Estimulación floración|PGR flower stimulation|3PFWST
12.5|Inhibición floración|PGR flowering inhibition|3PFWIT
12.6|Aclareo floración|PGR flower drop stimulation|3PFDST
12.7|Aumento de cuajado|PGR fruit set stimulation|3PUSST
12.8|Inhibición caída de frutos|Fruit drop inhibition|3PUDIT
12.9|Aclareo frutos|PGR fruit drop stimulation|3PUDST
12.10|Adelanto maduración del cultivo|PGR fruit ripening stimulation|3PURST
12.11|Retraso maduración del cultivo|PGR fruit ripening inhibition|3PURIT
12.12|Adelanto apertura cápsulas|PGR cotton ripening stimulation|3PURST
12.13|Estimulación abcisión del pedúnculo|PGR fruit drop stimulation|3PUDST
12.14|Retraso maduración en productos recolectados|PGR inhibition of premature fruit ripening|3PIPFT
12.15|Inducción de maduración en productos recolectados|Increase of fruit-ripening|YREIF
12.16|Mejora de calidad de fruto|PGR fruit quality improvement|3PUQIT
12.17|Homogeneización maduración|PGR fruit quality improvement, ripening homogeneity|3PUQIT
12.18|Homogeneización tamaño frutos|PGR fruit quality improvement, fruit homogeneity|3PUQIT
12.19|Aumento peso del fruto|PGR fruit quality improvement, weight|3PUQIT
12.20|Incremento tamaño cápsula|PGR fruit quality improvement, cotton boll size|3PUQIT
12.21|Alargamiento de la uva|PGR fruit quality improvement, grapes length increase|3PUQIT
12.22|Inducción alargamiento del racimo|PGR fruit quality improvement, grapes bunch length increase|3PUQIT
12.23|Aumento de brillo|PGR fruit quality improvement, brightness|3PUQIT
12.24|Mantenimiento acidez de frutos|PGR fruit quality improvement, acidity|3PUQIT
12.25|Mantenimiento firmeza de frutos|PGR fruit quality improvement, consistency|3PUQIT
12.26|Mantenimiento frescura de frutos|PGR fruit quality improvement, freshness|3PUQIT
12.27|Mejora consistencia piel|PGR fruit quality improvement, peel consistency|3PUQIT
12.28|Reducción del escaldado|Chilling injury reduction|
12.29|Reducir russeting|Russeting reduction|3PIRUT
12.30|Inhibición brotación|PGR sprout inhibition|3PSPIT
12.31|Inhibición de brotes axilares en tabaco|PGR branching inhibition, tobacco|3PBRIT
12.32|Supresión de rebrotes / varetas|Kill of suckers|YEXST
12.33|Reducción tamaño de brotes|PGR stalk length reduction|3PSLRT
12.34|Inducción enraizamiento|PGR root growth estimulation|3PRGST
12.35|Reducción choque transplante|Avoid transplant damage|
12.36|Reducción efecto de heladas|PGR winter hardiness|3PWIHT
12.37|Reducción encamado fisiológico|PGR prevention of lodging|3PPLOT
12.38|Prevención desecación planta|Avoid plant desiccation|
12.39|Desecante del cultivo|PGR desiccant|3PDEST
13|Cicatrización heridas|Treatment of wounds|3WOUNO
13.1|Cicatrización heridas de granizo|Hail injury treatment|MEHAIL
13.2|Cicatrización heridas de injerto|Treatment of graft wounds|3WOUNO
13.3|Cicatrización heridas de poda|Treatment of pruning wounds|3WOUNO
13.4|Cicatrización heridas de recolección|Treatment of harvesting wounds|3WOUNO
14|Coadyuvante|Coadjuvant|
15|Diluyente|Diluent|
16|Mojante|Wetting|
17|Repelente de fauna silvestre|Wild vertebrate animals repellent|
18|Roedores|Rodents|AADDXX
18.1|Topillos, Microtus spp.|=|1MICRG
18.2|Rata topera, Arvicola terrestris|=|ARVCTE
18.3|Ratón doméstico, Mus musculus|=|MUSXMU
18.4|Topillos, Pitymys spp.|=|1PITMG
18.5|Ratas, Rattus spp.|=|1RATTG
19|Topos, Talpa europaea|=|TALPEU`;

/* Cómo se dice aquí → código EPPO de la lista. Con tercer dato, la variedad o el tipo que conviene no perder */
const ALIAS = {
  cultivo: [['pomelo', 'CIDPA'], ['toronja', 'CIDPA'], ['nectarino|nectarina', 'PRNPS', 'Nectarino'], ['paraguayo|chato', 'PRNPS', 'Paraguayo'], ['platerina', 'PRNPS', 'Platerina'], ['melocoton', 'PRNPS'], ['clementino|clementina', 'CIDRE', 'Clementina'], ['satsuma', 'CIDRE', 'Satsuma'], ['mandarina|mandarino hibrido', 'CIDRE'], ['naranja', 'CIDSI'], ['limon', 'CIDLI'], ['limero', 'CIDAF'],
    ['ov|olivar|oliva', 'OLVEU'], ['vina|vinedo|parra|vi', 'VITVI'], ['uva de mesa|parral', '1.1.2.7.1'], ['uva de vinificacion', '1.1.2.7.2'], ['almendra', 'PRNDU'], ['albaricoque', 'PRNAR'], ['ciruela', 'PRNDO'], ['cereza', 'PRNAV'], ['pistacho', 'PIAVE'], ['kaki|persimon', 'DOSKA'], ['granada', 'PUNGR'], ['higo|breva', 'FIUCA'], ['nuez', 'IUGRE'], ['manzana', 'MABSD'], ['pera', 'PYUCO'], ['barbecho tradicional|barbecho', '3BARFO']],
  plaga: [['piojo', '1DIASF'], ['cochinilla', '1COCCF'], ['acaro', '1ACARO'], ['arana roja', '1TETRG'], ['arana', '1TETRG'], ['pulgon', '1APHIF'], ['mosca blanca', '1ALEYF'], ['trip', '1THRIF'], ['glifode|glyphode|margaronia|polilla del jazmin', 'PALPUN'], ['xantomona|xanthomona|xantomonas', '1XANTG'], ['mancha bacteriana', 'XANTPR'], ['prays del limonero|polilla del limonero|polilla de los citricos', 'PRAYCI'], ['prays del olivo|polilla del olivo', 'PRAYOL'], ['ceratitis|mosca mediterranea', 'CERTCA'], ['minador de los citricos|minador', 'PHYNCI'], ['cotonet de sudafrica|cotonet africano', 'DLTCAB'], ['gusano cabezudo|capnodi', 'CAPNTE'], ['anarsia', 'ANARLI'], ['grafolita', 'LASPMO'], ['lepra del melocotonero|abolladura del melocotonero', 'TAPHDE'], ['avispilla', 'EURTAM'], ['monosteira|tigre del almendro|tigre', 'MONSUN'], ['oidio', '1ERYSF'], ['roya', '1PUCCF'], ['botriti|botrytis', 'BOTRCI'], ['gomosis|aguado|phytophthora de los citricos', 'PHYTCO'], ['repilo', 'CYCLOL'], ['negrilla|fumagina', '1CAPDG'], ['mosca del olivo', 'DACUOL'], ['mala hierba|hierba|maleza|adventicia', '3WEEDT'], ['hoja ancha|dicotiledonea', '3DICOT'], ['hoja estrecha|graminea|monocotiledonea', '3MNCOT'], ['topillo', '1MICRG']],
};
/* La misma palabra no es lo mismo en todos los cultivos: [palabra, cultivos (EPPO), plaga (EPPO)] */
const SEGUN = [['barrenillo', ['PRNDU'], 'SCOLAM'], ['barrenillo', ['OLVEU'], 'PHLBOL'], ['xantomona|xanthomona', ['PRNDU', 'PRNPS', 'PRNAR', 'PRNDO', 'PRNAV'], 'XANTPR'], ['pulgon negro', ['PRNPS'], 'ANURPN'], ['pulgon verde', ['PRNPS'], 'MYZUPE'], ['prays|polilla', ['CIDLI', 'CIDSI', 'CIDPA', 'CIDRE', 'CIDAF'], 'PRAYCI'], ['prays|polilla', ['OLVEU'], 'PRAYOL'], ['oidio', ['VITVI'], 'UNCINE'], ['mildiu', ['VITVI'], 'PLASVI'], ['abolladura|lepra', ['PRNPS'], 'TAPHDE'], ['arana roja', ['PRNPS', 'PRNAR', 'PRNDO', 'PRNDU', 'MABSD', 'PYUCO'], 'METTUL'], ['acaro rojo|arana roja', ['CIDLI', 'CIDSI', 'CIDPA', 'CIDRE', 'CIDAF'], 'METTCI']];
/* Palabras del nombre oficial que lo ponen antes en la búsqueda según el cultivo */
const DEL = [[/^CID|^1CID/, /citric|limon|naranj|mandarin/], [/^OLV/, /oliv/], [/^PRNDU/, /almendr|hueso/], [/^PRN/, /melocoton|albaricoq|ciruel|cerez|hueso|frutales/], [/^VIT/, /\bvid\b|racimo/], [/^MAB|^PYU/, /manzan|peral|pepita|frutales/]];
/* Lo que se ofrece antes de haber anotado nada */
const HABITUALES = { cultivo: ['CIDLI', 'CIDPA', 'CIDSI', 'CIDRE', 'PRNDU', 'OLVEU', 'PRNAR', 'PRNPS'], plaga: ['ASPDNE', 'EUTEOR', 'AONDAU', 'PALPUN', '1MONIG', 'STIGCA', 'SCOLAM', 'CERTCA'], hierba: ['3WEEDT', '3ANDIT', '1CNDG', '1CYPG', 'CYNDA', '1MALG'] };

const plano = (s) => String(s ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/\s+/g, ' ').trim();
/* Sin tildes, sin signos y en singular: «Pulgones» y «pulgón» dan lo mismo */
const raiz1 = (w) => (w.length > 5 ? w.replace(/([nrldz])es$/, '$1') : w).replace(/(.{2,})s$/, '$1');
const clave = (s) => plano(s).replace(/[^a-z0-9ñ]+/g, ' ').trim().split(' ').map(raiz1).join(' ');

function preparar(tipo, txt) {
  const xs = txt.split('\n').map((l, i) => { const [cod, nombre, l0, eppo] = l.split('|'); const latin = l0 === '=' ? nombre.slice(nombre.lastIndexOf(',') + 1) : l0; return { tipo, i, cod, nombre, latin: latin.trim(), eppo, corto: '', k: '' }; });
  const exacto = new Map(), porEppo = new Map(), porCod = new Map(), corto = new Map(), dudoso = new Set();
  for (const e of xs) {
    const lb = e.latin.split(' (')[0], n = lb ? e.nombre.indexOf(lb) : -1; e.corto = tipo === 'cultivo' ? e.nombre.replace(/\s*\(.*\)\s*$/, '') : n > 0 ? (e.nombre.slice(0, n).replace(/[,\s]+$/, '') + e.nombre.slice(n + (e.nombre.startsWith(e.latin, n) ? e.latin : lb).length)).trim() : e.nombre;
    e.k = ' ' + clave([e.nombre, e.latin].join(' ')); e.clase = tipo === 'cultivo' ? '' : claseDe(e.cod);
    if (!exacto.has(plano(e.nombre))) exacto.set(plano(e.nombre), e);
    porCod.set(e.cod, e); if (e.eppo && !e.eppo.includes(',') && !porEppo.has(e.eppo)) porEppo.set(e.eppo, e);
  }
  for (const e of xs) { // «Cribado, perdigonado, Wilsonomyces…»: vale cualquiera de los nombres, si no es también de otra
    if (e.eppo.includes(',') && tipo === 'cultivo') continue;
    for (const n of new Set([e.corto, e.latin, e.nombre, ...e.corto.split(/,| u | o /)].map(clave))) { if (!n || n.length < 3) continue; const y = corto.get(n); if (y && y !== e && !(y.eppo && y.eppo === e.eppo)) { if (y.kc !== n && clave(e.nombre) === n) corto.set(n, e); else if (clave(y.nombre) !== n) dudoso.add(n); } else if (!y) corto.set(n, e); }
  }
  for (const n of dudoso) corto.delete(n);
  const alias = new Map(); for (const [ns, c, v] of ALIAS[tipo]) for (const n of ns.split('|')) { const e = porEppo.get(c) || porCod.get(c); if (e) alias.set(clave(n), { e, v: v || '' }); }
  return { xs, exacto, porEppo, porCod, corto, alias };
}
/* Tipo de problema, como en el desplegable del Excel del MAPA */
function claseDe(cod) { const g = +cod.split('.')[0]; return g <= 5 ? 'Mala hierba' : g === 6 || g === 7 || g === 11 || g === 18 || g === 19 ? 'Plaga' : g <= 10 ? 'Enfermedad' : 'Otros'; }

const B = { cultivo: preparar('cultivo', CULTIVOS), plaga: preparar('plaga', PLAGAS) };
const eppo1 = (e) => (e ? e.eppo.split(', ')[0] : '');

/* Un solo nombre → { e, exacto, v }. exacto = escrito como en la lista. null si no se sabe cuál es */
function de(tipo, txt, cultivo) {
  const b = B[tipo], p = plano(txt); if (!p) return null;
  let e = b.exacto.get(p); if (e) return { e, exacto: true, v: '' };
  const k = clave(txt);
  if (tipo === 'plaga' && cultivo) { const cs = codigos('cultivo', cultivo); for (const [ns, cu, c] of SEGUN) if (ns.split('|').includes(k) && cs.length && cs.every((x) => cu.includes(x)) && b.porEppo.has(c)) return { e: b.porEppo.get(c), exacto: false, v: '' }; }
  const a = b.alias.get(k); if (a) return { e: a.e, exacto: false, v: a.v };
  e = b.corto.get(k) || b.porEppo.get(String(txt).trim().toUpperCase()); if (e) return { e, exacto: false, v: '' };
  if (tipo === 'cultivo') { // «Limonero Fino 49»: el cultivo y lo demás, que es la variedad
    const w = String(txt).trim().split(' '); if (w.length > 1) { const k1 = clave(w[0]), y = b.alias.get(k1) || (b.corto.has(k1) ? { e: b.corto.get(k1), v: '' } : null); if (y) return { e: y.e, exacto: false, v: [y.v, w.slice(1).join(' ')].filter(Boolean).join(' ') }; }
  }
  return null;
}
/* Un texto con uno o varios nombres → [{ txt, e, exacto, v, otros }]. Lo guardado va separado por «;»; lo escrito a mano, como sea */
const memo = new Map();
function separar(tipo, texto, cultivo) {
  const t = String(texto ?? '').trim(); if (!t) return [];
  const mk = [tipo, t, cultivo || ''].join('\u0001'); if (memo.has(mk)) return memo.get(mk);
  const o = [], pon = (x) => { if (!o.some((y) => (x.e ? y.e === x.e && y.v === x.v : !y.e && plano(y.txt) === plano(x.txt)))) o.push(x); };
  for (const parte of t.split(';').map((x) => x.trim()).filter(Boolean)) {
    if (/^otros:/i.test(parte)) { pon({ txt: parte, e: null, exacto: true, v: '', otros: true }); continue; }
    const d = de(tipo, parte, cultivo); if (d && !(d.v && /(^|\s)(y|e)\s|[,/+]/.test(d.v))) { pon({ txt: parte, ...d }); continue; }
    const ts = parte.split(/\s*[,/+·]\s*|\s+(?:y|e)\s+/i).map((x) => x.trim()).filter(Boolean);
    for (let i = 0; i < ts.length;) {
      let j = ts.length, y = null; for (; j > i; j--) { const s = ts.slice(i, j).join(', '); y = de(tipo, s, cultivo); if (y && (j === i + 1 || y.exacto)) { pon({ txt: s, ...y }); break; } y = null; }
      if (y) i = j; else { const u = o[o.length - 1]; if (tipo === 'cultivo' && u && u.e && !u.exacto && i) u.v = [u.v, ts[i]].filter(Boolean).join(' y '); else pon({ txt: ts[i], e: null, exacto: false, v: '' }); i++; }
    }
  }
  if (o.length > 1 && !o.some((x) => x.e || x.otros)) o.splice(0, o.length, { txt: t, e: null, exacto: false, v: '' });
  if (memo.size > 4000) memo.clear(); memo.set(mk, o); return o;
}
/* Para saber si dos textos hablan de lo mismo: por código, no por cómo está escrito */
function codigos(tipo, txt, cultivo) { return separar(tipo, txt, cultivo).map((x) => (x.e ? eppo1(x.e) || x.e.cod : clave(x.txt))); }
const mismo = (tipo, a, b) => { if (plano(a) === plano(b)) return true; const y = codigos(tipo, b); return codigos(tipo, a).some((x) => y.includes(x)); };

/* Búsqueda por nombre común, científico, código EPPO o como se dice aquí. hierba: true solo malas hierbas; false, todo lo demás */
function buscar(tipo, q, { cultivo = '', hierba = null, max = 10 } = {}) {
  const k = clave(q), ws = k.split(' ').filter(Boolean); if (k.length < 2) return [];
  const b = B[tipo], cs = codigos('cultivo', cultivo), del = tipo === 'plaga' ? DEL.filter(([c]) => cs.some((x) => c.test(x))).map(([, r]) => r) : [], d = de(tipo, q, cultivo), up = String(q).trim().toUpperCase();
  const alias = new Set([...b.alias].filter(([n]) => n.startsWith(k)).map(([, a]) => a.e)), vale = (e) => tipo === 'cultivo' || hierba === null || (e.clase === 'Mala hierba') === hierba, o = [];
  for (const e of b.xs) {
    if (!vale(e)) continue; const ep = up.length > 2 && e.eppo.split(', ').some((c) => c.startsWith(up)), si = ws.every((w) => e.k.includes(w)); if (!si && !ep && !alias.has(e) && !(d && d.e === e)) continue;
    let p = 50; if (d && d.e === e) p = 0; else if (alias.has(e)) p = 8; else if (ep) p = 10; else if (e.k.startsWith(' ' + k)) p = 20; else if (ws.every((w) => e.k.includes(' ' + w))) p = 30;
    if (del.some((r) => r.test(plano(e.nombre)))) p -= 15; if (tipo === 'cultivo' && !e.cod.startsWith('1.1.2')) p += 6; if (e.eppo && (tipo === 'cultivo' ? HABITUALES.cultivo : HABITUALES.plaga).includes(e.eppo)) p -= 12; o.push([p, e]);
  }
  return o.sort((x, y) => x[0] - y[0] || x[1].nombre.length - y[1].nombre.length || x[1].i - y[1].i).slice(0, max).map((x) => x[1]);
}
const habituales = (que) => HABITUALES[que].map((c) => B[que === 'cultivo' ? 'cultivo' : 'plaga'].porEppo.get(c)).filter(Boolean);
/* Lo guardado con los nombres de la lista, separado por «;». Lo que no se reconoce se queda como estaba */
const oficial = (tipo, txt, cultivo) => separar(tipo, txt, cultivo).map((x) => (x.e ? x.e.nombre : x.txt)).filter((x, i, a) => a.indexOf(x) === i).join('; ');
const corto = (tipo, txt, cultivo) => { const xs = separar(tipo, txt, cultivo); return xs.length ? xs.map((x) => (x.e ? x.e.corto : x.txt)).filter((x, i, a) => a.indexOf(x) === i).join(' · ') : ''; };
const eppos = (tipo, txt, cultivo) => [...new Set(separar(tipo, txt, cultivo).map((x) => (x.e ? x.e.eppo : '')).filter(Boolean))].join('; ');
const clases = (txt, cultivo) => [...new Set(separar('plaga', txt, cultivo).map((x) => (x.e ? x.e.clase : x.otros ? 'Otros' : '')).filter(Boolean))].join('; ');
/* ¿Queda algo sin nombre de la lista? «Otros: …» está puesto a propósito y vale */
const dudas = (tipo, txt, cultivo) => separar(tipo, txt, cultivo).filter((x) => !x.e && !x.otros).map((x) => x.txt);
const NOM = { FECHA, de, separar, buscar, habituales, oficial, corto, eppos, eppo1, clases, dudas, mismo, codigos, lista: (t) => B[t].xs, porEppo: (t, c) => B[t].porEppo.get(c) || null };
raiz.NOM = NOM; if (typeof module !== 'undefined' && module.exports) module.exports = NOM;
})(typeof window !== 'undefined' ? window : globalThis);
