/* 数据分片清单：校验器据此加载，index.html 的 script 顺序必须与之一致。 */
window.ART_ATLAS_MANIFEST = {
  version: "0.2.0",
  shards: [
    { file: "01-ancient.js", category: "ancient", expected: 17 },
    { file: "02-sacred.js", category: "sacred", expected: 16 },
    { file: "03-painting.js", category: "painting", expected: 28 },
    { file: "04-modern.js", category: "modern", expected: 23 },
    { file: "05-contemporary.js", category: "contemporary", expected: 23 },
    { file: "06-design.js", category: "design", expected: 28 },
    { file: "07-architecture.js", category: "architecture", expected: 13 },
    { file: "08-photo-film.js", category: "photo-film", expected: 14 },
    { file: "09-craft.js", category: "craft", expected: 11 },
    { file: "10-digital.js", category: "digital", expected: 9 },
    { file: "11-schools.js", category: "school", expected: 35 }
  ]
};
