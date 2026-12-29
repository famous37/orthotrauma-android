'use strict';

// Points are ordered in the original image. The last point in Böhler and
// mHKA specifies an anatomical side, independent of radiograph orientation.
globalThis.OrthoMeasurementData = (() => {
  const label = (uk,en) => ({uk,en});
  const pmc = (id,name) => ({name,url:'https://pmc.ncbi.nlm.nih.gov/articles/PMC'+id+'/'});
  const imageJ = {name:'ImageJ · Measurement tools',url:'https://imagej.net/ij/docs/tools'};
  const heel = pmc(8564939,'Intra-articular Calcaneus Fractures · Current Concepts Review');
  const alignment = pmc(8246117,'Radiological assessment of lower limb alignment');
  const wrist = label('Зап’ясток, задньопередня проєкція, кисть у нейтральному положенні, без стискання кулака.',
    'PA wrist, neutral deviation, grip relaxed.');
  const leg = label('Прямий знимок усієї нижньої кінцівки стоячи, надколінок спрямовано вперед.',
    'Standing full-length AP radiograph, patella facing forwards.');
  const radialAxis = [
    label('Центр діяфіза променевої кістки проксимально','Radial shaft centre, proximal point'),
    label('Центр того ж діяфіза дистально','Radial shaft centre, distal point')
  ];
  const radialCorner = label('Ліктьовий край півмісяцевої ямки променевої кістки','Ulnar corner of the radial lunate fossa');
  const head = label('Центр головки стегнової кістки','Femoral head centre');
  const ankle = label('Центр гомілковостопного суглоба','Ankle joint centre');
  const calcaneus = label('П’яткова кістка, чітка бічна проєкція без ротації.','True lateral view of the calcaneus.');

  return {
    distance:{
      title:label('Відстань','Distance'),
      view:label('Одна проєкція з еталоном відомої довжини.','Single view with a reference of known length.'),
      hint:label('Калібруйте за еталоном у площині досліджуваної структури. Отримаєте довжину її проєкції на знимку.',
        'Calibrate with a reference in the same plane as the structure. The result is its projected length.'),
      points:[
        label('Початок відрізка','Start of segment'),
        label('Кінець відрізка','End of segment')
      ],
      sources:[pmc(4500467,'Calibration Markers for Digital Templating in Total Hip Arthroplasty'),imageJ]
    },
    angle:{
      title:label('Кут за трьома точками','Three-point angle'),
      view:label('Обидва промені на одному знимку.','Both rays in the same view.'),
      hint:label('Спершу позначте точку на першому промені, далі вершину B й точку на другому промені. Вимірюється менший кут між BA та BC.',
        'Mark the first ray, the vertex B and then the second ray. The result is the smaller angle between BA and BC.'),
      points:[
        label('Точка на першому промені','Point on the first ray'),
        label('Вершина кута','Vertex'),
        label('Точка на другому промені','Point on the second ray')
      ],
      sources:[imageJ]
    },
    cobb:{
      title:label('Кут Кобба','Cobb angle'),
      view:label('Прямий знимок усього хребта стоячи.','Standing full-spine PA or AP radiograph.'),
      hint:label('Виберіть найнахиленіші хребці на обох кінцях однієї дуги. Якщо дуга перевищує 90°, оберіть суміжний кут (180° − α).',
        'Choose the most tilted vertebrae at either end of one curve. For a curve exceeding 90°, select the supplementary angle (180° − α).'),
      points:[
        label('Верхній хребець, край верхньої замикальної пластинки','Upper vertebra, edge of superior endplate'),
        label('Інший край тієї ж пластинки','Opposite edge of that endplate'),
        label('Нижній хребець, край нижньої замикальної пластинки','Lower vertebra, edge of inferior endplate'),
        label('Інший край тієї ж пластинки','Opposite edge of that endplate')
      ],
      sources:[pmc(3566259,'Clinical investigation and imaging · Cobb angle')]
    },
    baumann:{
      title:label('Кут Бауманна','Baumann angle'),
      view:label('Лікоть дитини, пряма проєкція в розгинанні, без ротації.','Paediatric elbow, true AP in extension.'),
      hint:label('Позначте вісь плечової кістки й відкриту наросткову пластинку бічного виростка. Тут вимірюється гострий кут до осі діяфіза. Ротація спотворює результат.',
        'Mark the humeral shaft axis and the open lateral condylar physis. This measures the acute angle to the shaft axis. Rotation distorts the result.'),
      points:[
        label('Центр діяфіза плечової кістки проксимально','Humeral shaft centre, proximal point'),
        label('Центр діяфіза дистальніше, до лінії перелому','Distal shaft centre above the fracture, if present'),
        label('Край наросткової пластинки бічного виростка','Edge of the lateral condylar physis'),
        label('Інший край тієї ж пластинки','Opposite edge of that physis')
      ],
      sources:[pmc(5337779,'Radiographic Evaluation of Common Pediatric Elbow Injuries'),
        pmc(9954695,'Guided Growth Techniques for Pediatric Upper Extremity Deformities')]
    },
    bohler:{
      title:label('Кут Белера (Böhler)','Böhler angle'),
      view:calcaneus,
      hint:label('Вимірюється зовнішній кут між продовженням AB і BC. Точка D задає підошовний бік відносно AC. Якщо B і D по один бік від AC, кут від’ємний.',
        'The angle runs from the extension of AB to BC. D identifies the plantar side of AC. The result is negative when B and D lie on the same side of AC.'),
      points:[
        label('Найвища точка переднього відростка','Highest point of the anterior process'),
        label('Найвища точка задньої суглобової фасетки','Highest point of the posterior facet'),
        label('Найвища точка п’яткового горба','Highest point of the calcaneal tuberosity'),
        label('Будь-яка точка з підошовного боку від AC','Any point on the plantar side of AC')
      ],
      sources:[heel]
    },
    gissane:{
      title:label('Критичний кут Ґіссана (Gissane)','Critical angle of Gissane'),
      view:calcaneus,
      hint:label('Проведіть BA уздовж субхондрального контуру задньої фасетки, BC — уздовж висхідного контуру переднього відростка. Вершина B лежить у місці зміни нахилу.',
        'Align BA with the subchondral contour of the posterior facet and BC with the ascending contour of the anterior process. Place B where the slopes meet.'),
      points:[
        label('Точка на схилі задньої фасетки','Point on the slope of the posterior facet'),
        label('Заглибина на стику двох схилів','Trough where the slopes meet'),
        label('Точка на висхідному схилі переднього відростка','Point on the rising slope of the anterior process')
      ],
      sources:[heel]
    },
    neck:{
      title:label('Шийково-діяфізарний кут','Femoral neck–shaft angle'),
      view:label('Прямий знимок таза з видимим діяфізом стегнової кістки.','AP pelvis including the femoral shaft.'),
      hint:label('Ведіть AB до головки, CD — дистально вздовж осі діяфіза. Зміна напрямку однієї осі дає суміжний кут. Ротація стегна змінює проєкцію шийки.',
        'Direct AB towards the head and CD distally along the shaft. Reversing one axis gives the supplementary angle. Femoral rotation alters the projected neck axis.'),
      points:[
        label('Середина найвужчої частини шийки','Midpoint of the femoral neck at its narrowest part'),
        head,
        label('Центр діяфіза стегнової кістки проксимально','Femoral shaft centre, proximal point'),
        label('Центр того ж діяфіза дистально','Femoral shaft centre, distal point')
      ],
      sources:[pmc(3008883,'Reliability and Agreement of Measures Used in Radiographic Evaluation of the Adult Hip')]
    },
    inclination:{
      title:label('Радіяльний нахил','Radial inclination'),
      view:wrist,
      hint:label('Ведіть вісь AB дистально. Оцініть кут між CD та перпендикуляром до AB. Значення додатне, коли верхівка шилоподібного відростка лежить дистальніше від D.',
        'Direct AB distally. The angle is measured between CD and a perpendicular to AB. It is positive when the radial styloid tip lies distal to D.'),
      points:[...radialAxis,label('Верхівка шилоподібного відростка променевої кістки','Radial styloid tip'),radialCorner],
      sources:[pmc(8925648,'Distal radial fractures · Definitions of radiographic parameters'),
        pmc(5122255,'Morphometry of distal end radius in the Indian population')]
    },
    ulnar:{
      title:label('Ліктьова варіянтність','Ulnar variance'),
      view:wrist,
      hint:label('Ведіть AB дистально. Порівняйте рівні C і D вздовж цієї осі. Шилоподібного відростка не враховуйте. Значення додатне, якщо D лежить дистальніше від C.',
        'Direct AB distally. Compare the levels of C and D along this axis. Use the ulnar head articular surface, excluding the styloid. A positive value means D is distal to C.'),
      points:[...radialAxis,radialCorner,label('Найдистальніша точка суглобової поверхні головки ліктьової кістки','Most distal articular point of the ulnar head')],
      sources:[pmc(6546495,'Clinical and Radiographic Correlates for the Treatment of Ulnocarpal Impaction')]
    },
    mhka:{
      title:label('Механічний кут (mHKA)','Mechanical hip–knee–ankle angle (mHKA)'),
      view:leg,
      hint:label('Вимірюється присередній кут ABC. D позначає присередній бік відносно AC. Якщо центр міжвиросткової ямки та центр плато великогомілкової кістки не збігаються, метод зі спільною точкою B непридатний.',
        'The medial angle ABC uses D to identify the medial side of AC. Do not use this shared-centre method if the femoral notch and tibial plateau centres do not coincide.'),
      points:[head,label('Спільний центр коліна','Shared knee centre'),ankle,
        label('Точка біля коліна з присереднього боку від AC','Point near the knee, medial to AC')],
      sources:[pmc(4092202,'Mechanical, Anatomical, and Kinematic Axis in TKA'),
        pmc(12326966,'Coronal native limb alignment · Reporting standards'),
        pmc(12896283,'Hip–knee–ankle angle · Three joint centres')]
    },
    mad:{
      title:label('Відхилення механічної осі (MAD)','Mechanical axis deviation (MAD)'),
      view:leg,
      hint:label('Вісь AC з’єднує центр головки стегнової кістки з центром гомілковостопного суглоба. Показано довжину перпендикуляра від B до AC без зазначення напрямку відхилення.',
        'AC joins the femoral head and ankle centres. The result is the perpendicular distance from B to AC, without medial or lateral direction.'),
      points:[head,label('Центр колінного суглоба','Knee joint centre'),ankle],
      sources:[alignment]
    },
    tad:{
      title:label('Кінчик ґвинта — верхівка (TAD)','Tip–apex distance (TAD)'),
      view:label('Пряма й бічна проєкції того самого стегна й ґвинта.','AP and lateral views of the same hip and lag screw.'),
      hint:label('Кожну проєкцію калібруйте окремо за відомим діяметром ґвинта впоперек його осі. Верхівка — перетин центральної осі шийки із субхондральним контуром головки. Не шукайте найближчої до ґвинта точки. TAD — сума обох відстаней.',
        'Calibrate each view separately across the screw using its known diameter. The apex is where the central femoral neck axis meets the subchondral contour of the head. Avoid using the nearest surface point. TAD is the sum of both distances.'),
      points:[
        label('Центр кінчика шийкового ґвинта','Centre of the lag screw tip'),
        label('Верхівка головки на продовженні центральної осі шийки','Head apex on the extended central neck axis')
      ],
      sources:[pmc(13063900,'Tip–apex distance · Measurement and magnification correction, Fig. 2')]
    }
  };
})();
