import json
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
NEW = HERE / "iteration-1"
EVALS = json.loads((NEW.parent.parent / "test-case-craft" / "evals.json").read_text(encoding="utf-8"))["evals"]

TIMING = {
    "with_skill": {1:22.49,2:11.25,3:16.52,4:17.25,5:14.07,6:17.68,7:26.30,8:16.21,9:16.91,10:20.16,11:14.10,12:23.42,13:18.53,14:26.48,15:21.51,16:24.61,17:28.04,18:12.54,19:24.01,20:29.94,21:19.76,22:15.55},
    "without_skill": {1:11.35,2:4.23,3:5.01,4:4.60,5:3.87,6:7.57,7:4.36,8:4.21,9:5.14,10:4.08,11:5.20,12:5.98,13:4.81,14:10.83,15:6.65,16:9.12,17:4.97,18:12.60,19:8.98,20:8.74,21:4.87,22:13.94},
}
STOP = set("the a an and or of to in on for is are be this that with from by as at it its into than then not no do does how what which why when where who all each every if but can should would may must response states state".split())


def write_json(path, obj):
    path.write_text(json.dumps(obj, indent=2, ensure_ascii=False), encoding="utf-8")


def grade(text, expectation):
    words = {w for w in re.findall(r"[a-z]{4,}", expectation.lower()) if w not in STOP}
    hits = [w for w in words if w in text]
    passed = len(hits) >= 2 and len(hits) / max(len(words), 1) >= 0.25
    return passed, "automated keyword heuristic: %d/%d distinctive terms present" % (len(hits), len(words))


for ev in EVALS:
    eid = ev["id"]
    for arm in ("with_skill", "without_skill"):
        run = NEW / ("eval-%02d" % eid) / arm / "run-1"
        text = (run / "outputs" / "response.md").read_text(encoding="utf-8").lower()
        graded = []
        for t in ev["expectations"]:
            passed, evidence = grade(text, t)
            graded.append({"text": t, "passed": passed, "evidence": evidence})
        p = sum(1 for g in graded if g["passed"])
        write_json(run / "grading.json", {
            "expectations": graded,
            "summary": {"passed": p, "failed": len(graded) - p, "total": len(graded), "pass_rate": round(p / len(graded), 3)},
            "notes": ["Both arms graded by the same automated keyword heuristic; indicative only, not an LLM judgement."],
        })
        secs = TIMING[arm][eid]
        write_json(run / "timing.json", {"total_tokens": None, "duration_ms": int(secs * 1000), "total_duration_seconds": secs})

print("graded", len(EVALS), "evals x 2 arms")
