"""P06/P09 should teach the intended comparison without optional controls."""
from argparse import ArgumentParser
from playwright.sync_api import expect, sync_playwright


def advance(page, action):
    next_button = page.get_by_role("button", name="Go to next slide", exact=True)
    if action == "tap":
        next_button.tap()
    elif action == "click":
        next_button.click()
    else:
        page.keyboard.press(action)


def verify_intro(page, base, action):
    page.goto(base + "#/7", wait_until="domcontentloaded")
    p06 = page.locator('article[data-lecture-number="P06"]')
    samples = p06.locator('[data-rgb-sample]')
    expect(samples).to_have_count(2)
    expect(samples.nth(0)).to_have_attribute("data-xy", "595,224")
    expect(samples.nth(1)).to_have_attribute("data-xy", "64,64")
    expect(p06.locator('[data-sample-marker]')).to_have_count(2)
    for index in range(2):
        expect(samples.nth(index)).to_be_visible()

    def expected_pixels():
        return p06.evaluate("""a => {
          const img = a.querySelector('.photo-picker img');
          const canvas = document.createElement('canvas');
          canvas.width = img.naturalWidth; canvas.height = img.naturalHeight;
          const context = canvas.getContext('2d');
          context.drawImage(img, 0, 0);
          return [...a.querySelectorAll('[data-rgb-sample]')].map(s => {
            const [x,y] = s.dataset.xy.split(',').map(Number);
            return Array.from(context.getImageData(x,y,1,1).data).slice(0,3).join(',');
          });
        }""")

    def displayed_pixels():
        return samples.evaluate_all("""rows => rows.map(row =>
            [...row.querySelectorAll('.rgb-readout b')].map(value => value.textContent).join(',')
        )""")

    assert displayed_pixels() == expected_pixels()
    initial = displayed_pixels()
    if action != "tap":
        picker = p06.get_by_role("button", name="사진에서 RGB 픽셀 선택")
        picker.focus()
        page.keyboard.press("ArrowRight")
        expect(samples.nth(0)).to_have_attribute("data-xy", "596,224")
        assert displayed_pixels() == expected_pixels()
        assert displayed_pixels()[1] == initial[1]
        page.keyboard.press("Escape")
    advance(page, action)
    expect(page.locator('article[data-lecture-number="P07"]')).to_be_visible()

    page.goto(base + "#/10", wait_until="domcontentloaded")
    p09 = page.locator('article[data-lecture-number="P09"]')
    panel = p09.locator('.resolution-images')
    selection = p09.locator('rect[data-resolution-roi]')
    expect(panel).to_have_attribute('data-raster-width','160')
    expect(p09.locator('[data-resolution-roi-width]')).to_have_attribute('data-resolution-roi-width','24')

    def roi():
        return [float(selection.get_attribute(term)) for term in ('x','y','width','height')]

    def matches_visible_crop():
        return p09.evaluate("""async article => {
          const outline = article.querySelector('rect[data-resolution-roi]');
          const img = article.querySelector('.resolution-images img');
          const overview = new Image();
          overview.src = outline.ownerSVGElement.querySelector('image').getAttribute('href');
          await Promise.all([overview.decode(), img.decode()]);
          const preview = outline.ownerSVGElement.viewBox.baseVal;
          const [x, y, width, height] = ['x', 'y', 'width', 'height'].map(n => +outline.getAttribute(n));
          const h = overview.naturalWidth / preview.width;
          const v = overview.naturalHeight / preview.height;
          const canvas = document.createElement('canvas');
          canvas.width = img.naturalWidth; canvas.height = img.naturalHeight;
          const ctx = canvas.getContext('2d', { willReadFrequently: true });
          ctx.imageSmoothingEnabled = false;
          ctx.drawImage(overview, x*h, y*v, width*h, height*v, 0, 0, canvas.width, canvas.height);
          const expected = ctx.getImageData(0,0,canvas.width,canvas.height).data;
          ctx.drawImage(img,0,0);
          const displayed = ctx.getImageData(0,0,canvas.width,canvas.height).data;
          return displayed.every((value,i) => value === expected[i]);
        }""")

    geometry = roi()
    assert all(abs(a-b) < 1e-9 for a,b in zip(geometry,[86.4,24.3,24,15.2]))
    assert matches_visible_crop()
    advance(page, action)
    expect(panel).to_have_attribute('data-raster-width','640')
    expect(p09.locator('[data-resolution-roi-width]')).to_have_attribute('data-resolution-roi-width','96')
    assert roi() == geometry
    assert matches_visible_crop()
    advance(page, action)
    expect(page.locator('article[data-lecture-number="P10"]')).to_be_visible()
    print(f"{action}: both visible source RGB reads, P09 fixed ROI, 24→96 source pixels, normal Next",flush=True)


if __name__ == "__main__":
    parser = ArgumentParser()
    parser.add_argument("url", help="served deck directory ending in /slidev/")
    parser.add_argument("--chromium")
    args = parser.parse_args()
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=args.chromium)
        for action, width, height in [("ArrowRight",1280,720),("Space",1920,1080),("tap",390,844)]:
            touch = action == "tap"
            page = browser.new_page(viewport={"width":width,"height":height},
                                    is_mobile=touch,has_touch=touch,reduced_motion="reduce" if touch else "no-preference")
            verify_intro(page,args.url.rstrip("/")+"/",action)
            page.close()
        browser.close()
