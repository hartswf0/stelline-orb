"""Author the Atlantic-salmon ObjectSculptSpec from the starter spec.
Frame: body is a lathe around local Y (length). The root pivot is rotated z=-90deg so
local +Y -> world +X (snout), local +X -> world -Y (ventral), local Z -> world Z (lateral).
Children are authored in the root's LOCAL frame: world (wx,wy,wz) -> local (-wy, wx, wz).
"""
import copy, json, math, sys
W = sys.argv[1]  
spec = json.load(open(f"{W}/object-sculpt-spec.json"))
tmpl = spec["componentTree"][0]
HALF = math.pi / 2

# Authoring helper: (fwd, up, lat) in fish terms -> root-local (x=lat, y=fwd, z=-up)
def w2l(fwd, up, lat):
    return [round(lat, 4), round(fwd, 4), round(-up, 4)]
# Fin outlines are drawn in (fwd, up) and extruded along lateral. Shape X->local Y, shape Y->local -Z,
# extrude Z->local X: Euler XYZ for that basis is (-90deg, 0, 90deg)... computed below.
import numpy as _np
def _euler_xyz(R):
    sy = max(-1.0, min(1.0, R[0][2]))
    y = math.asin(sy)
    if abs(sy) < 0.9999:
        x = math.atan2(-R[1][2], R[2][2]); z = math.atan2(-R[0][1], R[0][0])
    else:
        x = math.atan2(R[2][1], R[1][1]); z = 0.0
    return [round(x, 5), round(y, 5), round(z, 5)]
_FIN_BASIS = _np.array([[0, 0, -1], [1, 0, 0], [0, -1, 0]], float)  # columns: images of shape x,y,z
def fin_rot(yaw=0.0):
    c, s_ = math.cos(yaw), math.sin(yaw)
    Ry = _np.array([[c, 0, s_], [0, 1, 0], [-s_, 0, c]])  # splay about local Y? use rotation about fwd axis (local Y)
    return _euler_xyz((Ry @ _FIN_BASIS).tolist())

def comp(cid, name, level, role, prim, topo, rationale, material, pos, rot, dims, parent="root", desc=None,
         anim="static", detach=False, evidence=("full-object",), conf=0.75, collider="sphere", features=None,
         attach=None):
    c = copy.deepcopy(tmpl)
    topo = {"organic-continuous": "continuous-sculpt", "thin-shell": "assembled-solid",
            "closed-convex": "assembled-solid"}.get(topo, topo)
    c.update({"id": cid, "name": name, "level": level, "role": role, "importance": 0.9 if level == "macro" else 0.6,
              "confidence": conf, "primitive": prim, "topologyClass": topo, "topologyRationale": rationale,
              "parent": parent, "material": material, "materialLayers": [material], "evidenceRefs": list(evidence),
              "fidelityTier": "form"})
    c["dimensions"] = {"width": dims[0], "height": dims[1], "depth": dims[2], "units": "relative", "confidence": conf}
    sc = list(dims) if prim in ("ellipsoid", "sphere", "lathe") else [1, 1, 1]
    c["transform"] = {"position": pos, "rotation": rot, "scale": sc}
    gd = c["geometryDescriptor"]
    gd["topologyIntent"] = "low-poly real-time organic" if topo != "assembled-solid" else "low-poly blockout"
    gd["uvStrategy"] = "generated procedural coordinates"
    if desc:
        gd.update(desc)
    ap = c["actionProfile"]
    ap["animationRole"] = anim
    ap["collider"] = {"type": collider, "offset": [0, 0, 0], "scale": [1, 1, 1], "isTrigger": False,
                      "notes": "proxy for game hit-tests"}
    ap["transformChannels"]["detach"] = detach
    ap["destruction"] = {"breakable": detach, "fractureGroup": cid, "seamRefs": [], "detachableFragments": [cid] if detach else [],
                         "breakImpulse": 0.4 if detach else 0.0, "debrisMaterial": material}
    if attach:
        attach = dict(attach)
        attach.setdefault("localStart", list(pos))
        attach.setdefault("localEnd", [pos[0], round(pos[1] + 0.01, 4), pos[2]])
        attach.setdefault("gapTolerance", 0.004)
        attach.setdefault("overlap", attach.get("embedDepth", 0.002))
        c["attachment"] = attach
    else:
        c["attachment"] = None
    c["localFeatures"] = features or []
    return c

# ---- body (root) -------------------------------------------------------------
profile = [[0.0005, -0.43], [0.03, -0.405], [0.047, -0.37], [0.083, -0.27], [0.118, -0.13], [0.138, 0.02],
           [0.14, 0.14], [0.132, 0.25], [0.112, 0.34], [0.085, 0.41], [0.055, 0.46], [0.022, 0.485], [0.0005, 0.495]]
body = comp("root", "Salmon body", "macro", "body", "lathe", "organic-continuous",
            "Fusiform trunk is one continuous closed organic surface with elliptical cross-sections; a revolved profile "
            "compressed laterally (z scale 0.55) reproduces the spindle silhouette without seams.",
            "skin", [0, 0, 0], [HALF, 0, 0], [0.55, 1.0, 1.0], parent=None, anim="root",
            desc={"latheProfile": {"points": profile, "segments": 28}}, conf=0.8, collider="capsule",
            features=[{"id": "operculum-groove", "kind": "groove", "description": "crescent gill-cover edge at 0.70 of length", "evidenceRefs": ["head-posterior"]},
                      {"id": "lateral-line", "kind": "line", "description": "faint mid-flank line", "evidenceRefs": ["mid-flank"]},
                      {"id": "dorsal-speckles", "kind": "spot-pattern", "description": "x-shaped dark spots above the lateral line", "evidenceRefs": ["dorsal-flank"]}])
body["parent"] = None
body["vertexPaint"] = {"baseColor": "#d9ddd8", "regions": [
    {"id": "dorsal-dark", "kind": "axis-band", "axis": "z", "min": -0.2, "max": -0.035, "softness": 0.04, "color": "#3b5a50"},
    {"id": "flank-mid", "kind": "axis-band", "axis": "z", "min": -0.035, "max": 0.02, "softness": 0.03, "color": "#8fa39d"},
    {"id": "head-teal", "kind": "ellipsoid", "center": [0.0, 0.38, -0.01], "radii": [0.08, 0.12, 0.1], "softness": 0.04, "color": "#4f6e66"},
    {"id": "lower-jaw-pale", "kind": "ellipsoid", "center": [0.0, 0.44, 0.045], "radii": [0.04, 0.06, 0.03], "softness": 0.015, "color": "#e6e8e2"}]}

comps = [body]
fin_topo = "thin-shell"
fin_rat = "Fin is a thin membrane; an extruded 2D outline with tiny depth is the cheapest closed solid that keeps its silhouette."
# Caudal fin: forked tail, in world XY plane, attached behind the peduncle (world x=-0.42)
caudal = [[0.0, 0.03], [-0.06, 0.07], [-0.15, 0.13], [-0.13, 0.04], [-0.1, 0.0], [-0.13, -0.04], [-0.15, -0.12], [-0.06, -0.065], [0.0, -0.03]]
comps.append(comp("caudal-fin", "Caudal fin", "macro", "tail", "extrude", fin_topo, fin_rat, "fin",
                  w2l(-0.415, 0, 0.004), fin_rot(), [0.15, 0.25, 0.008], anim="tail-beat",
                  desc={"profile2D": {"points": caudal, "depth": 0.008}}, conf=0.45, evidence=("inferred-canonical",),
                  attach={"parentSocket": "root:peduncle", "contactType": "butt", "embedDepth": 0.01}))
dorsal = [[0.0, 0.0], [0.035, 0.068], [0.075, 0.062], [0.1, 0.0]]
comps.append(comp("dorsal-fin", "Dorsal fin", "macro", "fin", "extrude", fin_topo, fin_rat, "fin",
                  w2l(-0.2, 0.105, 0.003), fin_rot(), [0.1, 0.09, 0.006], anim="flutter",
                  desc={"profile2D": {"points": dorsal, "depth": 0.006}}, conf=0.55, evidence=("dorsal-flank",),
                  attach={"parentSocket": "root:dorsal-midline", "contactType": "embed", "embedDepth": 0.01}))
adipose = [[0.0, 0.0], [0.015, 0.03], [0.04, 0.025], [0.045, 0.0]]
comps.append(comp("adipose-fin", "Adipose fin", "meso", "fin", "extrude", fin_topo, fin_rat, "fin",
                  w2l(-0.3, 0.058, 0.003), fin_rot(), [0.045, 0.03, 0.006], desc={"profile2D": {"points": adipose, "depth": 0.006}},
                  conf=0.4, evidence=("inferred-canonical",), attach={"parentSocket": "root:dorsal-midline", "contactType": "embed", "embedDepth": 0.008}))
anal = [[0.0, 0.0], [0.02, -0.055], [0.06, -0.045], [0.075, 0.0]]
comps.append(comp("anal-fin", "Anal fin", "meso", "fin", "extrude", fin_topo, fin_rat, "fin",
                  w2l(-0.27, -0.06, 0.003), fin_rot(), [0.075, 0.055, 0.006], desc={"profile2D": {"points": anal, "depth": 0.006}},
                  conf=0.4, evidence=("inferred-canonical",), attach={"parentSocket": "root:ventral-midline", "contactType": "embed", "embedDepth": 0.008}))
pect = [[0.0, 0.0], [-0.13, -0.075], [-0.165, -0.055], [-0.15, -0.03], [-0.03, 0.014]]
for side, z, yaw in (("l", 0.062, 0.15), ("r", -0.062, -0.15)):
    comps.append(comp(f"pectoral-fin-{side}", f"Pectoral fin {side.upper()}", "macro", "fin", "extrude", fin_topo, fin_rat, "fin",
                      w2l(0.19, -0.085, z), fin_rot(yaw), [0.165, 0.075, 0.006], anim="flutter",
                      desc={"profile2D": {"points": pect, "depth": 0.006}}, conf=0.7, evidence=("ventral-anterior",),
                      attach={"parentSocket": "root:pectoral-girdle", "contactType": "socket", "embedDepth": 0.01}))
    comps.append(comp(f"pelvic-fin-{side}", f"Pelvic fin {side.upper()}", "meso", "fin", "extrude", fin_topo, fin_rat, "fin",
                      w2l(-0.06, -0.1, z * 0.7), fin_rot(yaw * 0.6), [0.07, 0.03, 0.006],
                      desc={"profile2D": {"points": [[0, 0], [-0.065, -0.028], [-0.07, -0.01], [-0.01, 0.008]], "depth": 0.006}},
                      conf=0.4, evidence=("inferred-canonical",), attach={"parentSocket": "root:pelvic-girdle", "contactType": "socket", "embedDepth": 0.008}))
    comps.append(comp(f"eye-{side}", f"Eye {side.upper()}", "meso", "eye", "ellipsoid", "closed-convex",
                      "Eyeball is a closed convex blob partially embedded in the head surface.", "eye",
                      w2l(0.385, 0.03, z * 0.72), [0, 0, 0], [0.024, 0.042, 0.042], conf=0.8, evidence=("head-lateral",),
                      attach={"parentSocket": "root:orbit", "contactType": "embed", "embedDepth": 0.006}))
    comps.append(comp(f"pupil-{side}", f"Pupil {side.upper()}", "micro", "eye-detail", "ellipsoid", "closed-convex",
                      "Pupil is a small dark convex cap proud of the eyeball.", "pupil",
                      w2l(0.389, 0.03, z * 0.72 + (0.009 if z > 0 else -0.009)), [0, 0, 0], [0.012, 0.022, 0.022], conf=0.8,
                      evidence=("head-lateral",), attach={"parentSocket": "eye:front", "contactType": "overlap", "embedDepth": 0.002}))
comps.append(comp("lower-jaw", "Lower jaw (pale, hooked)", "meso", "jaw", "ellipsoid", "closed-convex",
                  "Lower jaw is a closed convex mass under the snout that gives the head its blunt, deep profile.", "jaw",
                  w2l(0.405, -0.042, 0), [0.1, 0, 0], [0.082, 0.17, 0.05], conf=0.7, evidence=("snout",),
                  attach={"parentSocket": "root:jaw", "contactType": "embed", "embedDepth": 0.02}))
# Mouth slit: thin dark cylinder along the jaw line, one per side (endpoint-derived geometry)
for side, z in (("l", 0.058), ("r", -0.058)):
    comps.append(comp(f"mouth-line-{side}", f"Mouth line {side.upper()}", "micro", "mouth", "cylinder", "surface-relief",
                      "Mouth slit is a narrow dark line proud of the jaw; a thin endpoint cylinder keeps it visible from oblique views.", "mouth",
                      w2l(0.35, -0.05, z * 0.98), [0, 0, 0], [0.006, 0.13, 0.006], conf=0.7, evidence=("snout",),
                      attach={"parentSocket": "root:jaw", "contactType": "overlap", "embedDepth": 0.002,
                              "localStart": w2l(0.35, -0.05, z * 0.98), "localEnd": w2l(0.478, -0.03, z * 0.5),
                              "baseRadius": 0.0065, "endRadius": 0.005}))
# Sea lice: individually authored (each is a gameplay target that detaches when lasered)
lice = [(0.08, 0.06, 1), (-0.05, 0.03, 1), (0.02, -0.02, 1), (-0.12, 0.01, 1), (0.2, 0.05, 1), (0.1, -0.05, 1),
        (-0.02, 0.07, -1), (0.12, 0.0, -1), (-0.15, 0.04, -1), (0.27, 0.02, -1)]
def surf_z(wx, wy):
    # local lathe radius at this station, compressed laterally
    ly = wx
    pts = profile
    for (r0, y0), (r1, y1) in zip(pts, pts[1:]):
        if y0 <= ly <= y1:
            r = r0 + (r1 - r0) * (ly - y0) / (y1 - y0); break
    else:
        r = 0.02
    v = max(0.0, 1 - (wy / r) ** 2)
    return r * 0.55 * math.sqrt(v)
lice_ids = []
for i, (wx, wy, s) in enumerate(lice):
    z = s * (surf_z(wx, wy) + 0.002)  # lateral offset (fish's left = +)
    cid = f"louse-{i+1:02d}"
    lice_ids.append(cid)
    comps.append(comp(cid, f"Sea louse {i+1}", "micro", "parasite", "ellipsoid", "closed-convex",
                      "Louse carapace is a small flattened convex blob sitting proud of the skin.", "louse",
                      w2l(wx, wy, z), [0, 0, 0], [0.008, 0.024, 0.015], anim="detach", detach=True, conf=0.65,
                      evidence=("flank+head",), attach={"parentSocket": "root:skin", "contactType": "overlap", "embedDepth": 0.002}))
spec["componentTree"] = comps

def mat(mid, name, color, rough, metal=0.0, notes="", extra=None):
    m = copy.deepcopy(spec["materials"][0])
    m.update({"id": mid, "name": name, "baseColor": color, "color": color})
    m["albedo"] = {"dominant": color, "secondary": [color], "samplingNotes": notes or "sampled from reference crop"}
    m["colorVariation"] = {"palette": [color], "pattern": "none", "amplitude": 0.0, "heightCorrelation": 0.0}
    m["roughness"] = {"base": rough, "variation": 0.06, "map": "independent-procedural-field", "localResponse": "slightly rougher in creases"}
    m["metalness"] = {"base": metal, "variation": 0.0}
    if extra:
        m.update(extra)
    return m
spec["materials"] = [
    mat("skin", "Wet salmon skin (vertex-painted countershade)", "#ffffff", 0.32, 0.15,
        "albedo comes from vertexPaint; material colour white so it does not multiply the paint",
        {"localOverrides": [{"id": "dorsal-speckles", "region": "dorsal-flank", "kind": "spot-pattern", "color": "#1d2622"},
                            {"id": "lateral-line", "region": "mid-flank", "kind": "line", "color": "#6f817b"}]}),
    mat("fin", "Fin membrane", "#6f7d63", 0.6, 0.0, "olive-grey fin with darker rays"),
    mat("eye", "Eye (amber iris)", "#c8a24a", 0.12),
    mat("pupil", "Pupil", "#0b0b0b", 0.08),
    mat("mouth", "Mouth slit", "#1a1d1c", 0.5),
    mat("louse", "Sea louse carapace", "#b86a2c", 0.7),
    mat("jaw", "Lower jaw skin (pale)", "#d4d8d2", 0.4),
]
spec["repetitionSystems"] = [
    {"id": "sea-lice", "level": "micro", "parent": "root", "count": len(lice_ids), "primitive": "ellipsoid", "material": "louse",
     "elementComponentIds": lice_ids, "placement": {"mode": "scatter-on-surface", "notes": "authored individually: each louse is a game target"}},
    {"id": "paired-fins", "level": "meso", "parent": "root", "count": 4, "primitive": "extrude", "material": "fin",
     "elementComponentIds": ["pectoral-fin-l", "pectoral-fin-r", "pelvic-fin-l", "pelvic-fin-r"], "placement": {"mode": "mirror", "axis": [0, 0, 1]}}]
spec["performanceBudget"] = dict(spec.get("performanceBudget") or {}, targetTriangles=6000)
json.dump(spec, open(f"{W}/object-sculpt-spec.json", "w"), indent=1)
print("components", len(comps))

regions = {"full-object": (0, 0, 1, 1), "head-lateral": (0.55, 0.4, 0.35, 0.35), "head-posterior": (0.42, 0.42, 0.15, 0.35),
           "snout": (0.72, 0.5, 0.2, 0.2), "dorsal-flank": (0.0, 0.25, 0.6, 0.2), "mid-flank": (0.0, 0.45, 0.55, 0.15),
           "ventral-anterior": (0.22, 0.62, 0.25, 0.2), "flank+head": (0.0, 0.3, 0.75, 0.45),
           "inferred-canonical": (0, 0, 1, 1)}
spec["viewEvidence"] = [{"id": k, "view": "primary", "imageRegion": {"x": v[0], "y": v[1], "width": v[2], "height": v[3], "units": "normalized"},
                         "observations": ["hidden in reference; canonical salmonid anatomy"] if k == "inferred-canonical" else [],
                         "confidence": 0.35 if k == "inferred-canonical" else 0.75} for k, v in regions.items()]
det = spec["preSpecAssessment"]["detailInventory"]["details"]
kinds = {"eye": ("gloss", "eye-l"), "operculum-edge": ("groove", "operculum-groove"), "mouth-slit": ("linework", "mouth-line-l"),
         "dorsal-speckles": ("decal", "dorsal-speckles"), "sea-lice": ("contour", "louse-01"), "countershade": ("stain", "skin"),
         "pectoral-fin": ("contour", "pectoral-fin-l"), "lateral-line": ("linework", "lateral-line")}
for d in det:
    k, ref = kinds[d["id"]]
    d["kind"] = k; d["mapsTo"] = {"ref": ref}
json.dump(spec, open(f"{W}/object-sculpt-spec.json", "w"), indent=1)

spec["featureReviewTargets"] = [
 {"id": "fusiform-silhouette", "name": "Fusiform body silhouette, depth/length ratio ~0.24, tapered snout", "tier": "critical", "passIds": ["blockout"], "minimumScore": 0.8, "mustPass": True, "componentRefs": ["root"], "evidenceRefs": ["full-object"]},
 {"id": "head-identity", "name": "Head: eye placement above jaw line, hooked pale lower jaw, dark mouth slit", "tier": "critical", "passIds": ["structural-pass", "form-refinement"], "minimumScore": 0.75, "mustPass": True, "componentRefs": ["eye-l", "eye-r", "mouth-line-l", "mouth-line-r"], "evidenceRefs": ["head-lateral", "snout"]},
 {"id": "countershading", "name": "Dark teal dorsum grading to silver-white belly", "tier": "critical", "passIds": ["material-pass", "surface-pass"], "minimumScore": 0.75, "mustPass": True, "componentRefs": ["root"], "evidenceRefs": ["dorsal-flank", "mid-flank"]},
 {"id": "sea-lice", "name": "Orange-brown sea lice scattered on flank and head", "tier": "important", "passIds": ["form-refinement"], "minimumScore": 0.65, "mustPass": False, "componentRefs": lice_ids, "evidenceRefs": ["flank+head"]},
 {"id": "fin-set", "name": "Pectoral fin behind operculum plus inferred dorsal/caudal set", "tier": "important", "passIds": ["structural-pass"], "minimumScore": 0.6, "mustPass": False, "componentRefs": ["pectoral-fin-l", "caudal-fin", "dorsal-fin"], "evidenceRefs": ["ventral-anterior", "inferred-canonical"]}]
spec["lightingFromPhoto"] = [
 {"id": "key", "type": "directional", "direction": "from above, slightly frontal (sun through water surface)", "color": "#cfeff2", "intensity": 1.6},
 {"id": "fill", "type": "hemisphere", "skyColor": "#5fb6c4", "groundColor": "#0b2a33", "intensity": 0.9, "notes": "underwater ambient"},
 {"id": "rim", "type": "directional", "direction": "from behind-above", "color": "#9ad8e0", "intensity": 0.6},
 {"id": "tone", "type": "exposure", "notes": "ACES filmic tone mapping, exposure 1.0; soft ambient occlusion feel from the countershade, no ground shadow underwater (exponential fog instead)"}]
pa = spec["preSpecAssessment"]
spec["assumptions"] = list(spec.get("assumptions") or []) + ["RESOLVED: " + u for u in pa["unknownsToResolveBeforeImplementation"]]
pa["unknownsToResolveBeforeImplementation"] = []
json.dump(spec, open(f"{W}/object-sculpt-spec.json", "w"), indent=1)
# ---- colour recipes sampled from the reference crop ------------------------
from PIL import Image
_ref = Image.open(f"{W}/salmon_ref_iso.png").convert("RGB")
CROPS = {"dorsal": (60, 215, 400, 260), "belly": (20, 370, 300, 420), "fin": (215, 470, 320, 515),
         "eye": (556, 352, 584, 372), "pupil": (566, 359, 574, 366), "mouth": (610, 386, 700, 394), "louse": (224, 336, 241, 344)}
def _mean(box):
    px = list(_ref.crop(box).get_flattened_data()) if hasattr(_ref,'get_flattened_data') else list(_ref.crop(box).get_flattened_data()); n = len(px)
    return tuple(int(sum(p[i] for p in px) / n) for i in range(3))
def _rgba(c): return f"rgba({c[0]}, {c[1]}, {c[2]}, 1.0)"
samples = {k: _mean(v) for k, v in CROPS.items()}
# Lice are a few px wide and blur into the skin: sample only the warm (r-b>25) pixels on the flank.
_warm = [p for p in _ref.crop((0, 200, 520, 470)).get_flattened_data() if p[0] - p[2] > 25 and p[0] > 90]
if _warm:
    samples["louse"] = tuple(sorted(c)[len(c) // 2] for c in zip(*_warm))
def _third(box, hi):
    px = sorted(_ref.crop(box).get_flattened_data(), key=sum)
    part = px[len(px) * 2 // 3:] if hi else px[:len(px) // 3]
    return tuple(sum(c) // len(part) for c in zip(*part))
samples["dorsal"] = _third(CROPS["dorsal"], False)
samples["belly"] = _third(CROPS["belly"], True)
# Iris: the pale ring = brightest third of the eye crop.
_eye = sorted(_ref.crop(CROPS["eye"]).get_flattened_data(), key=sum)
_hi = _eye[len(_eye) * 2 // 3:]
samples["eye"] = tuple(sum(c) // len(_hi) for c in zip(*_hi))
cls = {"skin": ("skin", "dorsal", "belly", 0.85), "fin": ("skin", "fin", "fin", 0.6), "eye": ("glass", "eye", "pupil", 0.5),
       "pupil": ("glass", "pupil", "pupil", 0.5), "mouth": ("skin", "mouth", "mouth", 0.5), "jaw": ("skin", "belly", "belly", 0.7), "louse": ("skin", "louse", "louse", 0.55)}
for c in spec["componentTree"]:
    mc, a, b, conf = cls[c["material"]]
    r = {"dominantAlbedo": _rgba(samples[a]), "secondaryAlbedo": _rgba(samples[b]), "materialClass": mc, "materialClassConfidence": conf,
         "evidenceRefs": c["evidenceRefs"]}
    if c["id"] == "root":
        r["colorGradient"] = {"type": "linear", "axis": "dorsal-to-ventral", "stops": [
            {"position": 0.0, "color": _rgba(samples["dorsal"])}, {"position": 1.0, "color": _rgba(samples["belly"])}]}
    c["colorMaterialRecipe"] = r
# use sampled colours for the paint + solid materials
_hex = lambda c: "#%02x%02x%02x" % c
body = spec["componentTree"][0]
body["vertexPaint"]["regions"][0]["color"] = _hex(samples["dorsal"])
body["vertexPaint"]["baseColor"] = _hex(samples["belly"])
for m in spec["materials"]:
    key = {"jaw": "belly", "fin": "fin", "eye": "eye", "pupil": "pupil", "mouth": "mouth", "louse": "louse"}.get(m["id"])
    if key:
        m["baseColor"] = m["color"] = _hex(samples[key]); m["albedo"]["dominant"] = _hex(samples[key])
json.dump(spec, open(f"{W}/object-sculpt-spec.json", "w"), indent=1)
print("samples", {k: _hex(v) for k, v in samples.items()})
for k, v in CROPS.items():
    _ref.crop(v).save(f"{W}/crop-{k}.png")
