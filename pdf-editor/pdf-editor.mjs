// The @cantoo/pdf-lib 2.11.1 browser build can read PDFs with an empty opening password.
import { degrees, PDFDocument } from './vendor/pdf-lib/pdf-lib.min.mjs';
import Sortable from './vendor/sortablejs/sortable.mjs';

const input = document.querySelector('#pdf-input');
const addButton = document.querySelector('#pdf-add');
const dropZone = document.querySelector('#pdf-drop');
const workspace = document.querySelector('#pdf-work');
const filesList = document.querySelector('#pdf-files');
const pagesList = document.querySelector('#pdf-pages');
const downloadButton = document.querySelector('#pdf-download');
const selectAll = document.querySelector('#pdf-select-all');
const rotateLeft = document.querySelector('#pdf-left');
const rotateRight = document.querySelector('#pdf-right');
const removeButton = document.querySelector('#pdf-remove');
const status = document.querySelector('#pdf-status');
const errors = document.querySelector('#pdf-errors');
const count = document.querySelector('#pdf-count');
const selectionCount = document.querySelector('#pdf-selected');
const fileTemplate = document.querySelector('#pdf-file-template');
const pageTemplate = document.querySelector('#pdf-page-template');

let pages = [];
const selected = new Set();
const pageNodes = new WeakMap();
let files = new Map();
let busy = false;

function quantity(count, noun) {
  return `${count} ${noun}${count === 1 ? '' : 's'}`;
}

function updateControls() {
  addButton.disabled = busy;
  downloadButton.disabled = busy || !pages.length;
  selectAll.disabled = busy || !pages.length;
  selectAll.textContent = selected.size === pages.length ? 'Clear selection' : 'Select all';
  for (const button of [rotateLeft, rotateRight, removeButton]) {
    button.disabled = busy || !selected.size;
  }
  selectionCount.textContent = selected.size ? `${selected.size} selected` : '';
}

function syncList(list, nodes) {
  for (const [index, node] of nodes.entries()) {
    if (list.children[index] !== node) list.insertBefore(node, list.children[index] || null);
  }
  list.toggleAttribute('data-reorderable', !busy && nodes.length > 1);
  Sortable.get(list).option('disabled', busy || nodes.length < 2);
}

function updateWorkspace() {
  // The files list follows the first occurrence of each source in the output.
  files = new Map();
  for (const [index, page] of pages.entries()) {
    if (!files.has(page.source)) files.set(page.source, []);
    files.get(page.source).push(page);
    page.node.querySelector('.pdf-position').textContent = `Page ${index + 1}`;
    page.checkbox.setAttribute('aria-label', `Select page ${index + 1}, ${page.source.file.name}, original page ${page.index + 1}`);
  }
  const sources = [...files.keys()];
  for (const [index, source] of sources.entries()) {
    source.node.querySelector('.pdf-file-count').textContent = quantity(files.get(source).length, 'page');
    source.node.querySelector('[data-move="-1"]').disabled = busy || index === 0;
    source.node.querySelector('[data-move="1"]').disabled = busy || index === sources.length - 1;
  }
  syncList(filesList, sources.map(source => source.node));
  syncList(pagesList, pages.map(page => page.node));
  workspace.hidden = !pages.length;
  dropZone.toggleAttribute('data-has-files', !!pages.length);
  count.textContent = `${quantity(pages.length, 'page')} · ${quantity(files.size, 'file')}`;
  updateControls();
}

function wireReordering(list, moveItem, direction) {
  new Sortable(list, {
    handle: '.pdf-handle',
    draggable: 'li',
    animation: matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 140,
    direction,
    onEnd({ oldIndex, newIndex }) {
      if (oldIndex !== newIndex) moveItem(oldIndex, newIndex);
    },
  });
}

function moveFile(from, to) {
  const sources = [...files.keys()];
  const moved = files.get(sources[from]);
  const target = files.get(sources[to]);
  const remaining = pages.filter(page => page.source !== sources[from]);
  let insertAt = remaining.indexOf(target[0]);
  if (from < to) {
    // Stop at the next source if the target's pages are interleaved.
    while (remaining[insertAt]?.source === sources[to]) insertAt++;
  }
  pages = remaining.slice(0, insertAt).concat(moved, remaining.slice(insertAt));
  updateWorkspace();
  status.textContent = `Moved ${sources[from].file.name}.`;
}

wireReordering(filesList, moveFile, 'vertical');
filesList.addEventListener('click', event => {
  const button = event.target.closest('button[data-move]');
  if (!button || button.disabled) return;
  const node = button.closest('li');
  const from = Array.from(filesList.children).indexOf(node);
  moveFile(from, from + Number(button.dataset.move));
  const focusTarget = button.disabled ? node.querySelector('button:not(:disabled)') : button;
  focusTarget?.focus({ preventScroll: true });
});

wireReordering(pagesList, (from, to) => {
  const [page] = pages.splice(from, 1);
  pages.splice(to, 0, page);
  updateWorkspace();
  status.textContent = `Moved page ${from + 1} to position ${to + 1}.`;
}, 'horizontal');

function setSelected(page, checked) {
  if (checked) selected.add(page);
  else selected.delete(page);
  page.checkbox.checked = checked;
  page.node.toggleAttribute('data-selected', checked);
}

selectAll.addEventListener('click', () => {
  const check = selected.size !== pages.length;
  for (const page of pages) setSelected(page, check);
  updateControls();
});

function rotateSelection(amount) {
  for (const page of selected) {
    page.rotation = (page.rotation + amount + 360) % 360;
    page.preview.style.setProperty('--pdf-rotation', `${page.rotation}deg`);
  }
  status.textContent = `Rotated ${quantity(selected.size, 'page')} ${amount < 0 ? 'left' : 'right'}.`;
}

rotateLeft.addEventListener('click', () => rotateSelection(-90));
rotateRight.addEventListener('click', () => rotateSelection(90));
removeButton.addEventListener('click', () => {
  const removed = selected.size;
  for (const page of selected) {
    previewObserver.unobserve(page.node);
    pendingPreviews.delete(page);
    page.node.remove();
  }
  const remaining = pages.filter(page => !selected.has(page));
  const remainingSources = new Set(remaining.map(page => page.source));
  for (const source of files.keys()) {
    if (remainingSources.has(source)) continue;
    source.node.remove();
    source.removed = true;
    source.previewTask?.destroy().catch(console.warn);
  }
  pages = remaining;
  selected.clear();
  updateWorkspace();
  status.textContent = `Removed ${quantity(removed, 'page')}.`;
  (pages.length ? selectAll : addButton).focus();
});

const pdfjsPath = new URL('./vendor/pdfjs/', import.meta.url);
const pdfjsAsset = name => new URL(name, pdfjsPath).href;
const pendingPreviews = new Set();
let renderingPreview = false;

async function openPreview(source) {
  const pdfjs = await import(pdfjsAsset('pdf.min.mjs'));
  pdfjs.GlobalWorkerOptions.workerSrc = pdfjsAsset('pdf.worker.min.mjs');
  const data = await source.file.arrayBuffer();
  if (source.removed) return;
  source.previewTask = pdfjs.getDocument({
    data,
    cMapUrl: pdfjsAsset('cmaps/'),
    cMapPacked: true,
    iccUrl: pdfjsAsset('iccs/'),
    standardFontDataUrl: pdfjsAsset('standard_fonts/'),
    wasmUrl: pdfjsAsset('wasm/'),
  });
  return source.previewTask.promise;
}

async function renderPreview(page) {
  page.source.preview ??= openPreview(page.source);
  let pdfPage;
  try {
    const preview = await page.source.preview;
    if (!page.node.isConnected) return;
    pdfPage = await preview.getPage(page.index + 1);
    const { width, height } = pdfPage.getViewport({ scale: 1 });
    const viewport = pdfPage.getViewport({ scale: 320 / Math.max(width, height) });
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.ceil(viewport.width));
    canvas.height = Math.max(1, Math.ceil(viewport.height));
    await pdfPage.render({ canvas, viewport }).promise;
    if (page.node.isConnected) page.preview.replaceChildren(canvas);
  } catch {
    page.preview.textContent = 'Preview unavailable';
  } finally {
    pdfPage?.cleanup();
  }
}

async function renderVisiblePreviews() {
  if (renderingPreview) return;
  renderingPreview = true;
  for (const page of pendingPreviews) {
    pendingPreviews.delete(page);
    previewObserver.unobserve(page.node);
    if (page.node.isConnected) await renderPreview(page);
  }
  renderingPreview = false;
}

const previewObserver = new IntersectionObserver(entries => {
  for (const entry of entries) {
    const page = pageNodes.get(entry.target);
    if (entry.isIntersecting && entry.target.isConnected) pendingPreviews.add(page);
    else pendingPreviews.delete(page);
  }
  void renderVisiblePreviews();
}, { rootMargin: '200px' });

function addSource(file, pdf) {
  const node = fileTemplate.content.firstElementChild.cloneNode(true);
  const name = node.querySelector('.pdf-file-name');
  name.textContent = file.name;
  name.title = file.name;
  node.querySelector('[data-move="-1"]').setAttribute('aria-label', `Move ${file.name} earlier`);
  node.querySelector('[data-move="1"]').setAttribute('aria-label', `Move ${file.name} later`);
  const source = { file, pdf, node };
  for (let index = 0; index < pdf.getPageCount(); index++) {
    const node = pageTemplate.content.firstElementChild.cloneNode(true);
    const preview = node.querySelector('.pdf-preview');
    const checkbox = node.querySelector('input');
    const origin = node.querySelector('.pdf-origin');
    const label = `${file.name} · ${index + 1}`;
    origin.textContent = label;
    origin.title = label;
    const page = { source, index, rotation: 0, node, checkbox, preview };
    checkbox.addEventListener('change', () => {
      setSelected(page, checkbox.checked);
      updateControls();
    });
    pages.push(page);
    pageNodes.set(node, page);
    previewObserver.observe(node);
  }
}

async function importFiles(incoming) {
  if (busy || !incoming.length) return;
  busy = true;
  updateWorkspace();
  errors.replaceChildren();
  errors.hidden = true;
  let added = 0;
  for (const file of incoming) {
    status.textContent = `Reading ${file.name}…`;
    try {
      const pdf = await PDFDocument.load(await file.arrayBuffer(), { updateMetadata: false, password: '' });
      if (!pdf.getPageCount()) throw new Error('Empty PDF');
      addSource(file, pdf);
      added++;
    } catch (error) {
      const message = error instanceof Error && error.message === 'NEEDS PASSWORD'
        ? 'This PDF requires an opening password. Add an unlocked copy.'
        : 'Could not open this PDF.';
      const item = document.createElement('li');
      item.textContent = `${file.name} — ${message}`;
      errors.append(item);
      errors.hidden = false;
    }
  }
  busy = false;
  updateWorkspace();
  status.textContent = added ? `Added ${quantity(added, 'PDF')}.` : 'No PDFs were added.';
}

addButton.addEventListener('click', () => input.click());
input.addEventListener('change', () => {
  const incoming = Array.from(input.files);
  input.value = '';
  void importFiles(incoming);
});

const isFileDrag = event => event.dataTransfer?.types.includes('Files');
dropZone.addEventListener('dragover', event => {
  if (!isFileDrag(event)) return;
  event.preventDefault();
  event.dataTransfer.dropEffect = busy ? 'none' : 'copy';
  dropZone.toggleAttribute('data-dragover', !busy);
});
dropZone.addEventListener('dragleave', event => {
  if (!dropZone.contains(event.relatedTarget)) dropZone.removeAttribute('data-dragover');
});
dropZone.addEventListener('drop', event => {
  if (!isFileDrag(event)) return;
  event.preventDefault();
  dropZone.removeAttribute('data-dragover');
  void importFiles(Array.from(event.dataTransfer.files));
});
// Dropping a file outside the editor must not navigate away from the session.
window.addEventListener('drop', event => {
  if (isFileDrag(event)) event.preventDefault();
});

async function buildPdf() {
  const output = await PDFDocument.create();
  const copied = new Map();
  // Copy each source in one batch so its pages can share copied resources.
  for (const [source, sourcePages] of files) {
    const copies = await output.copyPages(source.pdf, sourcePages.map(page => page.index));
    sourcePages.forEach((page, index) => copied.set(page, copies[index]));
  }
  for (const page of pages) {
    const copy = copied.get(page);
    if (page.rotation) copy.setRotation(degrees((copy.getRotation().angle + page.rotation + 360) % 360));
    output.addPage(copy);
  }
  return output.save();
}

downloadButton.addEventListener('click', async () => {
  if (busy || !pages.length) return;
  busy = true;
  updateWorkspace();
  status.textContent = 'Preparing PDF…';
  try {
    const bytes = await buildPdf();
    const url = URL.createObjectURL(new Blob([bytes], { type: 'application/pdf' }));
    const link = document.createElement('a');
    const name = pages[0].source.file.name.replace(/\.pdf$/i, '');
    link.href = url;
    link.download = files.size === 1 ? `${name}-edited.pdf` : 'merged.pdf';
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 60_000);
    status.textContent = 'PDF ready to download.';
  } catch (error) {
    console.error(error);
    status.textContent = 'Could not create the PDF. Try downloading again.';
  } finally {
    busy = false;
    updateWorkspace();
  }
});

updateWorkspace();
