#!/usr/bin/env python3
"""Patch only the video-card integration in the site's existing app.js."""
from pathlib import Path
import re
import sys

def fail(message):
    print("ERROR: " + message, file=sys.stderr)
    raise SystemExit(1)

ROOT = Path.cwd()
paths = [p for p in (ROOT / "js/app.js", ROOT / "app.js") if p.is_file()]
if len(paths) != 1:
    fail("Run in the site project root containing exactly one js/app.js or app.js.")
p = paths[0]
data = ROOT / "js/lessons-data.js"
if not data.is_file() or not all(f'video-{n}.html' in data.read_text(encoding="utf-8") for n in ("01","02","03")):
    fail("Copy the updated js/lessons-data.js into the site first.")
for n in ("01","02","03"):
    if not (ROOT/f"video-{n}.html").is_file() or not (ROOT/f"assets/videos/cmcs-js-{n}.mp4").is_file():
        fail("Copy all three video pages and assets/videos files into the site first.")

old = p.read_text(encoding="utf-8")
new = old

CARD = '''
    // BEGIN CMCS VIDEO CARDS (optional, ungraded)
    if (lesson.reviewVideo) {
      const video = lesson.reviewVideo;
      const reviewCard = document.createElement("a");
      reviewCard.className = "lesson-card review-video-card";
      reviewCard.href = video.url;
      reviewCard.style.cssText = "display:block;text-decoration:none;position:relative;background:#f4edff;border-color:#c4a7f6;color:#332158;";
      reviewCard.innerHTML = `
        <div class="num" style="color:#7543b8">VIDEO ${escapeHtml(video.number)}</div>
        <h3 style="color:#332158">${escapeHtml(video.title)}</h3>
        <p style="color:#624f7b">動画レクチャー・${escapeHtml(video.duration)}</p>
        <span class="status" style="color:#7543b8" aria-hidden="true">▶</span>
      `;
      list.appendChild(reviewCard);
    }
    // END CMCS VIDEO CARDS
'''
# Upgrade the exact block shipped in the previous patch, or install in the existing list loop.
marked = re.compile(r'(?m)^    // BEGIN CMCS VIDEO CARDS[^\n]*\n[\s\S]*?^    // END CMCS VIDEO CARDS\n')
previous = re.compile(r'(?m)^    // Optional review video: not a graded lesson or progress requirement\.\n[\s\S]*?^      list\.appendChild\(reviewCard\);\n    \}\n')
if len(marked.findall(new)) == 1:
    new = marked.sub(lambda _: CARD.strip("\n")+"\n", new)
elif len(previous.findall(new)) == 1:
    new = previous.sub(lambda _: CARD.strip("\n")+"\n",new)
elif "lesson.reviewVideo" in new:
    fail("A different video-card implementation already exists. Share the current app.js; no changes saved.")
else:
    start = new.find("function renderLessonList(")
    end = new.find("function openLesson(", start)
    if start<0 or end<0:
        fail("Cannot locate the lesson list safely. Share the current app.js; no changes saved.")
    section = new[start:end]
    pattern = re.compile(r'(?m)^(\s*list\.appendChild\(card\);)[ \t]*\n')
    if len(pattern.findall(section))!=1:
        fail("Lesson list code differs from the expected version. Share the current app.js; no changes saved.")
    section = pattern.sub(lambda m:m[0]+CARD,section)
    new = new[:start]+section+new[end:]

next_marker = '  const activeLesson = getLessons().find((lesson) => lesson.id === currentLessonId);\n  if (activeLesson?.reviewVideo) {\n    window.location.assign(activeLesson.reviewVideo.url);\n    return;\n  }\n'
if next_marker not in new:
    pattern = r'(\$\(["\']#next-lesson-btn["\']\)\.addEventListener\(["\']click["\'],\s*\(\)\s*=>\s*\{\n)'
    matches = list(re.finditer(pattern,new))
    if len(matches)!=1:
        fail("Cannot locate the next-lesson handler safely. Share the current app.js; no changes saved.")
    i = matches[0].end()
    new = new[:i]+next_marker+new[i:]

if new==old:
    print(f"Already installed: {p.relative_to(ROOT)}. Refresh your browser.")
else:
    p.write_text(new,encoding="utf-8")
    print(f"Updated: {p.relative_to(ROOT)}. VIDEO 01, 02, 03 will appear as purple cards. Refresh your browser.")
