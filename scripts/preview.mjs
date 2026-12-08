// Development-only fallback. This is NOT a Jekyll build.
// Requires isolated packages in .local-preview; see README.
import fs from 'node:fs';
import path from 'node:path';
import http from 'node:http';
import { createRequire } from 'node:module';
const root = process.cwd();
const require = createRequire(path.join(root, '.local-preview/package.json'));
const { Liquid } = require('liquidjs');
const MarkdownIt = require('markdown-it');
const YAML = require('yaml');
const out = path.join(root, '.local-preview/site');
const portArg = process.argv.find(x => x.startsWith('--port='));
const port = Number(portArg ? portArg.slice(7) : 4000);
if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('Invalid --port');
const templates = path.join(root, '.local-preview/templates');
fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true }); fs.mkdirSync(templates, { recursive: true });
const read = file => fs.readFileSync(path.join(root, file), 'utf8').replace(/^\uFEFF/, '');
function split(text) {
  const match = text.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  return match ? { data: YAML.parse(match[1]), body: match[2] } : { data: {}, body: text };
}
function adapt(text) {
  return text.replace(/include\.project/g, 'project').replace(/{%\s*include\s+([\w.-]+)(?:\s+project=([^\s%]+))?\s*%}/g,
    (_, file, project) => "{% render '" + file + "', site: site, page: page, content: content" + (project ? ", project: " + project : "") + " %}");
}
for (const name of fs.readdirSync(path.join(root, '_includes'))) {
  fs.writeFileSync(path.join(templates, name), adapt(read('_includes/' + name)));
}
const config = YAML.parse(read('_config.yml'));
const engine = new Liquid({ root: templates, extname: '.html', strictFilters: true });
engine.registerFilter('relative_url', value => (config.baseurl || '') + '/' + String(value).replace(/^\//, ''));
engine.registerFilter('absolute_url', value => config.url + (config.baseurl || '') + '/' + String(value).replace(/^\//, ''));
const markdown = new MarkdownIt({ html: true, typographer: false });
markdown.renderer.rules.heading_open = (tokens, index, options, env, self) => {
  const id = tokens[index + 1].content.toLowerCase().replace(/[^a-z0-9 -]/g, '').replace(/ /g, '-');
  tokens[index].attrSet('id', id);
  return self.renderToken(tokens, index, options);
};
const documents = [];
for (const name of fs.readdirSync(path.join(root, '_projects'))) {
  const doc = split(read('_projects/' + name));
  doc.data.url = '/projects/' + doc.data.slug + '/';
  doc.data.layout = 'project'; doc.source = '_projects/' + name;
  documents.push(doc);
}
const site = { ...config, projects: documents.map(doc => doc.data), data: { navigation: YAML.parse(read('_data/navigation.yml')), galleries: YAML.parse(read('_data/galleries.yml')) } };
for (const file of ['index.md', '404.md', ...['about','education','research','engineering','publications','experience','skills','teaching','interests','contact','cv'].map(x=>x+'/index.md')]) {
  const doc = split(read(file)); doc.source = file; doc.data.url = doc.data.permalink; doc.data.layout ||= 'page'; documents.push(doc);
}
for (const doc of documents) {
  const context = { site, page: doc.data };
  let content = markdown.render(await engine.parseAndRender(adapt(doc.body), context));
  let layout = doc.data.layout;
  while (layout) {
    const source = split(read('_layouts/' + layout + '.html'));
    content = await engine.parseAndRender(adapt(source.body), { ...context, content });
    layout = source.data.layout;
  }
  const target = path.join(out, doc.data.url.endsWith('/') ? doc.data.url + 'index.html' : doc.data.url);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, content);
}
fs.cpSync(path.join(root, 'assets'), path.join(out, 'assets'), { recursive: true, filter: source => !source.toLowerCase().endsWith('.zip') });
fs.writeFileSync(path.join(root,'.local-preview/routes.json'), JSON.stringify(documents.map(x=>x.data.url), null, 2));
console.log('Fallback Liquid/Markdown preview: ' + documents.length + ' pages. NOT verified by Jekyll.');
if (!process.argv.includes('--serve')) process.exit(0);
const mime = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.pdf': 'application/pdf' };
http.createServer((req, res) => {
  let pathname;
  try { pathname = decodeURIComponent(new URL(req.url, 'http://127.0.0.1').pathname); }
  catch { res.writeHead(400); res.end(); return; }
  let file = path.resolve(out, '.' + pathname);
  if (!file.startsWith(out + path.sep) && file !== out) { res.writeHead(403); res.end(); return; }
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
  let status = 200;
  if (!fs.existsSync(file)) { file = path.join(out, '404.html'); status = 404; }
  res.writeHead(status, { 'Content-Type': mime[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
  fs.createReadStream(file).pipe(res);
}).on('error', error => {
  console.error(error.code === 'EADDRINUSE' ? 'Port in use. Stop the old preview or use --port=4003.' : error.message);
  process.exitCode = 1;
}).listen(port, '127.0.0.1', () => console.log(`Local preview: http://127.0.0.1:${port}/ (Ctrl+C to stop)`));
