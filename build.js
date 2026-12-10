import fs from "fs";
import path from "path";
import fse from "fs-extra";
import resumeGenerator from "jsonresume-theme-paper-plus-plus";
import { minify } from "html-minifier";

const resume = JSON.parse(fs.readFileSync("./resume/resume.json", "utf8"));
const buildDir = "build";

const html = resumeGenerator.render(resume);
const minified = minify(html, {
  collapseWhitespace: true,
  minifyCSS: true,
  minifyJS: true,
});

fse.removeSync(buildDir);
fs.mkdirSync(buildDir);

fs.writeFileSync(path.join(buildDir, "index.html"), minified);
fse.copySync("static", buildDir);
