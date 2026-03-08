export interface Pueblo {
  id: number;
  nombre: string;
  departamento: 'Antioquia' | 'Boyacá' | 'Bolívar' | 'Santander' | 'Caldas' | 'Quindío' | 'Risaralda';
  clima: string;
  atractivo: string;
  imagen: string;
  descripcion: string;
}

export const pueblos: Pueblo[] = [
  { 
    id: 1, 
    nombre: "Guatapé", 
    departamento: 'Antioquia', 
    clima: "Templado", 
    atractivo: "Piedra del Peñol",
    imagen: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/32/80/2d/08/caption.jpg?w=1200&h=-1&s=1",
    descripcion: "Guatapé, situado en Antioquia a 75 km de Medellín, es conocido como el 'pueblo más colorido de Colombia' por sus fachadas decoradas con zócalos artesanales. Famoso por el inmenso embalse artificial y la icónica Piedra del Peñol.",
  },
  { 
    id: 2, 
    nombre: "Santa Fe de Antioquia", 
    departamento: 'Antioquia', 
    clima: "Cálido", 
    atractivo: "Puente de Occidente", 
    imagen: "https://upload.wikimedia.org/wikipedia/commons/0/03/SFDA_4.jpg", 
    descripcion: "Fundada en 1541, es una joya colonial conocida como la 'Ciudad Madre'. Destaca por sus calles empedradas, casas blancas y el icónico Puente de Occidente. Es un destino histórico fundamental de la región andaluza antioqueña." 
  },
  { 
    id: 3, 
    nombre: "Jardín", 
    departamento: 'Antioquia', 
    clima: "Templado", 
    atractivo: "Plaza Principal", 
    imagen: "https://www.triviantes.com/wp-content/uploads/2021/03/iglesia-jardin-1200x900.jpg", 
    descripcion: "Pintoresco municipio del suroeste antioqueño, nombrado Monumento Nacional. Se caracteriza por su arquitectura colonial colorida, la Basílica de la Inmaculada Concepción y atractivos como la 'Garrucha' artesanal." 
  },
  { 
    id: 4, 
    nombre: "Villa de Leyva", 
    departamento: 'Boyacá', 
    clima: "Frío", 
    atractivo: "Plaza Mayor", 
    imagen: "https://media.traveler.es/photos/61376cd8d7c7024f9175e98b/master/w_1600%2Cc_limit/139213.jpg", 
    descripcion: "Famosa por su arquitectura colonial y una de las plazas mayores más grandes de América Latina (14,000 m²). Ofrece desde hallazgos paleontológicos en el Museo del Fósil hasta la mística de los Pozos Azules." 
  },
  { 
    id: 5, 
    nombre: "Monguí", 
    departamento: 'Boyacá', 
    clima: "Frío", 
    atractivo: "Puente de Calicanto", 
    imagen: "https://imagescdn.citix.com.co/citix/production/media/media/c362036d177690ce402e3f0626a1b08f.jpg", 
    descripcion: "Reconocido como uno de los pueblos más bonitos de Colombia. Destaca por su arquitectura colonial, el histórico Puente de Calicanto y su famosa tradición artesanal de fabricación manual de balones de fútbol." 
  },
  { 
    id: 6, 
    nombre: "Paipa", 
    departamento: 'Boyacá', 
    clima: "Frío", 
    atractivo: "Lago Sochagota", 
    imagen: "https://cdn.baquianos.com/img/blog/2020/29/paipa-x7lx640.jpg", 
    descripcion: "La 'Capital Turística de Boyacá' destaca por sus aguas termales medicinales, el Lago Sochagota y el Pantano de Vargas. Es un centro de salud, historia y gastronomía famosa por su queso Paipa." 
  },
  { 
    id: 7, 
    nombre: "Mompox", 
    departamento: 'Bolívar', 
    clima: "Cálido", 
    atractivo: "Iglesia de Santa Bárbara", 
    imagen: "https://cdn.baquianos.com/img/blog/2021/18/-89xx640.jpg", 
    descripcion: "Patrimonio de la Humanidad por la UNESCO. Detenida en el tiempo a orillas del río Magdalena, destaca por su arquitectura colonial, su tradición de orfebrería en filigrana y su ambiente cultural único." 
  },
  { 
    id: 8, 
    nombre: "San Jacinto", 
    departamento: 'Bolívar', 
    clima: "Cálido", 
    atractivo: "Artesanías", 
    imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTatol7nFN5JPIjDqnz69j7maK94OJHlSAk3A&s", 
    descripcion: "Cuna de gaiteros y tejedores. Es famoso mundialmente por sus hamacas artesanales y su herencia cultural arraigada en los Montes de María." 
  },
  { 
    id: 9, 
    nombre: "Palenque", 
    departamento: 'Bolívar', 
    clima: "Cálido", 
    atractivo: "Cultura Afro", 
    imagen: "https://turismo.encolombia.com/wp-content/uploads/2019/11/San-Basilio-de-Palenque.jpeg", 
    descripcion: "San Basilio de Palenque es el primer pueblo libre de América. Conserva su lengua criolla, su música de tambores y rituales ancestrales, siendo Patrimonio Cultural e Inmaterial de la Humanidad." 
  },
  { 
    id: 10, 
    nombre: "Barichara", 
    departamento: 'Santander', 
    clima: "Templado", 
    atractivo: "Parque Principal", 
    imagen: "https://images.mnstatic.com/b1/c6/b1c6dee81de57c3058243eb226cfc9ab.jpg", 
    descripcion: "El 'lugar de descanso' en lengua chibcha. Famoso por su arquitectura de tapia pisada en piedra amarilla, el mirador del Salto del Mico y por ser considerado el pueblo más lindo de Colombia." 
  },
  { 
    id: 11, 
    nombre: "San Gil", 
    departamento: 'Santander', 
    clima: "Cálido", 
    atractivo: "Parque el Gallineral", 
    imagen: "https://elfrente.com.co/content/images/2025/03/1-44.jpg", 
    descripcion: "Capital de los deportes de aventura. Ofrece rafting en el río Fonce, parapente y el Parque Natural El Gallineral, un ecosistema andino único con árboles cubiertos de musgo centenario." 
  },
  { 
    id: 12, 
    nombre: "Girón", 
    departamento: 'Santander', 
    clima: "Cálido", 
    atractivo: "Arquitectura Colonial", 
    imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5rkILMJ6RcFpSCcFilx0deF0vMcKjXDY9EA&s", 
    descripcion: "La 'Ciudad Blanca'. Monumento Nacional desde 1959, destaca por sus casas de tapia pisada, calles empedradas y la Basílica Menor San Juan Bautista, conservando el espíritu del siglo XVII." 
  },
  { 
    id: 13, 
    nombre: "Manizales", 
    departamento: 'Caldas', 
    clima: "Frío", 
    atractivo: "Catedral", 
    imagen: "https://elturismoencolombia.com/wp-content/uploads/2023/08/Catedral-basilica-de-Nuestra-Senora-del-Rosario-de-Manizales.jpg", 
    descripcion: "La 'Ciudad de las Puertas Abiertas'. Capital cafetera situada a 2.153 m.s.n.m., famosa por su topografía accidentada, su Catedral Basílica gótica y el Festival Internacional de Teatro." 
  },
  { 
    id: 14, 
    nombre: "Salamina", 
    departamento: 'Caldas', 
    clima: "Templado", 
    atractivo: "Arquitectura Paisa", 
    imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSvploPzCMRYCwkubU_F0wH8N3YembCjYTxJA&s", 
    descripcion: "La 'Ciudad Luz' de Caldas. Pueblo Patrimonio con balcones de madera tallada y hogar del Valle de la Samaria, un bosque majestuoso de palmas de cera en la cordillera central." 
  },
  { 
    id: 15, 
    nombre: "Chinchiná", 
    departamento: 'Caldas', 
    clima: "Templado", 
    atractivo: "Paisaje Cafetero", 
    imagen: "https://i.ytimg.com/vi/95hgvNmmPa4/maxresdefault.jpg", 
    descripcion: "Corazón cafetero de Colombia y hogar de la taza de café más grande del mundo. Es sede de Cenicafé y pionero en la industria hidroeléctrica del país." 
  },
  { 
    id: 16, 
    nombre: "Salento", 
    departamento: 'Quindío', 
    clima: "Templado", 
    atractivo: "Valle del Cocora", 
    imagen: "https://imagescdn.citix.com.co/citix/production/media/media/37ae2893adedbeb57cf74969058f00e6.jpg", 
    descripcion: "El municipio más antiguo del Quindío. Famoso por su arquitectura colorida de colonización antioqueña y por ser la puerta de entrada al espectacular Valle del Cocora y sus palmas de cera." 
  },
  { 
    id: 17, 
    nombre: "Filandia", 
    departamento: 'Quindío', 
    clima: "Templado", 
    atractivo: "Mirador Colina Iluminada", 
    imagen: "https://hotelmocawaresort.com/wp-content/uploads/2024/12/filandia-quindio-hotel-mocawa-resort-2.webp", 
    descripcion: "La 'Hija de los Andes'. Destaca por su arquitectura tradicional, la artesanía en cestería y el Mirador Colina Iluminada, con una panorámica excepcional del Eje Cafetero." 
  },
  { 
    id: 18, 
    nombre: "Pijao", 
    departamento: 'Quindío', 
    clima: "Templado", 
    atractivo: "Arquitectura Tradicional", 
    imagen: "https://mytriptocolombia.com/wp-content/uploads/2022/09/que-faire-a-pijao-village-region-du-cafe-visiter-pijao-4.jpg.webp", 
    descripcion: "El primer 'pueblo sin prisa' de Latinoamérica. Se enfoca en la sostenibilidad, la protección de su arquitectura de bahareque y la tradición cafetera auténtica." 
  },
  { 
    id: 19, 
    nombre: "Pereira", 
    departamento: 'Risaralda', 
    clima: "Templado", 
    atractivo: "Parque del Café", 
    imagen: "https://www.semana.com/resizer/FMwD006VZT9DmxOhvLb_aIDHats=/arc-anglerfish-arc2-prod-semana/public/NJLMN3XLA5AE5K3MIMZWJ6L7MU.png", 
    descripcion: "La 'Querendona, Trasnochadora y Morena'. Capital de Risaralda y nodo vital del Eje Cafetero, combina modernidad, comercio y una profunda raíz en la cultura indígena Quimbaya." 
  },
  { 
    id: 20, 
    nombre: "Santa Rosa de Cabal", 
    departamento: 'Risaralda', 
    clima: "Templado", 
    atractivo: "Termales", 
    imagen: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/09/58/b8/b7/termales-balneario-santa.jpg?w=1200&h=700&s=1", 
    descripcion: "La 'Ciudad de las Araucarias'. Famosa por sus aguas termales medicinales con cascadas de 95 metros y por el sabor inigualable de su tradicional chorizo santarrosano." 
  },
  { 
    id: 21, 
    nombre: "Marsella", 
    departamento: 'Risaralda', 
    clima: "Templado", 
    atractivo: "Jardín Botánico", 
    imagen: "https://elturismoencolombia.com/wp-content/uploads/2023/12/Parque-Principal-de-Marsella-Risaralda-Colombia.jpg", 
    descripcion: "El 'municipio verde'. Destaca por su arquitectura paisa colorida, su particular Cementerio Jesús María Estrada de arte gótico y su vibrante Casa de la Cultura." 
  }
];