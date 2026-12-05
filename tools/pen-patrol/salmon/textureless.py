import json, sys
p = sys.argv[1]; s = json.load(open(p))
EVID = {
 "skin": ["salmon_ref_iso.png: scale pattern period is 1-2 px at 640x480 source resolution (below texel evidence threshold)",
          "identity is the dorsal/ventral countershade boundary, carried by vertexPaint (vertex_region_gate)"],
 "fin": ["mat-fin.png: fin rays ~1 px wide at source resolution; crop bleeds background at edges"],
 "eye": ["mat-eye.png: 28x20 px crop, iris reads as flat pale ring"], "pupil": ["mat-pupil.png: 8x7 px flat dark disc"],
 "mouth": ["mat-mouth.png: 1-2 px dark line"], "jaw": ["mat-jaw.png: flat pale region, no visible grain"], "louse": ["warm-pixel sample: lice are 3-6 px blobs, no internal detail"]}
FIELDS = ("normal", "bump", "displacement", "surfaceFrequencyBands", "textureProjection", "textureResolution")
for m in s["materials"]:
    if m["id"] in EVID:
        for f in FIELDS: m.pop(f, None)
        for key in ("albedo", "roughness", "ambientOcclusion", "metalness"):
            if isinstance(m.get(key), dict): m[key].pop("map", None)
        pbr = m.pop("referencePbr", None)
        ev = list(EVID[m["id"]])
        if isinstance(pbr, dict):
            ev.append(f"extract_pbr_evidence confidence {pbr.get('confidence')} recorded in material-evidence/{m['id']}-report.json (maps not used)")
        m["textureless"] = {"declared": True, "evidence": ev}
json.dump(s, open(p, "w"), indent=1)
