const resume = require("./resume/resume.json");
const resumeGenerator = require("jsonresume-theme-paper-plus-plus");
const minify = require("html-minifier").minify;
const fs = require("fs");
const fse = require("fs-extra");
const path = require("path");

const buildDir = "build";

const embedHeadSnippet = `
<script>
(function () {
  try {
    var params = new URLSearchParams(window.location.search);
    var embedVal = params.get("embed");
    var transparentVal = params.get("transparent");
    var isEmbed =
      (params.has("embed") && embedVal !== "0" && embedVal !== "false") ||
      (params.has("transparent") && transparentVal !== "0" && transparentVal !== "false");
    if (!isEmbed) return;
    document.documentElement.classList.add("embed");
    if (window.parent && window.parent !== window) {
      document.addEventListener("click", function (e) {
        var target = e.target;
        if (target && typeof target.closest === "function" && !target.closest(".paper")) {
          window.parent.postMessage({ type: "cv-backdrop-click" }, "*");
        }
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
          window.parent.postMessage({ type: "cv-escape" }, "*");
        }
      });
    }
  } catch (err) {}
})();
</script>
<style media="screen">
  html.embed,
  html.embed body {
    background: transparent !important;
    background-color: transparent !important;
    color-scheme: light;
    scrollbar-width: none;
    -ms-overflow-style: none;
  }
  html.embed::-webkit-scrollbar,
  html.embed body::-webkit-scrollbar {
    display: none;
  }
  html.embed body {
    padding-bottom: 1.5em;
  }
  html.embed .paper {
    width: calc(100% - 36px);
    max-width: 920px;
    margin-bottom: 0;
    box-shadow: 0 12px 30px rgba(0, 0, 0, 0.35);
  }
  html.embed .pic {
    box-shadow: 0 4px 14px rgba(0, 0, 0, 0.25);
  }
  @media (max-width: 500px) {
    html.embed .paper {
      width: calc(100% - 24px);
    }
  }
</style>
`;

const rawHtml = resumeGenerator.render(resume);
if (!rawHtml.includes("</head>")) {
  throw new Error("Expected </head> in rendered resume HTML");
}
const html = rawHtml.replace("</head>", `${embedHeadSnippet}</head>`);
const minified = minify(html, {
  collapseWhitespace: true,
  minifyCSS: true,
  minifyJS: true,
});

fse.removeSync(buildDir);
fs.mkdirSync(buildDir);

fs.writeFileSync(path.join(buildDir, "index.html"), minified);
fse.copySync("static", buildDir);
