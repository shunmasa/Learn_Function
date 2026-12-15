#!/usr/bin/env python3
"""Add optional purple video cards to the existing index.html landing list."""
from pathlib import Path
import re
import sys

def fail(message):
    print("ERROR: " + message, file=sys.stderr)
    raise SystemExit(1)

root=Path.cwd()
paths=[p for p in (root/"main.js",root/"js/main.js") if p.is_file()]
if len(paths)!=1:
    fail("Run in the site project root containing exactly one main.js or js/main.js.")
p=paths[0]
data=root/"js/lessons-data.js"
if not data.is_file() or not all(f'video-{n}.html' in data.read_text(encoding="utf-8") for n in ("01","02","03")):
    fail("Copy the latest js/lessons-data.js before running this installer.")
for n in ("01","02","03"):
    if not (root/f"video-{n}.html").is_file() or not (root/f"assets/videos/cmcs-js-{n}.mp4").is_file():
        fail("Copy the three video pages and their MP4 files first.")
old=p.read_text(encoding="utf-8")
new=old
card='''
    // BEGIN CMCS LANDING VIDEO CARDS (optional, ungraded)
    if (landingLang === 'js' && lesson.reviewVideo) {
      const video = lesson.reviewVideo;
      const reviewCard = document.createElement('button');
      reviewCard.type = 'button';
      reviewCard.className = 'landing-lesson-card landing-review-video-card';
      reviewCard.dataset.videoNumber = video.number;
      reviewCard.style.cssText = 'background:#f4edff;border:1px solid #c4a7f6;color:#332158;text-align:left;';
      reviewCard.innerHTML = `
        <span class="lesson-number" style="color:#7543b8">VIDEO ${escapeLandingHtml(video.number)}</span>
        <strong style="color:#332158">${escapeLandingHtml(video.title)}</strong>
        <span class="lesson-description" style="color:#624f7b">動画レクチャー・${escapeLandingHtml(video.duration)}</span>
        <span class="lesson-card-status" style="color:#7543b8">▶ 動画を見る →</span>`;
      reviewCard.addEventListener('click', () => {
        window.location.href = video.url;
      });
      list.appendChild(reviewCard);
    }
    // END CMCS LANDING VIDEO CARDS
'''
marker = re.compile(r'(?m)^    // BEGIN CMCS LANDING VIDEO CARDS[^\n]*\n[\s\S]*?^    // END CMCS LANDING VIDEO CARDS\n')
if len(marker.findall(new))==1:
    new=marker.sub(lambda _:card.strip("\n")+"\n",new)
else:
    start=new.find("function renderLandingLessons(")
    end=new.find("function escapeLandingHtml(",start)
    if start<0 or end<0:
        fail("Cannot locate landing lesson renderer. Share current main.js; no changes saved.")
    section=new[start:end]
    if 'lesson.reviewVideo' in section:
        fail("Unknown existing video integration. Share current main.js; no changes saved.")
    pattern=re.compile(r'(?m)^(\s*list\.appendChild\(card\);)[ \t]*\n')
    if len(pattern.findall(section))!=1:
        fail("Landing list structure differs. Share current main.js; no changes saved.")
    section=pattern.sub(lambda m:m[0]+card,section)
    new=new[:start]+section+new[end:]
# Resolve the two JS projects independently of existing HTML/Python labels.
label = '  // CMCS JS PROJECT LABELS\n  if (lang === "js" && Number(lessonId) === 305) return "PROJECT 1";\n  if (lang === "js" && Number(lessonId) === 306) return "PROJECT 2";\n'
if label not in new:
    pattern=r'(function landingLessonLabel\(\s*lang\s*,\s*lessonId\s*\)\s*\{\n)'
    matches=list(re.finditer(pattern,new))
    if len(matches)!=1:
        fail("Cannot locate project label function. Share current main.js; no changes saved.")
    pos=matches[0].end()
    new=new[:pos]+label+new[pos:]
if new==old:
    print(f"Already installed: {p.relative_to(root)}. Refresh index.html.")
else:
    p.write_text(new,encoding="utf-8")
    print(f"Updated: {p.relative_to(root)}. Three purple video cards added to index.html.")
