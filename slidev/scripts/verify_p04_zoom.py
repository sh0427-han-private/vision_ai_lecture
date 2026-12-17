"""Verify P04's hands-off 160→40 camera in the rendered production deck."""
from argparse import ArgumentParser
from playwright.sync_api import expect, sync_playwright


OBSERVE = """() => {
  const ctx = CanvasRenderingContext2D.prototype;
  const drawImage = ctx.drawImage, fillText = ctx.fillText;
  let atlas = 0, digits = 0, start;
  const marks = [];
  ctx.drawImage = function(source, ...args) {
    if (this.canvas.classList.contains('park-ink') && source instanceof HTMLCanvasElement &&
        source.width === 1920 && source.height === 1280 && args.length === 8) atlas++;
    return drawImage.call(this, source, ...args);
  };
  ctx.fillText = function(message, ...args) {
    if (this.canvas.classList.contains('park-ink') && /^\\d{1,3}$/.test(String(message))) digits++;
    return fillText.call(this, message, ...args);
  };
  function observe(now) {
    const lesson = document.querySelector('article[data-lecture-number=P04] .park-lesson');
    const state = lesson?.querySelector('.park-canvases')?.dataset;
    if (lesson?.dataset.phase === '2' && state) {
      start ??= now;
      const region = (state.region || '').split(',').map(Number);
      marks.push({ms: now - start, region, scale: Number(state.scale), opacity: Number(state.numeric),
        pose: Number(state.pose), atlas, digits});
    }
    atlas = 0;
    digits = 0;
    if (start === undefined || now - start < 14500) requestAnimationFrame(observe);
    else {
      ctx.drawImage = drawImage;
      ctx.fillText = fillText;
    }
  }
  window.parkZoomSamples = marks;
  requestAnimationFrame(observe);
}"""


def verify_zoom(page, url, method):
    page.goto(url + "#/5?clicks=1", wait_until="domcontentloaded")
    lesson = page.locator('article[data-lecture-number=P04] .park-lesson')
    canvas = lesson.locator('.park-canvases')
    expect(lesson).to_have_attribute("data-phase", "1")
    expect(canvas).to_have_attribute("data-motion", "still")
    expect(canvas).to_have_attribute("data-region", "852,537,160,160")
    expect(canvas).to_have_attribute("data-numeric", "0")
    page.evaluate(OBSERVE)
    nav = page.get_by_role("button", name="Go to next slide", exact=True)
    if method == "tap":
        nav.tap()
    elif method == "click":
        nav.click()
    else:
        page.keyboard.press('ArrowRight')
    # The endpoint is not enough. Inspect pixels written on the overlay at the
    # hold and on the way, plus the controlled viewport where those pixels land.
    page.wait_for_function(
        """() => window.parkZoomSamples?.some(
            f => f.region.join(',') === '918,579,40,40' && f.digits === 1600
        )""",
        timeout=15000,
    )
    frames = page.evaluate("window.parkZoomSamples")
    whole = [f for f in frames if f["region"] == [852,537,160,160]
             and f["opacity"] > .99 and f["pose"] == 2 and f["atlas"]]
    middle = [f for f in frames if 40 < f["region"][2] < 158
              and f["pose"] == 2 and (f["atlas"] or f["digits"])]
    final = next(f for f in frames if f["region"] == [918,579,40,40] and f["digits"] == 1600)
    assert whole and middle, f"Skipped the initial array or zoom: {whole[:1]}, {middle[:1]}"
    assert len({f["region"][2] for f in middle}) >= 12, "The viewport jumped instead of zooming"
    assert all(a["scale"] <= b["scale"] for a, b in zip(middle, middle[1:])), "Camera reverses while zooming"
    assert whole[-1]["ms"] - whole[0]["ms"] >= 130, "Didn't pause on all 160×160 numbers"
    print(f"{method}: whole raster {whole[0]['ms']:.0f}ms; "
          f"visible zoom {middle[0]['ms']:.0f}ms across {len(middle)} frames; "
          f"40×40 with {final['digits']} digits {final['ms']:.0f}ms", flush=True)
    painted = whole[0]["ms"]
    def rendered_time(t):
        # Match the renderer's 200ms step cap after a compositor stall.
        # The wall time above is still reported; 2D has its own wall-time gate.
        return sum(min(200, after["ms"] - before["ms"])
                   for before, after in zip(frames, frames[1:])
                   if before["ms"] >= painted and after["ms"] <= t)

    assert rendered_time(middle[0]["ms"]) < 1050, "The full-array hold is too long"
    assert rendered_time(final["ms"]) < 2900, "Moving from 160×160 to 40×40 takes too long"
    if canvas.get_attribute("data-renderer") == "2D":
        assert middle[0]["ms"] < 2450, "Visible automatic zoom starts too late"
        assert final["ms"] < 4900, "The 40×40 reading arrives too late"


if __name__ == "__main__":
    parser = ArgumentParser()
    parser.add_argument("url", help="served deck directory ending in /slidev/")
    parser.add_argument("--chromium")
    parser.add_argument("--profile", choices=("pc","fhd","reduced","touch"))
    args = parser.parse_args()
    profiles = [
        ("pc", 1280, 720, "ArrowRight", False),
        ("fhd", 1920, 1080, "click", False),
        ("reduced", 1280, 720, "ArrowRight", True),
        ("touch", 390, 844, "tap", True),
    ]
    with sync_playwright() as w:
        for profile,width,height,method,reduced in profiles:
            if args.profile and args.profile != profile:
                continue
            touch = profile == "touch"
            flags = ['--disable-webgl'] if touch else ['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']
            browser = w.chromium.launch(executable_path=args.chromium, args=flags)
            page = browser.new_page(viewport={"width":width,"height":height}, is_mobile=touch, has_touch=touch,
                                    reduced_motion="reduce" if reduced else "no-preference")
            verify_zoom(page, args.url.rstrip("/") + "/", method)
            browser.close()
