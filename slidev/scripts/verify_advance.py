"""Check the built Slidev deck via browser. Requires playwright + Chromium."""
from argparse import ArgumentParser
from pathlib import Path
import re

from playwright.sync_api import expect, sync_playwright


def deck_steps():
    for unit in sorted((Path(__file__).resolve().parents[1] / "units").glob("*.md")):
        text = unit.read_text(encoding="utf-8")
        for number, front in re.findall(r"^lectureNumber: P(\d+)\n([\s\S]*?)^---$", text, re.M):
            count = re.search(r"^clicks: (\d+)$", front, re.M)
            yield int(number), int(count[1]) if count else 0


def verify(page, url, action):
    page.goto(url, wait_until="networkidle")
    expect(page.locator(".lecture-cover")).to_have_text("Vision AI 기초")
    states = 1
    for n, last in deck_steps():
        article = page.locator(f'article[data-lecture-number="P{n:02}"]')
        for i in range(last + 1):
            if action == "tap":
                page.get_by_role("button", name="Go to next slide", exact=True).tap()
            else:
                page.keyboard.press(action)
            expect(article).to_be_visible()
            if i:
                expect(page).to_have_url(re.compile(rf"#/{n + 1}\?clicks={i}$"))
            if n == 8:
                if i == 0:
                    expect(article.locator("[data-ball-frame]")).to_have_count(4)
                if i == 1:
                    expect(article.locator("[data-dashcam=sequence]")).to_be_visible()
                    expect(article.locator("[data-frame-pick]")).to_have_count(3)
                    expect(article.locator('[data-lamp-span="29"]')).to_be_visible()
                    assert article.locator(".road-pair canvas").evaluate_all("""els => {
                      const rgb = (canvas, x, y) => String(canvas.getContext('2d').getImageData(x,y,1,1).data)
                      return rgb(els[0], 160, 24) === rgb(els[1], 160, 24)
                        && els[0].toDataURL() !== els[1].toDataURL()
                    }"""), "the overlay must not recolor the unchanged sky"
                if i == 2:
                    expect(article.locator("[data-dashcam=glare]")).to_be_visible()
                    expect(article.locator('[data-lamp-span="0"]')).to_be_visible()
            if n == 13:
                expect(article.locator("[data-controlled-apple] figure")).to_have_count(3)
                expect(article.locator(".apple-surface[data-crop=roi]")).to_have_count(3)
            if n == 14 and i == 4:
                expect(article.locator("[data-ocr-text]")).to_contain_text("A0-17")
            if n == 18 and i == 2:
                expect(article.locator("[data-defect-cell]")).to_have_count(13)
            if n in (23, 27):
                correct = [4, 3][i] if n == 23 else [3, 4][i]
                expect(article.locator("[data-gate-summary]")).to_contain_text(f"{correct} / 4")
            if n == 30:
                expect(article.locator("input")).to_have_value(["2", "7", "7"][i])
                expect(article.locator(f'[data-response-change="{[0, 0, 5][i]}"]')).to_be_visible()
            if n == 35:
                expect(article.locator(f'[data-step="{i}"]')).to_be_visible()
            if n == 36:
                state = ["architecture", "classify", "question", "edit"][i]
                expect(article.locator(f'[data-desk-state="{state}"]')).to_be_visible()
            if n == 39:
                expect(article.locator(f'[data-shared-groups="{[4, 0][i]}"]')).to_be_visible()
            if n == 41:
                expect(article.locator("[data-learning=prediction]")).to_have_text(["1", "3.4"][i])
            if n == 46:
                expect(article.locator(f'[data-anomaly-step="{i}"]')).to_be_visible()
                if i == 3:
                    expect(article.locator('figure[data-l2="720"]')).to_have_count(3)
            if n == 47:
                expect(article.locator("[data-apple-shortcut] figure[data-apple]")).to_have_count(4)
                expect(article.locator("[data-apple-shortcut] .wrong")).to_have_count(2)
            if n == 55:
                expect(article.locator("[data-recap-figure] p:visible")).to_have_count(4 * i)
            if n == 58 and i:
                expect(article.locator("[data-target-revealed=true]")).to_be_visible()
            if n == 59 and i:
                expect(article.locator("[data-learning-answer=correct]")).to_be_visible()
            states += 1
    print(f"{action}: {states} states")


def verify_focus(page, url):
    # A pointer comparison must not consume the next arrow; a focused button
    # must still accept native Space activation without revealing the answer.
    page.goto(url + "#/40")
    page.get_by_role("button", name="사과별로 묶어 나누기").click()
    expect(page.locator('[data-shared-groups="0"]')).to_be_visible()
    page.keyboard.press("ArrowRight")
    expect(page.locator("[data-lecture-number=P40]")).to_be_visible()
    page.keyboard.press("ArrowLeft")
    expect(page.locator('[data-shared-groups="0"]')).to_be_visible()
    page.goto(url + "#/47?clicks=1")
    cutoff = page.locator('button[data-cutoff="53"]')
    cutoff.focus()
    page.keyboard.press("Space")
    expect(cutoff).to_have_attribute("aria-pressed", "true")
    expect(page.locator('[data-anomaly-step="1"]')).to_be_visible()
    page.keyboard.press("Escape")
    page.keyboard.press("ArrowRight")
    expect(page.locator("[data-feature-limit]")).to_be_visible()
    print("Pointer return, back navigation and keyboard selection: OK")


if __name__ == "__main__":
    parser = ArgumentParser()
    parser.add_argument("url", help="served deck directory ending in /slidev/")
    parser.add_argument("--chromium")
    args = parser.parse_args()
    base = args.url.rstrip("/") + "/"
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=args.chromium)
        for action, width, height in [("ArrowRight", 1280, 720), ("Space", 1920, 1080), ("tap", 390, 844)]:
            touch = action == "tap"
            page = browser.new_page(
                viewport={"width": width, "height": height}, is_mobile=touch,
                has_touch=touch, reduced_motion="reduce" if touch else "no-preference",
            )
            verify(page, base, action)
            if action == "ArrowRight":
                verify_focus(page, base)
            page.close()
        browser.close()
