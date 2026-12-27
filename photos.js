// Lists everything in public/photos so the page knows what to show.
const fs = require("fs");
const photos = fs.readdirSync("images/photos")
  .filter(f => /\.(jpe?g|png|gif|webp|avif)$/i.test(f))
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
fs.writeFileSync("public/photos.json", JSON.stringify(photos));
console.log(`Found ${photos.length} photos`);

