import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
const root=path.resolve("sites");
const slugs=["paint","wallpaper","tile","laminate","concrete","mortar","room-area","heating","electricity","water","budget","savings","debt","paycheck","overtime","freelance","markup","margin","breakeven","marketplace"];
const read=p=>fs.readFileSync(path.join(root,p),"utf8");
const app=read("shared/app.js"), css=read("shared/style.css"), portal=read("index.html");
assert.equal(new Set(slugs).size,20,"slugs must be unique");
assert.equal((portal.match(/href="[^"]+\//g)||[]).length>=20,true,"portal must link to 20 tool routes");
for(const slug of slugs){
 const html=read(slug+"/index.html");
 assert.match(html,/<html lang="ru">/);
 assert.match(html,/<title>[^<]{8,}<\/title>/);
 assert.match(html,/<meta name="description" content="[^"]{30,}">/);
 assert.match(html,/\.\.\/shared\/style\.css/);
 assert.match(html,/\.\.\/shared\/app\.js/);
 assert.match(html,/id="calc-form"/);
 assert.match(html,/id="result" aria-live="polite"/);
 assert.match(html,/id="reset"/);
 assert.match(html,/id="copy"/);
 const tool=html.match(/data-tool="([^"]+)"/)?.[1];
 assert.ok(tool && app.includes(tool+":{out:"),slug+" must have an engine");
 const raw=html.match(/data-fields='([^']+)'/)?.[1];
 assert.ok(raw,slug+" must define fields");
 const fields=JSON.parse(raw);
 assert.ok(fields.length>=2,slug+" must have at least two fields");
 assert.equal(new Set(fields.map(f=>f[0])).size,fields.length,slug+" field names unique");
 for(const field of fields){assert.ok(field[0]&&field[1]&&field[2]!==undefined&&Number(field[3])>=0&&Number(field[4])>0)}
}
assert.match(app,/aria-invalid/);
assert.match(app,/navigator\.clipboard\.writeText/);
assert.match(css,/@media\(max-width:720px\)/);
assert.match(css,/prefers-reduced-motion/);
assert.match(css,/:focus-visible/);
assert.match(read("privacy.html"),/не отправляются на сервер/);\nassert.match(portal,/id="tool-search"/);\nassert.match(portal,/id="tool-category"/);\nassert.match(directory,/addEventListener\("input",filter\)/);\nassert.match(directory,/addEventListener\("change",filter\)/);\nassert.match(directory,/toLocaleLowerCase/);
console.log("PASS: 20 unique routes; metadata, inputs, result controls, engine mapping, shared assets and responsive/accessibility rules checked.");
