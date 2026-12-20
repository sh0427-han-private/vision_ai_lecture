"""Check the built Slidev deck via browser. Requires playwright + Chromium."""
from argparse import ArgumentParser
from pathlib import Path
import json
import math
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
    expect(page.locator(".lecture-cover .lecture-credit")).to_have_count(0)
    states = 1
    for n, last in deck_steps():
        article = page.locator(f'article[data-lecture-number="P{n:02}"]')
        for i in range(last + 1):
            if action == "tap":
                page.get_by_role("button", name="Go to next slide", exact=True).tap()
            else:
                page.keyboard.press(action)
            expect(article).to_be_visible()
            margins = article.evaluate("""a => {
              const r = sel => a.querySelector(sel).getBoundingClientRect(), frame = a.getBoundingClientRect();
              const f = a.querySelector('footer'), c = r('.lecture-credit'), p = r('.lecture-page');
              if (f.children.length !== 1 || !f.firstElementChild.matches('.lecture-signature') ||
                  f.textContent.trim() !== f.firstElementChild.textContent.trim()) return [-10];
              const content = f.previousElementSibling.getBoundingClientRect();
              const separate = (left, right) => Math.max(right.left - left.right, right.top - left.bottom);
              return [f.getBoundingClientRect().top - content.bottom, separate(c,p), frame.right - p.right, frame.bottom - Math.max(c.bottom,p.bottom)];
            }""")
            assert min(margins) >= -1, (action, n, i, margins)
            if i == 0:
                expect(article.locator(".lecture-credit")).to_have_text("메모리 설비/부품기술팀 한상훈(sh0427.han)")
                expect(article.locator(".lecture-page")).to_have_text(f"P{n:02}")
            if i:
                expect(page).to_have_url(re.compile(rf"#/{n + 1}\?clicks={i}$"))
            if n == 1:
                expect(article.locator("[data-album-cat]")).to_have_count(1)
                expect(article.locator("[data-album-answer]")).to_have_count(i)
                expect(article.locator(".method-card")).to_have_count(3 * i)
            if n == 2:
                expect(article.locator("[data-focus-region]")).to_have_count(int(i == 1))
                if i < 2:
                    expect(article.locator(".park-question image").first).to_have_attribute(
                        "href", re.compile("park-1280"))
                else:
                    expect(article.locator('[data-set="ai"]')).to_have_count(1)
            if n == 3:
                expect(article.locator(".lecture-lead")).to_contain_text(["사과", "반점", "컴퓨터"][i])
            if n == 20:
                expect(article.locator("[data-class-score]")).to_have_text(["정상 3", "불량 1"])
            if n == 28:
                expect(article.locator(".pixel-diagram .emphasized")).to_have_text(list("123456789"))
                expect(article.locator(".kernel-diagram i")).to_have_text(["+1", "0", "−1"] * 3)
                expect(article.locator(".output-diagram .emphasized")).to_have_text("−6")
            if n == 37:
                expect(article.locator("[data-capture-grid] .counterexample")).to_have_count(2)
            if n == 49:
                for kind, count in (("tp", 18), ("fn", 2), ("fp", 4), ("tn", 76)):
                    expect(article.locator(f"[data-outcome={kind}]")).to_have_count(count)
            if n == 55:
                expect(article.locator("[data-recap-figure=input] [data-wafer-illustration=region]")).to_be_visible()
            if n == 7:
                expect(article.locator("[data-source-rgb]")).to_contain_text("줄인 사진의 같은 칸")
                expect(article.locator(".channel-picture figcaption b")).to_have_count(3)
            if n == 8:
                expect(article.locator(f'[data-equipment-fps="{i}"]')).to_be_visible()
                if i == 0:
                    expect(article.locator("[data-teaching-frame]")).to_have_count(4)
                if i == 1:
                    for rate, shots, drops in [(15, 3, 0), (60, 9, 2)]:
                        row = article.locator(f'[data-capture-rate="{rate}"]')
                        expect(row.locator("[data-captured=true]")).to_have_count(shots)
                        expect(row.locator("[data-sampled-drop=true]")).to_have_count(drops)
                if i == 2:
                    expect(article.locator("[data-spatial-sampling]")).to_be_visible()
                    expect(article.locator("[data-temporal-sampling]")).to_be_visible()
            if n == 13:
                expect(article.locator("[data-controlled-apple] figure")).to_have_count(3)
                expect(article.locator(".apple-surface[data-crop=roi]")).to_have_count(3)
            if n == 10:
                samples = article.locator("[data-spot-rgb]")
                expect(samples).to_have_count(3)
                rgb = [[int(v) for v in re.findall(r"\d+", t)] for t in samples.all_text_contents()]
                assert rgb[1] == [round(v * .48) for v in rgb[0]]
                assert rgb[0] != rgb[2] and max(abs(a-b) for a,b in zip(rgb[0], rgb[2])) <= 48
            if n == 11 and not i:
                expect(article.locator(".lecture-lead")).to_contain_text("윤곽")
                values = article.locator("[data-apple-rgb]")
                expect(values).to_have_count(3)
                readouts = [[int(v) for v in re.findall(r"\d+", t)] for t in values.all_text_contents()]
                assert readouts == [rgb[0], rgb[1], [77, 103, 122]]
                pixels = article.locator(".identity canvas").evaluate_all(
                    "nodes => nodes.map(c => Array.from(c.getContext('2d').getImageData(589,224,1,1).data.slice(0,3)))")
                assert pixels == readouts
            if n == 11 and i:
                expect(article.locator(".comparison-photo")).to_have_count(5)
                expect(article.locator(".lecture-lead")).to_contain_text("가려진")
            if n == 14:
                expect(article.locator(".task-answer")).to_have_count(3)
                expect(article.locator(".everyday-result")).to_contain_text(["사진 앨범", "로봇청소기", "화상 회의"][i])
                role = ["분류", "검출", "분할"][i]
                expect(article.get_by_role("button", name=role, exact=True)).to_have_attribute("aria-pressed", "true")
                expect(article.locator(".task-panel")).to_have_count(3)
                expect(article.locator("[data-ocr-output]")).to_have_count(0)
            if n == 15:
                expect(page).to_have_url(re.compile(r"#/16$"))
            if n == 18 and i < 2:
                expect(article).not_to_contain_text("마스크를 씁니다")
                if i == 1:
                    expect(article.locator("[data-label-demo=box]")).to_contain_text("25칸")
            if n == 18 and i == 2:
                expect(article).to_contain_text("마스크를 씁니다")
                expect(article.locator("[data-defect-cell]")).to_have_count(13)
            if n == 26:
                if i == 0:
                    expect(article.locator(".transfer-plot table tbody tr")).to_have_count(3)
                else:
                    scene = article.locator("[data-neural-cue]")
                    expect(scene).to_be_visible()
                    expect(scene.locator("[data-hidden-unit]")).to_have_count(2)
                    expect(scene.locator(".total p")).to_have_text("0 + 1 = 1")
                    expect(scene.locator(".total small")).to_contain_text("아직 포장 판정은 아닙니다")
            if n in (23, 27):
                correct = [4, 3][i] if n == 23 else [3, 4][i]
                expect(article.locator("[data-gate-summary]")).to_contain_text(f"{correct} / 4")
            if n == 27:
                expect(article.locator("[data-same-apples]")).to_have_count(1)
                expect(article).to_contain_text("같은 색 단서")
                expect(article).not_to_contain_text("d = x")
            if n == 30:
                expect(article.locator("input")).to_have_value(["2", "7", "7"][i])
                expect(article.locator(f'[data-response-change="{[0, 0, 5][i]}"]')).to_be_visible()
            if n == 31:
                for ix, total in enumerate([480, 378]):
                    expect(article.locator(f"[data-channel-sum='{ix}']")).to_contain_text(f"= {total}")
            if n == 34 and i:
                expect(article).to_have_attribute("data-step", str(i - 1))
                expect(article).to_have_attribute("data-ready", "1")
                expect(article.locator(".cnn-guide")).to_have_css("opacity", "1")
                expect(article.locator(".cnn-guide")).to_contain_text([
                    "과일", "색", "RGB", "4장", "음수", "16×16", "16장", "15번",
                    "8×8", "1,024", "세 점수", "100%", "가운데"
                ][i - 1])
                if i == 13:
                    expect(article.locator("[data-part=cmpTake]")).to_contain_text("여전히 초록 사과")
                    expect(article.locator("[data-part=cmpScores]")).to_contain_text("81.21%")
                else:
                    expect(article.locator("[data-part=scan]")).to_be_visible()
            if n == 35:
                expect(article.locator(f'[data-step="{i}"]')).to_be_visible()
            if n == 36:
                expect(article.locator('[data-desk-state="architecture"]')).to_be_visible()
                expect(article.locator("[data-arch-role=classifier]")).to_be_visible()
                expect(article.locator(".lecture-lead")).to_contain_text("정상 3 > 불량 1")
                expect(article.locator("[data-task-mode]")).to_have_count(0)
            if n == 39:
                expect(article.locator(f'[data-shared-groups="{[4, 0][i]}"]')).to_be_visible()
            if n == 41 and i < 2:
                expect(article.locator("[data-learning=prediction]")).to_have_text(["1", "3.4"][i])
            if n == 41 and i == 2:
                expect(article.locator('[data-training-topic="counts"] .batch')).to_have_count(7)
                expect(article.locator(".callout")).to_contain_text("21회 갱신")
            if n == 43:
                topic = ["순전파", "순전파", "역전파", "학습률", "옵티마이저", "순전파", "손실", "손실", "손실"][i]
                expect(article.locator(".lecture-lead")).to_contain_text(topic)
            if n == 43 and i == 3:
                section = article.locator('[data-training-topic="update"]')
                expect(section).to_contain_text("W는 그대로 0.5")
                expect(section.locator(".run strong")).to_have_text(["1.1", "1.7"])
            if n == 43 and i >= 6:
                valley = article.locator(f'[data-valley-step="{i-5}"]')
                expect(valley).to_be_visible()
                expect(valley.locator("[data-loss-point]")).to_have_count(1)
                expect(valley.locator(".number")).to_contain_text(["0.36", "0.0144", "0.000576"][i-6])
            if n == 43 and i in (1, 2, 4, 5):
                phase = (1, 2, 4, 5).index(i)
                trace = article.locator(f'[data-weight-phase="{phase}"]')
                expect(trace).to_be_visible()
                expected = [["2", "0.5", "1", "9"], ["2", "0.5", "1", "9"], ["2", "1.7", "1", "9"], ["2", "1.7", "3.4", "0.36"]][phase]
                expect(trace.locator("[data-trace-value]")).to_have_text(expected)
                if phase == 1:
                    expect(trace.locator(".grad")).to_contain_text("출력의 기울기 −6")
                    expect(trace.locator(".grad")).to_contain_text("가중치의 기울기 −12")
                expect(trace.locator("button, input, [role=button]")).to_have_count(0)
            if n == 47 and i == 1:
                expect(article.locator(".lecture-lead")).to_contain_text("과소적합")
                expect(article.locator("[data-validation-minimum] circle")).to_be_visible()
                expect(article.locator("[data-validation-minimum] text")).to_have_text("4")
                expect(article.locator('[data-training-topic="fit"] .hint')).to_contain_text("0.42")
                expect(article.locator('[data-training-topic="fit"] [data-fit-state]')).to_have_count(3)
                expect(article.locator('[data-fit-state] polyline')).to_have_count(6)
            if n == 46:
                expect(article.locator(".lecture-lead")).to_contain_text(
                    ["묶음", "한 점", "반사", "전체", "정상 사진"][i])
                expect(article.locator(f'[data-anomaly-step="{i}"]')).to_be_visible()
                if i == 3:
                    expect(article.locator('figure[data-l2="720"]')).to_have_count(3)
            if n == 47 and i == 0:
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



def verify_cnn(page, url):
    page.goto(url + "#/35?clicks=4")
    walk = page.locator(".cnn-walk")
    scan = walk.locator("[data-part=scan]")
    control = walk.locator(".cnn-controls button").first
    finish = walk.get_by_role("button", name="결과 보기")
    expect(control).to_have_text("일시 정지")
    control.click()
    expect(scan).to_have_attribute("data-state", "paused")
    frozen = scan.get_attribute("data-filled")
    page.wait_for_timeout(250)
    assert scan.get_attribute("data-filled") == frozen
    control.press("Enter")
    expect(scan).to_have_attribute("data-state", "playing")
    expect(scan).not_to_have_attribute("data-filled", frozen)
    finish.click()
    expect(control).to_have_text("다시 보기")
    assert json.loads(scan.get_attribute("data-filled")) == [1024] * 4
    control.click()
    expect(scan).to_have_attribute("data-state", "playing")
    assert json.loads(scan.get_attribute("data-filled"))[0] < 1024
    control.press("Escape")
    for i in range(5, 13):
        page.keyboard.press("ArrowRight")
        expect(walk).to_have_attribute("data-step", str(i - 1))
        if finish.is_enabled():
            finish.click()
        expect(scan).to_have_attribute("data-state", "done")
        if i in (5, 8):
            sweep = json.loads(scan.get_attribute("data-relu-sweep"))
            assert sweep["zeroed"] + sweep["kept"] == sweep["total"]
        elif i in (6, 9):
            pool = json.loads(scan.get_attribute("data-pool-flow"))
            assert pool["output"] == [max(pool["values"])]
            assert pool["written"] == (256 if i == 6 else 64)
        elif i == 7:
            assert json.loads(scan.get_attribute("data-filled")) == [256] * 16
        elif i == 10:
            flat = json.loads(scan.get_attribute("data-flat-flow"))
            assert (flat["placed"], flat["total"]) == (256, 1024)
        elif i == 11:
            dense = json.loads(scan.get_attribute("data-fc-dense"))
            assert dense["biasApplied"] and dense["products"] == 3072
        elif i == 12:
            bars = json.loads(scan.get_attribute("data-softmax-bars"))
            weights = [math.exp(score) for score in dense["sums"]]
            for bar, weight in zip(bars, weights):
                assert abs(bar["prob"] - weight / sum(weights)) < 1e-6
    page.keyboard.press("ArrowRight")
    expect(walk.locator("[data-part=cmpScores]")).to_contain_text("81.21%")
    page.keyboard.press("ArrowLeft")
    expect(walk).to_have_attribute("data-step", "11")
    expect(scan).to_be_visible()
    print("P34 playback, map sizes, pooling, 3,072 products and Softmax: OK")


def verify_park(page, url, action):
    def move(back=False):
        if action == "tap":
            name = "Go to previous slide" if back else "Go to next slide"
            page.get_by_role("button", name=name, exact=True).tap()
        else:
            page.keyboard.press("ArrowLeft" if back else action)

    p04 = page.locator('article[data-lecture-number=P04]')
    p05 = page.locator('article[data-lecture-number=P05]')
    conclusion = p04.locator(".park-conclusion")
    page.goto(url + "#/5")
    for phase in range(6):
        expect(p04.locator(f'[data-phase="{phase}"]')).to_be_visible()
        expect(p04.locator(".park-lesson :is(button, input, [role=button])")).to_have_count(0)
        expect(p04.locator(".park-credit")).to_be_visible()
        expect(p04.locator(".park-bridge")).to_contain_text(
            ["초점", "160", "빨강", "세 값", "거리", "합치면"][phase])
        expect(p04.locator(".park-visual")).to_have_css("height", "324px")
        if phase == 5:
            # Rapid advances may leave the renderer catching up to the last pose.
            expect(conclusion).to_be_visible(timeout=20000)
            expect(p04.locator(".park-numbers")).to_contain_text("76,800")
            cells = p04.locator(".red-tile span")
            expect(cells).to_have_count(25)
            red = p04.locator(".park-canvases").get_attribute("data-rgb").split(",")[0]
            expect(cells.nth(12)).to_have_text(red)
            expect(conclusion).to_contain_text("Vision AI의 연구 질문")
            expect(conclusion).to_contain_text("픽셀 숫자")
            expect(conclusion).to_contain_text("단서를 찾아")
        else:
            expect(conclusion).to_have_count(0)
        move()
    expect(p05).to_be_visible()
    move(back=True)
    expect(p04.locator('[data-phase="5"]')).to_be_visible()

    for old_click in (6, 7):
        page.goto(url + f"#/5?clicks={old_click}")
        expect(p04.locator('[data-phase="5"]')).to_be_visible()
        expect(conclusion).to_be_visible()
        move(back=True)
        expect(p04.locator('[data-phase="4"]')).to_be_visible()
        move()
        move()
        expect(p05).to_be_visible()
        page.goto(url + f"#/5?clicks={old_click}")
        expect(conclusion).to_be_visible()
        move()
        expect(p05).to_be_visible()
    print(f"{action}: six P04 scenes, final takeaway and legacy links")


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
            for old in (1, 2, 3):
                page.goto(base + f"#/37?clicks={old}")
                expect(page.locator("[data-desk-state=architecture]")).to_be_visible()
                expect(page).to_have_url(re.compile(r"#/37(?:\?clicks=0)?$"))
                if action == "tap":
                    page.get_by_role("button", name="Go to next slide", exact=True).tap()
                else:
                    page.keyboard.press(action)
                expect(page.locator("[data-lecture-number=P37]")).to_be_visible()
            verify_park(page, base, action)
            if action == "ArrowRight":
                verify_focus(page, base)
                verify_cnn(page, base)
            page.close()
        browser.close()
