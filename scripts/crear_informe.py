from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
from xml.etree.ElementTree import Element, SubElement, tostring, register_namespace

W = 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'
R = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships'
CT = 'http://schemas.openxmlformats.org/package/2006/content-types'
REL = 'http://schemas.openxmlformats.org/package/2006/relationships'
for prefix, uri in [('w', W), ('r', R), ('ct', CT), ('rel', REL)]: register_namespace(prefix, uri)
q = lambda name: f'{{{W}}}{name}'
def add_run(p, text, *, bold=False, size=19, color='17253C', italic=False):
    r = SubElement(p, q('r'))
    rp = SubElement(r, q('rPr'))
    SubElement(rp, q('rFonts'), {q('ascii'): 'Arial', q('hAnsi'): 'Arial', q('eastAsia'): 'Arial', q('cs'): 'Arial'})
    if bold: SubElement(rp, q('b'))
    if italic: SubElement(rp, q('i'))
    SubElement(rp, q('color'), {q('val'): color})
    SubElement(rp, q('sz'), {q('val'): str(size)})
    SubElement(rp, q('szCs'), {q('val'): str(size)})
    t = SubElement(r, q('t'))
    if text.startswith(' ') or text.endswith(' '): t.set('{http://www.w3.org/XML/1998/namespace}space', 'preserve')
    t.text = text

def paragraph(body, text='', *, style=None, before=0, after=70, line=230, keep=False, alignment=None):
    p = SubElement(body, q('p'))
    pp = SubElement(p, q('pPr'))
    if style: SubElement(pp, q('pStyle'), {q('val'): style})
    spacing = SubElement(pp, q('spacing'), {q('before'): str(before), q('after'): str(after), q('line'): str(line), q('lineRule'): 'auto'})
    if keep: SubElement(pp, q('keepNext'))
    if alignment is not None: SubElement(pp, q('jc'), {q('val'): alignment})
    if text: add_run(p, text)
    return p

root = Element(q('document'))
body = SubElement(root, q('body'))
p = paragraph(body, style='Title', after=30, line=250, alignment='center')
add_run(p, 'Práctica de consumo y prueba de una API REST', bold=True, size=30, color='10243F')
p = paragraph(body, after=130, line=220, alignment='center')
add_run(p, 'Ingeniería Web  ·  Análisis de resultados', size=19, color='76849A')

answers = [
('1. Colección y producto específico', 'GET /products?limit=5 consulta una colección y devuelve products junto con total, skip y limit. GET /products/1 identifica un recurso por su ID y devuelve los campos de un solo producto.'),
('2. Conversión de la respuesta JSON', 'response.json() analiza el JSON recibido y lo convierte en objetos y arreglos de JavaScript. Así el programa puede leer body.products y product.price para construir las filas de la tabla.'),
('3. Significado del código 404', '404 indica que el servidor no encontró el recurso solicitado. La petición sí recibió una respuesta HTTP; este código por sí solo no significa que el servidor esté desconectado.'),
('4. ¿POST garantiza que se guardó el producto?', 'No. DummyJSON simula la creación: devuelve un producto ficticio con ID, pero no lo añade permanentemente al servidor. Una respuesta exitosa no demuestra persistencia.'),
('5. ¿Por qué no usar GET para eliminar?', 'GET sirve para recuperar datos. DELETE expresa la intención de eliminar un recurso. Usar GET para borrar mezclaría una consulta con un cambio de estado y haría menos clara la operación.'),
]
for heading, answer in answers:
    p = paragraph(body, after=20, line=230, keep=True)
    add_run(p, heading, bold=True, size=20, color='2E66E8')
    p = paragraph(body, after=85, line=245)
    add_run(p, answer, size=19, color='26354B')

p = paragraph(body, after=20, line=230, keep=True)
add_run(p, 'Conclusión personal', bold=True, size=20, color='2E66E8')
p = paragraph(body, after=80, line=245)
add_run(p, 'Aprendí a consultar una API REST y presentar sus datos JSON en una tabla. Observé cómo los métodos y códigos HTTP describen cada solicitud. También comprobé que las mutaciones de DummyJSON son simuladas. El manejo de errores permite informar cuando un recurso no está disponible.', size=19, color='26354B')

p = paragraph(body, before=30, after=0, line=220)
add_run(p, 'Fuentes consultadas: ', bold=True, size=16, color='52627B')
add_run(p, 'DummyJSON, docs/products; MDN, códigos de estado HTTP; MDN, métodos de petición HTTP; MDN, introducción a las APIs web.', size=16, color='52627B')

sect = SubElement(body, q('sectPr'))
SubElement(sect, q('pgSz'), {q('w'): '12240', q('h'): '15840'})
SubElement(sect, q('pgMar'), {q('top'): '720', q('right'): '850', q('bottom'): '720', q('left'): '850', q('header'): '360', q('footer'): '360', q('gutter'): '0'})

styles = Element(q('styles'))
normal = SubElement(styles, q('style'), {q('type'): 'paragraph', q('default'): '1', q('styleId'): 'Normal'})
SubElement(normal, q('name'), {q('val'): 'Normal'})
np = SubElement(normal, q('pPr')); SubElement(np, q('spacing'), {q('after'): '70', q('line'): '245', q('lineRule'): 'auto'})
nr = SubElement(normal, q('rPr')); SubElement(nr, q('rFonts'), {q('ascii'): 'Arial', q('hAnsi'): 'Arial'}); SubElement(nr, q('sz'), {q('val'): '19'})
title = SubElement(styles, q('style'), {q('type'): 'paragraph', q('styleId'): 'Title'})
SubElement(title, q('name'), {q('val'): 'Title'})
tp = SubElement(title, q('pPr')); SubElement(tp, q('keepNext')); SubElement(tp, q('jc'), {q('val'): 'center'})

content_types = Element(f'{{{CT}}}Types')
SubElement(content_types, f'{{{CT}}}Default', {'Extension': 'rels', 'ContentType': 'application/vnd.openxmlformats-package.relationships+xml'})
SubElement(content_types, f'{{{CT}}}Default', {'Extension': 'xml', 'ContentType': 'application/xml'})
SubElement(content_types, f'{{{CT}}}Override', {'PartName': '/word/document.xml', 'ContentType': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml'})
SubElement(content_types, f'{{{CT}}}Override', {'PartName': '/word/styles.xml', 'ContentType': 'application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml'})
rels = Element(f'{{{REL}}}Relationships')
SubElement(rels, f'{{{REL}}}Relationship', {'Id': 'rId1', 'Type': 'http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument', 'Target': 'word/document.xml'})
drels = Element(f'{{{REL}}}Relationships')
SubElement(drels, f'{{{REL}}}Relationship', {'Id': 'rId1', 'Type': 'http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles', 'Target': 'styles.xml'})
# The root relationship has an officeDocument target; package consumers resolve the root part normally.
out = Path(__file__).resolve().parents[1] / 'Informe_Analisis_API_REST.docx'
with ZipFile(out, 'w', ZIP_DEFLATED) as z:
    z.writestr('[Content_Types].xml', tostring(content_types, encoding='utf-8', xml_declaration=True))
    z.writestr('_rels/.rels', tostring(rels, encoding='utf-8', xml_declaration=True))
    z.writestr('word/document.xml', tostring(root, encoding='utf-8', xml_declaration=True))
    z.writestr('word/styles.xml', tostring(styles, encoding='utf-8', xml_declaration=True))
    z.writestr('word/_rels/document.xml.rels', tostring(drels, encoding='utf-8', xml_declaration=True))
print(out)
