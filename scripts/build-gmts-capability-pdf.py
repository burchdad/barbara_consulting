"""Build GMTS-only capability statement for review. No certification assertion.
Requires reportlab and pypdf. Output tagged for logical reading order, not a
claim of formal PDF/UA or Section 508 conformance.
"""
from pathlib import Path
from tempfile import TemporaryDirectory
from html import escape
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.colors import HexColor
from reportlab.lib.utils import ImageReader
from PIL import Image
from reportlab.platypus import SimpleDocTemplate, Paragraph
from pypdf import PdfReader, PdfWriter
from pypdf.generic import DictionaryObject as D, ArrayObject as A, NameObject as N, NumberObject as I, TextStringObject as T, BooleanObject as B
import os, re

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "public/capabilities/gmts-capability-statement.pdf"
FONT = Path(os.environ.get("GMTS_FONT_DIR", "/usr/share/fonts/truetype/lato"))
pdfmetrics.registerFont(TTFont("GMTS", str(FONT / "Lato-Regular.ttf")))
pdfmetrics.registerFont(TTFont("GMTS-Bold", str(FONT / "Lato-Bold.ttf")))
pdfmetrics.registerFontFamily("GMTS", normal="GMTS", bold="GMTS-Bold")
NAVY, TEAL, TEXT = HexColor("#182044"), HexColor("#126779"), HexColor("#23272f")
styles = {
    "H1": ParagraphStyle("title", fontName="GMTS-Bold", fontSize=23, leading=27, textColor=NAVY, spaceAfter=7),
    "H2": ParagraphStyle("heading", fontName="GMTS-Bold", fontSize=13, leading=16, textColor=TEAL, spaceBefore=9, spaceAfter=4, keepWithNext=True),
    "P": ParagraphStyle("body", fontName="GMTS", fontSize=10.2, leading=13.7, textColor=TEXT, spaceAfter=5),
    "Link": ParagraphStyle("link", fontName="GMTS", fontSize=10.2, leading=13.7, textColor=TEAL, spaceAfter=3),
}
records = []
class TaggedParagraph(Paragraph):
    def __init__(self, text, style, role):
        super().__init__(text, style)
        self.role = role
    def draw(self):
        mcid = len(records)
        records.append(self.role)
        self.canv.addLiteral(f"/{self.role} <</MCID {mcid}>> BDC")
        super().draw()
        self.canv.addLiteral("EMC")

story = []
def para(text, role="P", markup=False):
    story.append(TaggedParagraph(text if markup else escape(text), styles[role], role))
def link(label, url):
    para(f'<link href="{escape(url, quote=True)}" color="#126779"><u>{escape(label)}</u></link>', "Link", True)
def frame(canvas, doc):
    canvas.setTitle("Gray Matters Technology Services | Capability Statement")
    canvas.setAuthor("Gray Matters Technology Services")
    canvas.addLiteral("/Artifact BMC")
    canvas.setFillColor(NAVY)
    canvas.rect(0, 779, 612, 13, stroke=0, fill=1)
    canvas.setFillColor(TEAL)
    canvas.rect(0, 773, 612, 6, stroke=0, fill=1)
    logo = Image.open(ROOT / "public/gray-matters-logo.png").crop((18, 230, 1760, 618))
    canvas.drawImage(ImageReader(logo), 42, 725, width=206, height=46, mask="auto", preserveAspectRatio=True)
    canvas.setStrokeColor(HexColor("#cdd8df"))
    canvas.line(42, 40, 570, 40)
    canvas.setFont("GMTS", 8)
    canvas.setFillColor(NAVY)
    canvas.drawString(42, 27, "Gray Matters Technology Services  |  Capability Statement")
    canvas.drawRightString(570, 27, "December 2026")
    canvas.addLiteral("EMC")

para("Gray Matters Technology Services", "H1")
para("Federal IT modernization, AI strategy and mission technology delivery")
para("<b>Unique Entity Identifier (UEI):</b> DRJDASA3SJJ3", markup=True)
para("Core capabilities", "H2")
para("AI readiness and responsible adoption; secure application and systems modernization; systems integration; cloud services; data engineering, analytics and reporting; cybersecurity readiness; workflow and low-code automation; IT program and project management.")
para("GSA contract vehicles", "H2")
para("<b>Multiple Award Schedule (MAS):</b> GS-35F-290CA. SINs 54151S and OLM; current option ends April 13, 2030; ultimate contract end April 13, 2035.", markup=True)
link("Verify GMTS MAS in GSA eLibrary", "https://www.gsaelibrary.gsa.gov/ElibMain/contractorInfo.do?contractNumber=GS-35F-290CA&contractorName=GRAY+MATTERS+TECHNOLOGY+SERVICE%2C+LLC&executeQuery=YES")
para("<b>OASIS+ 8(a):</b> 47QRCA25DA249. Current option ends April 15, 2030. Confirm scope and ordering eligibility for the requirement.", markup=True)
link("Verify GMTS OASIS+ in GSA eLibrary", "https://www.gsaelibrary.gsa.gov/ElibMain/contractorInfo.do?contractNumber=47QRCA25DA249&contractorName=GRAY+MATTERS+TECHNOLOGY+SERVICE%2C+LLC&executeQuery=YES")
para("Other procurement pathways (company-reported)", "H2")
para("GMTS reports subcontracting pathways through GSA MOBIS, MDA SHIELD MA-IDIQ, Navy SeaPort NxG, DHS EAGLE II and CATS. These are not prime awards or independently verified current access. Confirm the prime contractor, scope and ordering eligibility.")
para("Reported experience", "H2")
para("The procurement team identifies experience across federal mission environments as GMTS experience, pending final entity attribution. Confirm the performing entity, contract role and contract-specific past performance before relying on these examples for qualification.")
para("Procurement contact", "H2")
para("Barbara A. Gray, President  |  202-420-1767")
link("bgray@graymatterstech.com", "mailto:bgray@graymatterstech.com")
link("www.graymatterstech.com/contracts", "https://www.graymatterstech.com/contracts")
para("Confirm current designations and eligibility through official records and the procurement team.")

with TemporaryDirectory() as temp:
    raw = Path(temp) / "untagged.pdf"
    SimpleDocTemplate(str(raw), pagesize=(612, 792), leftMargin=42, rightMargin=42, topMargin=82, bottomMargin=53).build(story, onFirstPage=frame)
    writer = PdfWriter(clone_from=raw)
    assert len(writer.pages) == 1, "Capability statement must fit on one page"
    page = writer.pages[0]
    tree = D({N("/Type"): N("/StructTreeRoot")})
    tree_ref = writer._add_object(tree)
    document = D({N("/Type"): N("/StructElem"), N("/S"): N("/Document"), N("/P"): tree_ref, N("/K"): A()})
    doc_ref = writer._add_object(document)
    tree[N("/K")] = doc_ref
    parents, links = A(), []
    for mcid, role in enumerate(records):
        ref = writer._add_object(D({N("/Type"): N("/StructElem"), N("/S"): N("/"+role), N("/P"): doc_ref, N("/Pg"): page.indirect_reference, N("/K"): I(mcid)}))
        document[N("/K")].append(ref)
        parents.append(ref)
        if role == "Link":
            links.append(ref)
    page[N("/StructParents")] = I(0)
    page[N("/Tabs")] = N("/S")
    entries = A([I(0), parents])
    annotations = page.get("/Annots", [])
    assert len(annotations) == len(links)
    for key, (annotation, ref) in enumerate(zip(annotations, links), 1):
        annotation.get_object()[N("/StructParent")] = I(key)
        annotation.get_object()[N("/Contents")] = T(annotation.get_object()["/A"]["/URI"])
        elem = ref.get_object()
        elem[N("/K")] = A([elem[N("/K")], D({N("/Type"): N("/OBJR"), N("/Obj"): annotation, N("/Pg"): page.indirect_reference})])
        entries.extend([I(key), ref])
    tree[N("/ParentTree")] = writer._add_object(D({N("/Nums"): entries}))
    tree[N("/ParentTreeNextKey")] = I(len(links)+1)
    writer.root_object[N("/StructTreeRoot")] = tree_ref
    writer.root_object[N("/MarkInfo")] = D({N("/Marked"): B(True)})
    writer.root_object[N("/Lang")] = T("en-US")
    writer.root_object[N("/ViewerPreferences")] = D({N("/DisplayDocTitle"): B(True)})
    writer.write(OUTPUT)

reader = PdfReader(OUTPUT)
content = " ".join(reader.pages[0].extract_text().split())
for value in ["Gray Matters Technology Services", "DRJDASA3SJJ3", "GS-35F-290CA", "47QRCA25DA249", "not prime awards", "pending final entity attribution"]:
    assert value in content, value
assert not re.search(r"sage[\s_-]*tech|duns|615433088|servies|sdvosb|wosb|danielle carr|9711 washingtonian", content, re.I)
assert reader.trailer["/Root"]["/Lang"] == "en-US"
print(f"Verified {OUTPUT.name}: {len(reader.pages)} page, {len(records)} tagged elements, {len(links)} links")
